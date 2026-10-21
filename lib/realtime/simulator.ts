import { ADULT_FIRST_NAMES, LAST_NAMES } from "@/lib/demo/constants";
import type { LiveEvent } from "./types";

// Simulates what Zeffy and Twilio webhooks will deliver in production.
let n = 0;
const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)];

export function simulatedEvent(): LiveEvent {
  const name = `${pick(ADULT_FIRST_NAMES)} ${pick(LAST_NAMES)[0]}.`;
  const roll = Math.random();
  const at = new Date().toISOString();
  n++;
  if (roll < 0.45) {
    const amount = pick([25, 25, 50, 50, 100, 100, 250, 500, 35, 75]);
    return { id: `sim-${n}`, kind: "donation", at, amount, title: `${name} donated`, detail: pick(["Give to SUPERGirls SHINE", "SHINE Scholarship Fund", "Give to SUPERGirls SHINE · monthly"]) };
  }
  if (roll < 0.7) {
    const tickets = pick([1, 2, 2, 4]);
    return { id: `sim-${n}`, kind: "ticket", at, amount: tickets * 150, title: `${name} bought ${tickets} gala ticket${tickets > 1 ? "s" : ""}`, detail: "SHINE Gala 2026 · Zeffy ticketing" };
  }
  if (roll < 0.8) {
    return { id: `sim-${n}`, kind: "membership", at, amount: 150, title: `${name} paid a membership`, detail: "2026–27 Program Membership" };
  }
  const mood = pick([3, 4, 4, 5, 5]);
  return { id: `sim-${n}`, kind: "sms", at, mood, title: `A girl replied "${mood}" by text`, detail: "Weekly check-in · SMS" };
}
