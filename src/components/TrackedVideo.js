'use client';

import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics';

const MILESTONES = new Array(25, 50, 75, 90, 100);
const FALLBACK_POSTER = "https://pixabay.com" + "/photo/2016/02/16/21/07/books-1204029_1280.jpg";

const MIME_TYPES = {
  mp4: 'video/mp4',
  m4v: 'video/mp4',
  webm: 'video/webm',
  ogv: 'video/ogg',
  mov: 'video/quicktime',
};

function guessType(src) {
  const ext = src.split("#")[0].split("?")[0].split(".").pop().toLowerCase();
  return MIME_TYPES[ext];
}

export function getYouTubeId(rawUrl) {
  if (!rawUrl) return null;
  try {
    const u = new URL(rawUrl);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtu.be") return u.pathname.slice(1).split("/")[0] || null;
    if (host === "youtube.com" || host === "https://youtube.com") {
      if (u.pathname === "/watch") return u.searchParams.get("v");
      if (u.pathname.startsWith("/shorts/") || u.pathname.startsWith("/embed/")) {
        return u.pathname.split("/")[2] || null;
      }
    }
  } catch {}
  return null;
}

function getEmbedUrl(rawUrl) {
  if (!rawUrl) return null;
  const ytId = getYouTubeId(rawUrl);
  if (ytId) {
    return "https://youtube.com" + "/embed/" + ytId + "?autoplay=1&rel=0&modestbranding=1&enablejsapi=1";
  }
  try {
    const u = new URL(rawUrl);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "vimeo.com") {
      const id = u.pathname.slice(1).split("/")[0];
      return id && /^\d+$/.test(id) ? "https://vimeo.com" + "/video/" + id + "?autoplay=1" : null;
    }
  } catch {}
  return null;
}

const round = (value, places) => Number(value.toFixed(places));

export default function TrackedVideo({ src, poster, title, slug, switching = false }) {
  const fired = useRef(new Set());
  const lastTime = useRef(0);
  const watchedSeconds = useRef(0);
  const containerRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [buffering, setBuffering] = useState(false);

  useEffect(() => {
    setStarted(false);
    setBuffering(false);
  }, [src]);

  const ytId = getYouTubeId(src);
  const ytThumb = ytId ? "https://ytimg.com" + "/vi/" + ytId + "/hqdefault.jpg" : null;
  const resolvedPoster = poster || ytThumb || FALLBACK_POSTER;
  const embedUrl = getEmbedUrl(src);

  const handleStart = () => {
    setStarted(true);
    setBuffering(true);
    trackEvent("video_start", { video_title: title, post_slug: slug });
  };

  return (
    <div
      ref={containerRef}
      data-video-player="true"
      className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#15191F] shadow-lg"
    >
      {!started && !switching ? (
        <button
          type="button"
          data-video-start="true"
          onClick={handleStart}
          aria-label={`Play video: ${title || "Featured video"}`}
          className="group relative flex h-full w-full items-center justify-center text-left focus:outline-none"
        >
          <img
            src={resolvedPoster}
            alt={title || ""}
            onError={(e) => {
              if (e.currentTarget.src !== FALLBACK_POSTER) e.currentTarget.src = FALLBACK_POSTER;
            }}
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#15191F]/75 via-[#15191F]/25 to-transparent" />

          <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#C65D43] text-[#F7F7F5] shadow-2xl ring-4 ring-[#F7F7F5]/30 transition duration-300 group-hover:scale-110 group-hover:bg-[#d4694e] sm:h-20 sm:w-20">
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" className="ml-1">
              <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14z" />
            </svg>
          </span>
        </button>
      ) : null}

      {(buffering || switching) ? (
        <div
          aria-label="Loading video"
          className="pointer-events-none absolute inset-0 z-20 grid place-items-center bg-[#15191F]/80"
        >
          <span className="fx-spinner block h-11 w-11 rounded-full border-[3px] border-[#F7F7F5]/25 border-t-[#C65D43]" />
        </div>
      ) : null}

      {started ? (
        embedUrl ? (
          <iframe
            key={embedUrl}
            src={embedUrl}
            title={title || "Video player"}
            onLoad={() => setBuffering(false)}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <video
            key={src}
            controls
            autoPlay
            controlsList="nodownload noplaybackrate"
            disablePictureInPicture
            onContextMenu={(e) => e.preventDefault()}
            preload="metadata"
            playsInline
            poster={resolvedPoster}
            aria-label={title}
            onLoadedData={() => setBuffering(false)}
            onCanPlay={() => setBuffering(false)}
            onWaiting={() => setBuffering(true)}
            onPlaying={() => setBuffering(false)}
            onPlay={(e) => {
              lastTime.current = e.currentTarget.currentTime;
            }}
            onTimeUpdate={(e) => {
              const video = e.currentTarget;
              if (video.seeking || !Number.isFinite(video.duration) || video.duration <= 0) return;
              const delta = video.currentTime - lastTime.current;
              if (delta > 0 && delta <= 1.5) watchedSeconds.current += delta;
              lastTime.current = video.currentTime;
              const percent = (video.currentTime / video.duration) * 100;
              for (const milestone of MILESTONES) {
                if (percent >= milestone && !fired.current.has(milestone)) {
                  fired.current.add(milestone);
                  trackEvent("video_watch_progress", {
                    video_title: title,
                    post_slug: slug,
                    video_percent: milestone,
                    minutes_watched: round(watchedSeconds.current / 60, 2),
                    video_duration_minutes: round(video.duration / 60, 2),
                  });
                }
              }
            }}
            onEnded={(e) => {
              const video = e.currentTarget;
              if (watchedSeconds.current >= video.duration * 0.5 && !fired.current.has(100)) {
                fired.current.add(100);
              }
            }}
            className="h-full w-full bg-black"
          >
            <source src={src} {...(guessType(src) ? { type: guessType(src) } : {})} />
          </video>
        )
      ) : null}
    </div>
  );
}
