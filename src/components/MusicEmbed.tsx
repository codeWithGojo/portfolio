import { useEffect, useRef, useState } from 'react';

/**
 * Spotify players load on their own as they approach the viewport, so nobody has to click "Load player".
 * Before that (and without JavaScript) the card shows the release and a manual button, so the page stays light.
 */
export default function MusicEmbed({artist,release,id,type}:{artist:string;release:string;id:string;type:string}){
 const root=useRef<HTMLDivElement>(null);const [loaded,setLoaded]=useState(false);
 useEffect(()=>{
  const el=root.current;if(!el||loaded)return;
  if(!('IntersectionObserver' in window)){setLoaded(true);return}
  const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setLoaded(true);observer.disconnect()}},{rootMargin:'400px 0px'});
  observer.observe(el);return()=>observer.disconnect();
 },[loaded]);
 return <div className="music-player" ref={root}>{loaded?<iframe title={`${artist} — ${release} official Spotify player`} src={`https://open.spotify.com/embed/${type}/${id}?theme=0`} loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin"/>:<div className="music-player-preview"><span aria-hidden="true" className="music-record-icon">♫</span><div><strong>{release}</strong><span>{artist}</span></div><button type="button" onClick={()=>setLoaded(true)} aria-label={`Load ${release} by ${artist} on Spotify`}>Load player <span aria-hidden="true">▶</span></button></div>}<a href={`https://open.spotify.com/${type}/${id}`} target="_blank" rel="noreferrer" className="music-player-link">Open in Spotify ↗</a></div>;
}
