import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Summary } from "./posts";

export function Meta({ post }: { post: Summary }) {
  return (
    <div className="post-meta">
      <span>{post.category}</span> ·{" "}
      <time dateTime={post.date}>
        {new Date(post.date).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          timeZone: "UTC",
        })}
      </time>{" "}
      · {post.minutes} min read
    </div>
  );
}
export function Cover({ post }: { post: Summary }) {
  return post.cover ? (
    <Image
      src={post.cover}
      width={1200}
      height={720}
      alt=""
      className="cover"
      sizes="(max-width:700px) 90vw, 850px"
    />
  ) : null;
}
export function Entry({
  post,
  featured = false,
}: {
  post: Summary;
  featured?: boolean;
}) {
  return (
    <Link
      className={featured ? "lead-entry" : "entry"}
      href={"/journal/" + post.slug}
    >
      <Cover post={post} />
      <div>
        {featured && <div className="pen">Featured ↘</div>}
        <Meta post={post} />
        <h2>{post.title}</h2>
        <p>{post.excerpt}</p>
        {featured && (
          <span className="read">
            Read the entry <ArrowRight size={16} />
          </span>
        )}
      </div>
      {!featured && <ArrowRight className="row-arrow" size={18} />}
    </Link>
  );
}
