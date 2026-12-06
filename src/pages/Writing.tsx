import { Heading, CTA } from "../components/Shared";
import { posts, postPath, formatDate } from "../data/posts";
import { projects } from "../projects";
import "../styles/writing.css";

export default function Writing() {
  return (
    <div className="world-shell writing-index">
      <Heading label="05 / Notes from the builds" title="The hard calls behind the projects.">
        <p>Short posts on the decisions that didn’t fit in a case study: data I couldn’t trust, models that fooled me, and systems that had to keep working when the network didn’t.</p>
      </Heading>
      <ol className="post-list">
        {posts.map((post, i) => {
          const project = projects.find((p) => p.id === post.project);
          return (
            <li key={post.slug}>
              <a href={postPath(post.slug)} className="post-row" data-magnetic>
                <span className="post-index">0{i + 1}</span>
                <span className="post-text">
                  <strong>{post.title}</strong>
                  <span>{post.dek}</span>
                </span>
                <span className="post-meta">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span>{post.readMinutes} min read{project ? ` · ${project.title.split(" — ")[0]}` : ""}</span>
                </span>
                <span className="post-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          );
        })}
      </ol>
      <CTA />
    </div>
  );
}
