"use client";

import { createContext, startTransition, useActionState, useContext, useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { flattenErrors, formSchemas, fromFormData, type FieldErrors, type FormType } from "@/lib/forms/schemas";
import { submitForm, type FormState } from "@/lib/forms/submit";
import { trackConversion } from "@/lib/track";
import { cn } from "@/lib/utils";
import { Turnstile } from "./turnstile";

const ErrorsContext = createContext<FieldErrors>({});
export const useFieldError = (name: string) => useContext(ErrorsContext)[name];

export function FormShell({
  formType,
  submitLabel,
  successTitle,
  successBody,
  children,
  className,
  compact,
}: {
  formType: FormType;
  submitLabel: string;
  successTitle: (firstName?: string) => string;
  successBody: string;
  children: React.ReactNode;
  className?: string;
  compact?: boolean;
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(submitForm, { status: "idle" });
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});
  const [attempts, setAttempts] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const serverErrors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const errors = { ...serverErrors, ...clientErrors };

  useEffect(() => {
    if (state.status === "error") setAttempts((n) => n + 1);
    if (state.status === "success") trackConversion("form_submit", { form: formType });
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state, formType]);

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="py-10 text-center outline-none">
        <CheckCircle2 className="mx-auto size-12 text-success" aria-hidden />
        <p className="mt-4 text-xl font-semibold">{successTitle(state.firstName)}</p>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">{successBody}</p>
      </div>
    );
  }

  return (
    <ErrorsContext.Provider value={errors}>
      <form
        ref={formRef}
        noValidate
        className={cn(compact ? "space-y-3" : "space-y-4", className)}
        onSubmit={(e) => {
          // Dispatch manually (not <form action>) so React doesn't clear the
          // fields when the server sends back an error.
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          const result = formSchemas[formType].safeParse(fromFormData(fd));
          if (!result.success) {
            const errs = flattenErrors(result.error);
            setClientErrors(errs);
            const first = Object.keys(errs)[0];
            e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
            return;
          }
          setClientErrors({});
          startTransition(() => action(fd));
        }}
      >
        <input type="hidden" name="$formType" value={formType} />
        {/* Honeypot: hidden from people and assistive tech; bots fill it in. */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Company website
            <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {children}

        <Turnstile resetKey={attempts} />

        <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
          {state.status === "error" && Object.keys(clientErrors).length === 0 && (
            <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{state.message}</p>
          )}
        </div>

        <Button type="submit" disabled={pending} className={cn("h-11 w-full rounded-full text-base", compact && "h-10")}>
          {pending && <Loader2 className="animate-spin" aria-hidden />}
          {pending ? "Sending…" : submitLabel}
        </Button>
      </form>
    </ErrorsContext.Provider>
  );
}
