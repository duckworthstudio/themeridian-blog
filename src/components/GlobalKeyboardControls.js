'use client';

import { useEffect, useRef, useState } from 'react';

function isTypingTarget(el) {
  if (!el) return false;
  const tag = el.tagName?.toLowerCase();
  return (
    tag === 'input' ||
    tag === 'textarea' ||
    tag === 'select' ||
    el.isContentEditable
  );
}

export default function GlobalKeyboardControls() {
  const [hud, setHud] = useState(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [brightness, setBrightness] = useState(100);
  const [ytMuted, setYtMuted] = useState(false);
  const [ytVolume, setYtVolume] = useState(100);
  const hudTimer = useRef(null);

  const flashHud = (text) => {
    setHud(text);
    if (hudTimer.current) clearTimeout(hudTimer.current);
    hudTimer.current = setTimeout(() => setHud(null), 1400);
  };

  useEffect(() => {
    document.documentElement.style.filter =
      brightness < 100 ? `brightness(${brightness}%)` : '';
    return () => {
      document.documentElement.style.filter = '';
    };
  }, [brightness]);

  useEffect(() => {
    const postToYouTube = (iframe, func, args = []) => {
      try {
        iframe.contentWindow?.postMessage(
          JSON.stringify({ event: 'command', func, args }),
          '*'
        );
      } catch {}
    };

    const onKeyDown = (e) => {
      if (isTypingTarget(document.activeElement)) return;
      if (e.metaKey || e.ctrlKey) return;

      const key = e.key;
      const lower = key.toLowerCase();

      // Help overlay (?)
      if (key === '?') {
        e.preventDefault();
        setHelpOpen((prev) => !prev);
        return;
      }
      if (key === 'Escape' && helpOpen) {
        setHelpOpen(false);
        return;
      }

      // Theme toggle (T)
      if (lower === 't') {
        e.preventDefault();
        const isDark = document.documentElement.classList.toggle('dark');
        try {
          window.localStorage.setItem('theme', isDark ? 'dark' : 'light');
        } catch {}
        flashHud(isDark ? 'Midnight Dark Mode' : 'Ivory Light Mode');
        return;
      }

      // Brightness controls ([ / ] or Alt + ArrowUp/Down)
      if (key === '[' || (e.altKey && key === 'ArrowDown')) {
        e.preventDefault();
        setBrightness((prev) => {
          const next = Math.max(50, prev - 10);
          flashHud(`Brightness ${next}%`);
          return next;
        });
        return;
      }
      if (key === ']' || (e.altKey && key === 'ArrowUp')) {
        e.preventDefault();
        setBrightness((prev) => {
          const next = Math.min(100, prev + 10);
          flashHud(`Brightness ${next}%`);
          return next;
        });
        return;
      }

      // Check for active video player on the page
      const videoEl = document.querySelector('video');
      const ytIframe = document.querySelector('iframe[src*="https://youtube.com"]');
      const startBtn = document.querySelector('[data-video-start="true"]');
      const playerBox = document.querySelector('[data-video-player="true"]');

      // Play / Pause (Space or K)
      if (key === ' ' || lower === 'k') {
        if (videoEl) {
          e.preventDefault();
          if (videoEl.paused) {
            videoEl.play();
            flashHud('Play');
          } else {
            videoEl.pause();
            flashHud('Pause');
          }
          return;
        }
        if (startBtn) {
          e.preventDefault();
          startBtn.click();
          flashHud('Playing Video');
          return;
        }
        if (ytIframe && lower === 'k') {
          e.preventDefault();
          postToYouTube(ytIframe, 'pauseVideo');
          flashHud('Pause / Play');
          return;
        }
      }

      // Mute / Unmute (M)
      if (lower === 'm') {
        if (videoEl) {
          e.preventDefault();
          videoEl.muted = !videoEl.muted;
          flashHud(videoEl.muted ? 'Muted' : 'Unmuted');
          return;
        }
        if (ytIframe) {
          e.preventDefault();
          const nextMute = !ytMuted;
          setYtMuted(nextMute);
          postToYouTube(ytIframe, nextMute ? 'mute' : 'unMute');
          flashHud(nextMute ? 'Muted' : 'Unmuted');
          return;
        }
      }

      // Fullscreen (F)
      if (lower === 'f' && playerBox) {
        e.preventDefault();
        if (!document.fullscreenElement) {
          playerBox.requestFullscreen?.().catch(() => {});
          flashHud('Fullscreen');
        } else {
          document.exitFullscreen?.().catch(() => {});
        }
        return;
      }

      // Volume Up / Down (Shift + ArrowUp / ArrowDown)
      if (e.shiftKey && (key === 'ArrowUp' || key === 'ArrowDown')) {
        const delta = key === 'ArrowUp' ? 0.1 : -0.1;
        if (videoEl) {
          e.preventDefault();
          videoEl.muted = false;
          videoEl.volume = Math.min(1, Math.max(0, Number((videoEl.volume + delta).toFixed(2))));
          flashHud(`Volume ${Math.round(videoEl.volume * 100)}%`);
          return;
        }
        if (ytIframe) {
          e.preventDefault();
          const nextVol = Math.min(100, Math.max(0, ytVolume + (key === 'ArrowUp' ? 10 : -10)));
          setYtVolume(nextVol);
          postToYouTube(ytIframe, 'setVolume', [nextVol]);
          flashHud(`Volume ${nextVol}%`);
          return;
        }
      }

      // Seek Backward / Forward (ArrowLeft / ArrowRight when video active)
      if ((key === 'ArrowLeft' || key === 'ArrowRight') && videoEl) {
        e.preventDefault();
        const step = key === 'ArrowRight' ? 5 : -5;
        videoEl.currentTime = Math.max(0, Math.min(videoEl.duration || 0, videoEl.currentTime + step));
        flashHud(key === 'ArrowRight' ? '+5s' : '-5s');
        return;
      }

      // Enter key support on focused cards/elements
      if (key === 'Enter' && document.activeElement && document.activeElement !== document.body) {
        const linkInside = document.activeElement.querySelector?.('a[href]');
        if (linkInside && document.activeElement.tagName !== 'A' && document.activeElement.tagName !== 'BUTTON') {
          e.preventDefault();
          linkInside.click();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [helpOpen, ytMuted, ytVolume]);

  return (
    <>
      {hud ? (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-[#15191F]/95 px-4 py-2 text-xs font-bold tracking-wide text-[#F7F7F5] shadow-xl ring-1 ring-[#D6B58C]/40"
        >
          {hud}
        </div>
      ) : null}

      {helpOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Keyboard shortcuts"
          style={{ backgroundColor: 'color-mix(in srgb, var(--fg) 50%, transparent)' }}
          className="fixed inset-0 z-[70] grid place-items-center p-4 backdrop-blur-sm"
          onClick={() => setHelpOpen(false)}
        >
          <div
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)',
            }}
            className="w-full max-w-md rounded-2xl border p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-lg font-bold text-fg">Keyboard Shortcuts</h2>
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:text-fg"
              >
                ✕
              </button>
            </div>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between"><dt className="text-muted">Play / Pause Video</dt><dd className="font-mono font-semibold text-fg">Space / K</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Seek -5s / +5s</dt><dd className="font-mono font-semibold text-fg">← / →</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Volume Down / Up</dt><dd className="font-mono font-semibold text-fg">Shift + ↓ / ↑</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Mute / Fullscreen</dt><dd className="font-mono font-semibold text-fg">M / F</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Screen Brightness</dt><dd className="font-mono font-semibold text-fg">[ / ]</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Light / Dark Theme</dt><dd className="font-mono font-semibold text-fg">T</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Search Publication</dt><dd className="font-mono font-semibold text-fg">Ctrl + K</dd></div>
            </dl>
          </div>
        </div>
      ) : null}
    </>
  );
}
