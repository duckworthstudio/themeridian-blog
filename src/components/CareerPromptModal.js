'use client';

import { useEffect, useState } from 'react';
import { trackEvent } from '@/lib/analytics';
import { site } from '@/lib/site';

const DELAY_MS = 7 * 60 * 1000; // 7 minutes
const SEEN_KEY = 'meridian_career_prompt_seen';

export default function CareerPromptModal() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState('choose'); // 'choose' | 'hiring' | 'seeking' | 'done'

  const [seekerEmail, setSeekerEmail] = useState('');
  const [seekerCategory, setSeekerCategory] = useState('All');

  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [category, setCategory] = useState('Technology');
  const [workMode, setWorkMode] = useState('Remote');
  const [location, setLocation] = useState('Remote (Worldwide)');
  const [salary, setSalary] = useState('');
  const [applyUrl, setApplyUrl] = useState('');
  const [summary, setSummary] = useState('');

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SEEN_KEY)) return;
    } catch {}

    const timer = setTimeout(() => {
      setOpen(true);
      try {
        window.sessionStorage.setItem(SEEN_KEY, '1');
      } catch {}
      trackEvent('career_prompt_shown');
    }, DELAY_MS);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!open) return null;

  const handleSeekerSubmit = (e) => {
    e.preventDefault();
    if (!seekerEmail.trim()) return;
    trackEvent('job_alerts_subscribe', { category: seekerCategory });
    try {
      const existing = JSON.parse(window.localStorage.getItem('meridian_job_alerts') || '[]');
      existing.push({ email: seekerEmail.trim(), category: seekerCategory, date: new Date().toISOString() });
      window.localStorage.setItem('meridian_job_alerts', JSON.stringify(existing));
    } catch {}
    setMode('done');
  };

  const handleHiringSubmit = (e) => {
    e.preventDefault();
    trackEvent('job_listing_submitted', { category, workMode });

    const recipient = site.contactEmail || '';
    const subject = encodeURIComponent(`[Job Submission] ${jobTitle} at ${company}`);
    const body = encodeURIComponent(
      `New Job Listing Submission for ${site.name}\n\n` +
      `Job Title: ${jobTitle}\n` +
      `Company: ${company}\n` +
      `Department: ${category}\n` +
      `Work Mode: ${workMode}\n` +
      `Location: ${location}\n` +
      `Salary: ${salary || 'Not specified'}\n` +
      `Apply Link/Email: ${applyUrl}\n\n` +
      `Role Summary:\n${summary}`
    );

    if (recipient) {
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    }
    setMode('done');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="career-modal-title"
      style={{ backgroundColor: 'color-mix(in srgb, var(--fg) 55%, transparent)' }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        style={{
          backgroundColor: 'var(--bg)',
          borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)',
        }}
        className="relative my-8 w-full max-w-lg rounded-2xl border p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close popup"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-lg text-muted hover:bg-muted/10 hover:text-fg"
        >
          ✕
        </button>

        {mode === 'choose' ? (
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              {site.name} Career Network
            </p>
            <h2 id="career-modal-title" className="mt-2 font-editorial text-2xl font-bold text-fg sm:text-3xl">
              Are you hiring, or looking for your next role?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              We connect readers across technology, business, fashion, and culture with teams worldwide.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setMode('hiring')}
                className="surface-card flex flex-col items-start rounded-xl p-4 text-left transition hover:border-accent"
              >
                <span className="rounded bg-accent px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                  For Teams
                </span>
                <span className="mt-2.5 font-heading text-lg font-bold text-fg">
                  I&apos;m Hiring
                </span>
                <span className="mt-1 text-xs leading-relaxed text-muted">
                  Send your role details to be published on our Jobs Board.
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMode('seeking')}
                className="surface-card flex flex-col items-start rounded-xl p-4 text-left transition hover:border-accent"
              >
                <span className="surface-tint rounded px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-fg">
                  For Talent
                </span>
                <span className="mt-2.5 font-heading text-lg font-bold text-fg">
                  Seeking a Job
                </span>
                <span className="mt-1 text-xs leading-relaxed text-muted">
                  Get email alerts for new jobs only—zero general spam.
                </span>
              </button>
            </div>
          </div>
        ) : null}
        {mode === 'seeking' ? (
          <div>
            <button
              type="button"
              onClick={() => setMode('choose')}
              className="text-xs font-semibold text-accent hover:underline"
            >
              ← Back
            </button>
            <h2 id="career-modal-title" className="mt-2 font-heading text-2xl font-bold text-fg">
              Job Notifications Only
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Enter your email to receive alerts strictly when new jobs are posted on {site.name}.
            </p>

            <form onSubmit={handleSeekerSubmit} className="mt-5 space-y-3.5">
              <div>
                <label htmlFor="seeker-cat" className="block text-xs font-bold uppercase tracking-wider text-fg">
                  Preferred Field
                </label>
                <select
                  id="seeker-cat"
                  value={seekerCategory}
                  onChange={(e) => setSeekerCategory(e.target.value)}
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)',
                  }}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 text-sm text-fg focus:border-accent focus:outline-none"
                >
                  <option value="All">All Categories</option>
                  <option value="Technology">Technology</option>
                  <option value="Business">Business</option>
                  <option value="Fashion">Fashion &amp; Style</option>
                  <option value="Culture">Culture</option>
                </select>
              </div>

              <div>
                <label htmlFor="seeker-email" className="block text-xs font-bold uppercase tracking-wider text-fg">
                  Email Address
                </label>
                <input
                  id="seeker-email"
                  type="email"
                  required
                  value={seekerEmail}
                  onChange={(e) => setSeekerEmail(e.target.value)}
                  placeholder="you@example.com"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)',
                  }}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border px-3.5 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="min-h-[46px] w-full rounded-lg bg-accent px-5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
              >
                Notify Me of New Jobs
              </button>
            </form>
          </div>
        ) : null}

        {mode === 'hiring' ? (
          <div>
            <button
              type="button"
              onClick={() => setMode('choose')}
              className="text-xs font-semibold text-accent hover:underline"
            >
              ← Back
            </button>
            <h2 id="career-modal-title" className="mt-2 font-heading text-2xl font-bold text-fg">
              Submit a Job to Publish
            </h2>
            <p className="mt-1 text-xs text-muted">
              Send your role details below and our editorial desk will list it on our Jobs Board.
            </p>

            <form onSubmit={handleHiringSubmit} className="mt-4 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="Job Title *"
                  style={{ backgroundColor: 'var(--bg)', borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)' }}
                  className="min-h-[42px] w-full rounded-lg border px-3 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company Name *"
                  style={{ backgroundColor: 'var(--bg)', borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)' }}
                  className="min-h-[42px] w-full rounded-lg border px-3 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <select
                  aria-label="Department"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  style={{ backgroundColor: 'var(--bg)', borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)' }}
                  className="min-h-[42px] w-full rounded-lg border px-3 text-sm text-fg focus:border-accent focus:outline-none"
                >
                  <option value="Technology">Technology</option>
                  <option value="Business">Business</option>
                  <option value="Fashion">Fashion &amp; Style</option>
                  <option value="Culture">Culture</option>
                </select>

                <select
                  aria-label="Work Arrangement"
                  value={workMode}
                  onChange={(e) => setWorkMode(e.target.value)}
                  style={{ backgroundColor: 'var(--bg)', borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)' }}
                  className="min-h-[42px] w-full rounded-lg border px-3 text-sm text-fg focus:border-accent focus:outline-none"
                >
                  <option value="Remote">Remote (Worldwide)</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                </select>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Location *"
                  style={{ backgroundColor: 'var(--bg)', borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)' }}
                  className="min-h-[42px] w-full rounded-lg border px-3 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none"
                />
                <input
                  type="text"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  placeholder="Salary Range (optional)"
                  style={{ backgroundColor: 'var(--bg)', borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)' }}
                  className="min-h-[42px] w-full rounded-lg border px-3 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none"
                />
              </div>

              <input
                type="text"
                required
                value={applyUrl}
                onChange={(e) => setApplyUrl(e.target.value)}
                placeholder="Application URL or Email (https://... or jobs@company.com) *"
                style={{ backgroundColor: 'var(--bg)', borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)' }}
                className="min-h-[42px] w-full rounded-lg border px-3 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none"
              />

              <textarea
                rows={3}
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Short role summary & key requirements *"
                style={{ backgroundColor: 'var(--bg)', borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)' }}
                className="w-full rounded-lg border p-3 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none"
              />

              <button
                type="submit"
                className="min-h-[46px] w-full rounded-lg bg-accent px-5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
              >
                Send Job Details for Review →
              </button>
            </form>
          </div>
        ) : null}

        {mode === 'done' ? (
          <div className="py-4 text-center">
            <span className="surface-tint mx-auto grid h-12 w-12 place-items-center rounded-full text-xl font-bold text-accent">
              ✓
            </span>
            <h2 id="career-modal-title" className="mt-3 font-heading text-2xl font-bold text-fg">
              You&apos;re all set
            </h2>
            <p className="mt-2 text-sm text-muted">
              {seekerEmail
                ? `We've registered ${seekerEmail} for ${site.name} job alerts only.`
                : `Thank you! Your job submission is ready for our editorial team to publish on the Jobs Board.`}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-lg bg-accent px-6 text-sm font-semibold text-white"
            >
              Continue Reading
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
