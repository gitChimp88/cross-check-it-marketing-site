import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PostCover } from "@/components/PostCover";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  const image = post.cover ?? "/og.png";
  return {
    title: `${post.title} | Cross Check It`,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/blog/${slug}`,
      type: "article",
      publishedTime: post.date || undefined,
      tags: post.tags,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [image] },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const all = getAllPosts();
  const index = all.findIndex((p) => p.slug === slug);
  const more = all.filter((p) => p.slug !== slug).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date || undefined,
    keywords: post.tags.join(", ") || undefined,
    mainEntityOfPage: `${SITE.url}/blog/${slug}`,
    image: `${SITE.url}${post.cover ?? "/og.png"}`,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: SITE.name },
  };
  const faqLd = post.faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faq.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }
    : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
      <Nav />
      <main className="container">
        <article className="article">
          <Link href="/blog" className="back">← All posts</Link>

          <header className="article-head">
            <div className="chips">
              {post.tags.map((t) => <span className="chip" key={t}>{t}</span>)}
            </div>
            <h1>{post.title}</h1>
            {post.description && <p className="lede">{post.description}</p>}
            <p className="byline">
              <span>{post.author}</span>
              <span aria-hidden>·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden>·</span>
              <span>{post.readingMinutes} min read</span>
              {post.draft && <span className="draft-flag">Draft</span>}
            </p>
          </header>

          <div className="article-cover">
            <PostCover post={post} index={Math.max(index, 0)} priority />
          </div>

          <div className="prose article-body" dangerouslySetInnerHTML={{ __html: post.html }} />

          <aside className="article-cta">
            <h2>Check the next claim yourself</h2>
            <p>Cross Check It shows the evidence behind a claim, how credible each source is and where it leans.</p>
            <Link className="btn btn-green" href="/#waitlist">Join the Pro waitlist</Link>
          </aside>
        </article>

        {more.length > 0 && (
          <section className="more">
            <h2>More from the blog</h2>
            <div className="post-grid">
              {more.map((p, i) => (
                <Link href={`/blog/${p.slug}`} className="post-tile" key={p.slug}>
                  <PostCover post={p} index={index + i + 1} />
                  <div className="chips">
                    {p.tags.map((t) => <span className="chip" key={t}>{t}</span>)}
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <p className="post-meta">{formatDate(p.date)} · {p.readingMinutes} min read</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
