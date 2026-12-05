"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function VideoPreview({ poster, source, expanded }: { poster: string; source: string; expanded: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [requested, setRequested] = useState(false);
  const [playing, setPlaying] = useState(false);
  const hovering = useRef(false);
  function stop() { hovering.current = false; video.current?.pause(); setPlaying(false); }
  function start() {
    if (expanded || !matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    hovering.current = true;
    setRequested(true);
    if (video.current?.readyState && video.current.readyState >= 2) void video.current.play().then(() => { if (hovering.current) setPlaying(true); else video.current?.pause(); }).catch(() => {});
  }
  useEffect(() => {
    if (requested && hovering.current) void video.current?.play().then(() => { if (hovering.current) setPlaying(true); else video.current?.pause(); }).catch(() => {});
  }, [requested]);
  useEffect(() => {
    if (expanded) { hovering.current = false; video.current?.pause(); setPlaying(false); }
  }, [expanded]);
  useEffect(() => {
    function pause(event: Event) {
      if ((event.target instanceof HTMLDetailsElement && !event.target.open && event.target.contains(video.current)) || document.hidden) {
        hovering.current = false; video.current?.pause(); setPlaying(false);
      }
    }
    document.addEventListener("toggle", pause, true);
    document.addEventListener("visibilitychange", pause);
    return () => { document.removeEventListener("toggle", pause, true); document.removeEventListener("visibilitychange", pause); };
  }, []);
  return <div className={`video-thumbnail${playing ? " preview-active" : ""}`} onPointerEnter={start} onPointerLeave={stop}>
    <Image src={poster} alt="" width={600} height={750} sizes="(max-width:700px) 90vw, 40vw" />
    {requested && <video ref={video} src={source} muted loop playsInline preload="none" aria-hidden="true" onCanPlay={() => { if (hovering.current) void video.current?.play().then(() => { if (hovering.current) setPlaying(true); else video.current?.pause(); }).catch(() => {}); }} />}
    <span><Play size={20} fill="currentColor" /></span>
  </div>;
}
