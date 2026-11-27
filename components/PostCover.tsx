import type { PostMeta } from "@/lib/blog";
import { Logo } from "./Logo";

// Uses the post's `cover` image when it has one. Otherwise draws a branded
// placeholder in one of three tints, so the blog looks finished from the first post.
const TINTS = ["mint", "indigo", "sand"] as const;

export function PostCover({ post, index = 0, priority = false }: { post: PostMeta; index?: number; priority?: boolean }) {
  if (post.cover) {
    return (
      <div className="cover">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.cover} alt="" width={1600} height={900} loading={priority ? "eager" : "lazy"} />
      </div>
    );
  }
  const tint = TINTS[index % TINTS.length];
  return (
    <div className={`cover cover-fallback tint-${tint}`} aria-hidden>
      <Logo />
      {post.tags[0] && <span className="cover-label">{post.tags[0]}</span>}
    </div>
  );
}
