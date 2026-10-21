"use client";

import { BellRing } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function NudgeButton({ firstName }: { firstName: string }) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => toast.success(`Friendly nudge sent to ${firstName}`, { description: "Sent by text from the SHINE number. Your phone number stays private." })}
    >
      <BellRing /> Nudge
    </Button>
  );
}
