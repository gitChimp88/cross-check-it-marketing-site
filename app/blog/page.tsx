import Link from "next/link";
import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PostCover } from "@/components/PostCover";
import { formatDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Cross Check It",
  description: "Notes on spotting misinformation, reading research and trusting what you share.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const posts = getAllPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <Nav />
      <main className="container blog">
        <header className="blog-head">
          <h1>Blog</h1>
          <p>Notes on spotting misinformation, reading research and trusting what you share.</p>
        </header>

        {!featured && (
          <div className="blog-empty">
            <h2>First posts are on the way</h2>
            <p>We are writing about how to check claims, read research and spot spin. Join the Pro waitlist to hear when we publish.</p>
            <Link className="btn btn-green" href="/#waitlist">Join the waitlist</Link>
          </div>
        )}

        {featured && (
          <Link href={`/blog/${featured.slug}`} className="featured">
            <PostCover post={featured} index={0} priority />
            <div className="featured-body">
              <div className="chips">
                {featured.tags.map((t) => <span className="chip" key={t}>{t}</span>)}
              </div>
              <h2>{featured.title}</h2>
              <p>{featured.description}</p>
              <p className="post-meta">
                {formatDate(featured.date)} · {featured.readingMinutes} min read
              </p>
            </div>
          </Link>
        )}

        {rest.length > 0 && (
          <div className="post-grid">
            {rest.map((p, i) => (
              <Link href={`/blog/${p.slug}`} className="post-tile" key={p.slug}>
                <PostCover post={p} index={i + 1} />
                <div className="chips">
                  {p.tags.map((t) => <span className="chip" key={t}>{t}</span>)}
                </div>
                <h2>{p.title}</h2>
                <p>{p.description}</p>
                <p className="post-meta">
                  {formatDate(p.date)} · {p.readingMinutes} min read
                </p>
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
