import { Mail, MessageSquareText } from "lucide-react";
import type { Automation } from "@/lib/data/types";
import { cn } from "@/lib/utils";

export function ChannelBadge({ channel, className }: { channel: Automation["channel"]; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 text-xs text-muted-foreground", className)}>
      {channel !== "sms" && (
        <span className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-1.5 py-0.5 font-medium text-primary">
          <Mail className="size-3" /> Email
        </span>
      )}
      {channel !== "email" && (
        <span className="inline-flex items-center gap-1 rounded-md bg-brand-teal/15 px-1.5 py-0.5 font-medium text-brand-teal">
          <MessageSquareText className="size-3" /> SMS
        </span>
      )}
    </span>
  );
}
