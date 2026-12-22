import { ViewPage, viewMetadata } from "@/components/site/routes";

export const metadata = viewMetadata("pt", "writing");

export default function Writing() {
  return <ViewPage locale="pt" view="writing" />;
}
