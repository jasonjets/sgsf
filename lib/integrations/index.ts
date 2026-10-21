import { mockZeffy } from "./zeffy/mock";
import { liveZeffy } from "./zeffy/live";
import { mockConstantContact } from "./constantContact/mock";
import { liveConstantContact } from "./constantContact/live";
import { mockTwilio } from "./twilio/mock";
import { liveTwilio } from "./twilio/live";

// One switch for the whole app: the prototype runs on mocks; the real build
// sets USE_MOCKS=false and supplies API credentials.
export const USE_MOCKS = process.env.USE_MOCKS !== "false";

export const getZeffy = () => (USE_MOCKS ? mockZeffy : liveZeffy);
export const getConstantContact = () => (USE_MOCKS ? mockConstantContact : liveConstantContact);
export const getTwilio = () => (USE_MOCKS ? mockTwilio : liveTwilio);
export { getAI } from "./ai";
