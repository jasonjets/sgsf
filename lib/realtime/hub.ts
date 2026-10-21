import type { LiveEvent } from "./types";

// In-process pub/sub. In production this is replaced by the database's
// realtime channel (e.g. Supabase Realtime) fed by Zeffy/Twilio webhooks.

type Listener = (e: LiveEvent) => void;
const g = globalThis as unknown as { __sgsfHub?: Set<Listener> };
const listeners = (g.__sgsfHub ??= new Set<Listener>());

export function publish(e: LiveEvent) {
  listeners.forEach((l) => l(e));
}

export function subscribe(l: Listener) {
  listeners.add(l);
  return () => listeners.delete(l);
}
