import { ViewPage, viewMetadata } from "@/components/site/routes";

export const metadata = viewMetadata("en", "writing");

export default function Writing() {
  return <ViewPage locale="en" view="writing" />;
}
