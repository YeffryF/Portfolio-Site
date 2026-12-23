import Link from "next/link";
import Image from "next/image";
import Avatar from "../about/avatar";
import type { Summary } from "./posts";

function PostDate({ post }: { post: Summary }) {
  return (
    <time dateTime={post.date}>
      {new Date(post.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      })}
    </time>
  );
}

export function Meta({ post }: { post: Summary }) {
  return (
    <div className="post-meta">
      <span>{post.category}</span> · <PostDate post={post} /> · {post.minutes}{" "}
      min read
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
export function Entry({ post }: { post: Summary }) {
  return (
    <Link className="blog-entry" href={"/journal/" + post.slug}>
      <div className="post-author">
        <Avatar />
        <div>
          Yeffry Fermin
          <PostDate post={post} />
        </div>
      </div>
      <div className="post-preview">
        <h2>{post.title}</h2>
        <p>{post.excerpt}</p>
        <div className="post-details">
          <div>
            {post.tags.map((tag) => (
              <span key={tag}>#{tag}</span>
            ))}
          </div>
          <span>{post.minutes} min read</span>
        </div>
      </div>
    </Link>
  );
}
