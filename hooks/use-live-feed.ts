"use client";

import { useEffect, useState } from "react";
import type { LiveEvent } from "@/lib/realtime/types";

export const LIVE_CHANNEL = "sgsf-live";

/** Broadcast to other tabs in this browser (keeps the demo live even if the
 * check-in and the dashboard land on different serverless instances). */
export function broadcastLive(e: LiveEvent) {
  try {
    const ch = new BroadcastChannel(LIVE_CHANNEL);
    ch.postMessage(e);
    ch.close();
  } catch {}
}

export function useLiveFeed(limit = 25) {
  const [events, setEvents] = useState<LiveEvent[]>([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const seen = new Set<string>();
    const add = (e: LiveEvent) => {
      if (seen.has(e.id)) return;
      seen.add(e.id);
      setEvents((prev) => [e, ...prev].slice(0, limit));
    };

    const es = new EventSource("/api/stream");
    es.onopen = () => setConnected(true);
    es.onerror = () => setConnected(false);
    es.onmessage = (m) => {
      try {
        add(JSON.parse(m.data));
      } catch {}
    };

    let ch: BroadcastChannel | null = null;
    try {
      ch = new BroadcastChannel(LIVE_CHANNEL);
      ch.onmessage = (m) => add(m.data as LiveEvent);
    } catch {}

    return () => {
      es.close();
      ch?.close();
    };
  }, [limit]);

  return { events, connected };
}
