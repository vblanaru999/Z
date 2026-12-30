import Link from "next/link";
import { NEWS_POSTS } from "../../../lib/site-content";

export const metadata = { title: "News & Articles" };

export default function NewsPage() {
  return (
    <>
      <section className="df-orange-band">
        <h1>News & Articles</h1>
      </section>
      <section className="df-section">
        <div className="df-wrap df-news">
          <div>
            {NEWS_POSTS.map((post) => (
              <article className="df-post" key={post.slug}>
                <img src={post.image} alt="" />
                <div>
                  <h2>
                    <Link href={`/news/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p>
                    {post.date} · {post.tags.join(", ")}
                  </p>
                  <p>{post.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
          <aside className="df-side">
            <h3>Recent Posts</h3>
            <ul>
              {NEWS_POSTS.map((post) => (
                <li key={post.slug}>
                  <Link href={`/news/${post.slug}`}>{post.title}</Link>
                </li>
              ))}
            </ul>
            <h3>Categories</h3>
            <p>Drivers, Local Delivery, Parcel Delivery Industry, Pricing, Shippers</p>
          </aside>
        </div>
      </section>
    </>
  );
}
