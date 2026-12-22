import { ViewPage, viewMetadata } from "@/components/site/routes";

export const metadata = viewMetadata("pt", "about");

export default function About() {
  return <ViewPage locale="pt" view="about" />;
}
