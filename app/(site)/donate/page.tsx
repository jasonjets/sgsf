import { Donate } from "@/components/site/donate";
import { siteData } from "@/components/site/data";

export const metadata = { title: "Donate" };

export default function DonatePage() {
  return <Donate gala={siteData().gala} />;
}
