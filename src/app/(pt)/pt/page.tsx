import { ViewPage, viewMetadata } from "@/components/site/routes";

export const metadata = viewMetadata("pt", "index");

export default function Home() {
  return <ViewPage locale="pt" view="index" />;
}
