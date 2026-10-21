import { Events } from "@/components/site/events";
import { siteData } from "@/components/site/data";

export const metadata = { title: "Events" };

export default function EventsPage() {
  const { upcoming, past } = siteData();
  return <Events data={{ upcoming, past }} />;
}
