import Link from "next/link";
import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Cross Check It",
  description: "News and updates from Cross Check It.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const posts = getAllPosts();
  return (
    <>
      <Nav />
      <main className="container">
        <div className="prose-wrap">
          <h1>Blog</h1>
          <div className="post-list">
            {posts.length === 0 && <p className="meta">No posts yet.</p>}
            {posts.map((p) => (
              <Link href={`/blog/${p.slug}`} className="post-card" key={p.slug}>
                <p className="meta">{p.date}</p>
                <h2>{p.title}</h2>
                {p.description && <p>{p.description}</p>}
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
