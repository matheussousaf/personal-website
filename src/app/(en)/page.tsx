import { ViewPage, viewMetadata } from "@/components/site/routes";

export const metadata = viewMetadata("en", "index");

export default function Home() {
  return <ViewPage locale="en" view="index" />;
}
