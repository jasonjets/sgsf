import { Home } from "@/components/site/home";
import { siteData } from "@/components/site/data";

export default function HomePage() {
  return <Home data={siteData()} />;
}
