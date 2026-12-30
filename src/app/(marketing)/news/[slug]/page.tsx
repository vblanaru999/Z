import Link from "next/link";
import { notFound } from "next/navigation";
import { NEWS_POSTS } from "../../../../lib/site-content";

export function generateStaticParams() {
  return NEWS_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = NEWS_POSTS.find((item) => item.slug === slug);
  return { title: post?.title ?? "Article" };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = NEWS_POSTS.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <section className="df-section">
      <div className="df-wrap">
        <p>
          <Link href="/news">News & Articles</Link>
        </p>
        <h1 className="df-page-title">{post.title}</h1>
        <p>
          {post.date} · {post.tags.join(", ")}
        </p>
        <img src={post.image} alt="" style={{ width: "100%", maxHeight: 360, objectFit: "cover", margin: "16px 0" }} />
        {post.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
