import { PostPage, type PostProps, postMetadata, postStaticParams } from "@/components/site/routes";

// Only slugs with a markdown file in this language exist; anything else is a static 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return postStaticParams("pt");
}

export function generateMetadata(props: PostProps) {
  return postMetadata("pt", props);
}

export default function Page({ params }: PostProps) {
  return <PostPage locale="pt" params={params} />;
}
