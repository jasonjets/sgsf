"use client";

import { useId } from "react";
import { ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useFieldError } from "./form-shell";

const controlCls = "h-11 bg-background text-base md:text-sm";

function Shell({
  id,
  label,
  error,
  hint,
  required,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {required ? <span className="text-destructive" aria-hidden> *</span> : <span className="font-normal text-muted-foreground"> (optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

const describedBy = (id: string, error?: string, hint?: string) => (error ? `${id}-error` : hint ? `${id}-hint` : undefined);

export function TextField({
  name,
  label,
  type = "text",
  required,
  hint,
  autoComplete,
  inputMode,
  min,
  max,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  hint?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  min?: number;
  max?: number;
}) {
  const id = useId();
  const error = useFieldError(name);
  return (
    <Shell id={id} label={label} error={error} hint={hint} required={required}>
      <Input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        inputMode={inputMode}
        min={min}
        max={max}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, error, hint)}
        className={controlCls}
      />
    </Shell>
  );
}

export function TextAreaField({ name, label, required, hint, rows = 4 }: { name: string; label: string; required?: boolean; hint?: string; rows?: number }) {
  const id = useId();
  const error = useFieldError(name);
  return (
    <Shell id={id} label={label} error={error} hint={hint} required={required}>
      <Textarea
        id={id}
        name={name}
        rows={rows}
        required={required}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, error, hint)}
        className="min-h-24 bg-background text-base md:text-sm"
      />
    </Shell>
  );
}

export function SelectField({
  name,
  label,
  options,
  required,
  hint,
  defaultValue = "",
  onChange,
}: {
  name: string;
  label: string;
  options: readonly string[] | Record<string, string>;
  required?: boolean;
  hint?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}) {
  const id = useId();
  const error = useFieldError(name);
  const entries = Array.isArray(options) ? options.map((o) => [o, o] as const) : Object.entries(options);
  return (
    <Shell id={id} label={label} error={error} hint={hint} required={required}>
      <div className="relative">
        <select
          id={id}
          name={name}
          required={required}
          defaultValue={defaultValue}
          onChange={(e) => onChange?.(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={describedBy(id, error, hint)}
          className={cn(
            controlCls,
            "w-full appearance-none rounded-lg border border-input pr-9 pl-3 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive",
          )}
        >
          <option value="" disabled>
            Choose…
          </option>
          {entries.map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
      </div>
    </Shell>
  );
}

export function CheckboxGroup({ name, label, options, required }: { name: string; label: string; options: readonly string[]; required?: boolean }) {
  const id = useId();
  const error = useFieldError(name);
  return (
    <fieldset aria-describedby={error ? `${id}-error` : undefined} className="space-y-2">
      <legend className="text-sm font-medium">
        {label}
        {required && <span className="text-destructive" aria-hidden> *</span>}
      </legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((o) => (
          <label key={o} className="flex items-center gap-2.5 rounded-lg border bg-background px-3 py-2.5 text-sm has-checked:border-primary has-checked:bg-accent">
            <input type="checkbox" name={name} value={o} className="size-4 accent-[var(--brand-petrol)]" />
            {o}
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-error`} className="text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </fieldset>
  );
}

export function ConsentCheckbox({ name, children }: { name: string; children: React.ReactNode }) {
  const id = useId();
  const error = useFieldError(name);
  return (
    <div>
      <label htmlFor={id} className="flex items-start gap-2.5 text-sm leading-snug">
        <input
          id={id}
          type="checkbox"
          name={name}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 size-4 shrink-0 accent-[var(--brand-petrol)]"
        />
        <span>{children}</span>
      </label>
      {error && (
        <p id={`${id}-error`} className="mt-1 pl-6.5 text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export function Row({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}
