import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import highlight from "rehype-highlight";
import { ArrowLeft } from "lucide-react";
import Avatar from "../../about/avatar";
import { posts } from "../posts";
import { Meta, Cover, Entry } from "../entry";
import Reading from "../reading";
import "highlight.js/styles/github-dark.css";
import "../journal.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return posts().map(({ summary }) => ({ slug: summary.slug }));
}
function findPost(slug: string) {
  return posts().find((p) => p.summary.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const { summary: p } = findPost((await params).slug);
  return {
    title: p.title + " — Yeffry",
    description: p.excerpt,
    openGraph: {
      type: "article",
      title: p.title,
      description: p.excerpt,
      publishedTime: p.date,
    },
  };
}
export default async function Post({ params }: Props) {
  const { summary: p, content } = findPost((await params).slug);
  const related = posts()
    .map((item) => item.summary)
    .filter((item) => item.slug !== p.slug)
    .sort(
      (a, b) =>
        Number(b.category === p.category) - Number(a.category === p.category),
    )
    .slice(0, 2);
  return (
    <div className="wrap notebook reading">
      <article>
        <div className="measure">
          <Link href="/journal" className="back">
            <ArrowLeft size={15} /> Back to Journal
          </Link>
          <Meta post={p} />
          <h1>{p.title}</h1>
          <p className="deck">{p.excerpt}</p>
          <div className="byline">
            <Avatar /> Yeffry <Reading />
          </div>
        </div>
        <Cover post={p} />
        <div className="measure prose">
          <Markdown
            rehypePlugins={[highlight]}
            components={{
              img: ({ src, alt }) =>
                typeof src === "string" && /\.mp4$/i.test(src) ? (
                  <video
                    src={src}
                    aria-label={alt}
                    controls
                    preload="metadata"
                  />
                ) : (
                  <img src={src} alt={alt ?? ""} loading="lazy" />
                ),
            }}
          >
            {content}
          </Markdown>
          <div className="pen" id="signature">
            — Yeffry
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <aside>
          <h2>Keep reading</h2>
          {related.map((item) => (
            <Entry key={item.slug} post={item} />
          ))}
        </aside>
      )}
    </div>
  );
}
