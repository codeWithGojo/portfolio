import { useParams } from "react-router-dom";
import NotFound from "./NotFound";
import { posts, postPath, formatDate } from "../data/posts";
import { projects } from "../projects";
import { Button } from "../components/Shared";
import { ProjectCTA } from "../components/Craft";
import "../styles/writing.css";

export default function Post() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFound />;
  const project = projects.find((p) => p.id === post.project);
  const next = posts[(posts.indexOf(post) + 1) % posts.length];
  return (
    <>
      <article className="world-shell post">
        <nav aria-label="Breadcrumb" className="world-text-link"><a href="/">Home</a> / <a href="/writing">Writing</a></nav>
        <header className="post-head">
          <p className="world-label"><time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readMinutes} min read</p>
          <h1>{post.title}</h1>
          <p className="post-dek">{post.dek}</p>
        </header>
        <div className="post-body">
          {post.body.map((section, i) => (
            <section key={i}>
              {section.heading && <h2>{section.heading}</h2>}
              {section.paragraphs.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
            </section>
          ))}
        </div>
        <footer className="post-foot">
          {project && <Button href={`/work/${project.id}`} secondary>Read the {project.title.split(" — ")[0]} case study</Button>}
          <a className="post-next" href={postPath(next.slug)} data-magnetic>
            <span className="world-label">Next note</span>
            <strong>{next.title}</strong>
          </a>
        </footer>
      </article>
      {project && <ProjectCTA project={project} />}
    </>
  );
}
