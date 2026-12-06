import { Button } from '../components/Shared';
import { projects } from '../projects';
import { posts, postPath } from '../data/posts';

/** A wrong turn should still lead somewhere worth seeing. */
export default function NotFound(){
 const picks=['afri-index','firesafe','terrascope'].map(id=>projects.find(p=>p.id===id)!).filter(Boolean);
 return <div className="world-shell not-found">
  <p className="world-label">404 / A wrong turn</p>
  <h1 className="not-found-title" aria-label="404. This page isn’t in my world."><span aria-hidden="true" className="not-found-code">4<span className="not-found-zero">0</span>4</span><span aria-hidden="true">This page isn’t in my world.</span></h1>
  <p className="not-found-lead">It may have moved, or the link was mistyped. While you’re here, these are good places to start.</p>
  <div className="world-actions"><Button href="/">Back home</Button><Button href="/work" secondary>See the work</Button></div>
  <ul className="not-found-links">
   {picks.map(p=><li key={p.id}><a href={`/work/${p.id}`} data-magnetic><span className="world-label">{p.tags[0]}</span><strong>{p.title.split(' — ')[0]}</strong><span aria-hidden="true">↗</span></a></li>)}
   <li><a href={postPath(posts[0].slug)} data-magnetic><span className="world-label">Writing</span><strong>{posts[0].title}</strong><span aria-hidden="true">↗</span></a></li>
  </ul>
 </div>
}
