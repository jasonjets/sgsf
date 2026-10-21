import { mockAI } from "./mock";
import type { AIClient } from "./types";

// Real build: a server-side client backed by Claude, prompted with SGSF's
// voice guide and grounded on the analytics in lib/. Same interface.
export const getAI = (): AIClient => mockAI;
