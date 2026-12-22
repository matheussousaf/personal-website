import { ViewPage, viewMetadata } from "@/components/site/routes";

export const metadata = viewMetadata("en", "about");

export default function About() {
  return <ViewPage locale="en" view="about" />;
}
