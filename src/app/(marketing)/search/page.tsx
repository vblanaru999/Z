import Link from "next/link";
import { NEWS_POSTS, SEARCH_PAGES } from "../../../lib/site-content";

export const metadata = { title: "Search" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const query = await searchParams;
  const raw = Array.isArray(query.q) ? query.q[0] : query.q;
  const q = (raw ?? "").trim().toLowerCase();
  const pages = SEARCH_PAGES.filter(
    (page) => !q || page.title.toLowerCase().includes(q) || page.blurb.toLowerCase().includes(q),
  );
  const posts = NEWS_POSTS.filter(
    (post) => !q || post.title.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q),
  );

  return (
    <section className="df-section">
      <div className="df-wrap">
        <h1 className="df-page-title">Search</h1>
        <p>{q ? `Results for “${raw}”` : "Browse pages on this site."}</p>
        {pages.map((page) => (
          <article className="df-result" key={page.href}>
            <Link href={page.href}>{page.title}</Link>
            <p>{page.blurb}</p>
          </article>
        ))}
        {posts.map((post) => (
          <article className="df-result" key={post.slug}>
            <Link href={`/news/${post.slug}`}>{post.title}</Link>
            <p>{post.excerpt}</p>
          </article>
        ))}
        {pages.length === 0 && posts.length === 0 ? <p>No pages matched that search.</p> : null}
      </div>
    </section>
  );
}
