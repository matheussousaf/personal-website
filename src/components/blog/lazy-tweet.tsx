"use client";

import { lazy, Suspense } from "react";

const Tweet = lazy(() => import("./tweet-embed").then(({ TweetEmbed }) => ({ default: TweetEmbed })));

export function LazyTweet({ id, loading }: { id: string; loading: string }) {
  return (
    <Suspense fallback={<p role="status">{loading}</p>}>
      <Tweet id={id} />
    </Suspense>
  );
}
