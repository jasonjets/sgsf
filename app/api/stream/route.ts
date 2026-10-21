import { subscribe } from "@/lib/realtime/hub";
import { simulatedEvent } from "@/lib/realtime/simulator";
import type { LiveEvent } from "@/lib/realtime/types";

export const dynamic = "force-dynamic";

// Server-sent events feed for the admin dashboard. Prototype: simulated
// Zeffy/SMS events plus real check-ins submitted in this server process.
export async function GET(req: Request) {
  const encoder = new TextEncoder();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let unsubscribe: (() => void) | undefined;

  const stream = new ReadableStream({
    start(controller) {
      const send = (e: LiveEvent) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(e)}\n\n`));
      unsubscribe = subscribe(send);
      const tick = () => {
        send(simulatedEvent());
        timer = setTimeout(tick, 7000 + Math.random() * 9000);
      };
      timer = setTimeout(tick, 2500);
      controller.enqueue(encoder.encode(": connected\n\n"));
    },
    cancel() {
      clearTimeout(timer);
      unsubscribe?.();
    },
  });

  req.signal.addEventListener("abort", () => {
    clearTimeout(timer);
    unsubscribe?.();
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache, no-transform", Connection: "keep-alive" },
  });
}
