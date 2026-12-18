'use client';

import { fetchSanityLive, LIVE_JOBS_QUERY, readCache, subscribeToSanityChanges, writeCache } from '@/lib/liveSanity';

import { useEffect, useMemo, useRef, useState } from 'react';
import { formatDate } from '@/lib/format';

const CATEGORIES = ['All', 'Technology', 'Business', 'Fashion', 'Culture'];
const MODES = ['All', 'Remote', 'Hybrid', 'On-site'];

export default function JobsBoard({ jobs: initialJobs = [] }) {
  const [jobs, setJobs] = useState(initialJobs);

  useEffect(() => {
    const cached = readCache("meridian_cache_jobs");
    if (Array.isArray(cached) && cached.length > 0) setJobs(cached);

    const syncJobs = async () => {
      const fresh = await fetchSanityLive(LIVE_JOBS_QUERY);
      if (Array.isArray(fresh)) {
        setJobs(fresh);
        writeCache("meridian_cache_jobs", fresh);
      }
    };
    syncJobs();
    return subscribeToSanityChanges("*[_type == 'job']", syncJobs);
  }, []);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [workMode, setWorkMode] = useState('All');
  const [expandedId, setExpandedId] = useState(null);
  const [visibleJobsCount, setVisibleJobsCount] = useState(5);
  const jobSentinelRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((job) => {
      if (category !== 'All' && job.category !== category) return false;
      if (workMode !== 'All' && job.workMode !== workMode) return false;
      if (!q) return true;
      const hay = `${job.title} ${job.company} ${job.location} ${job.summary || ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [jobs, query, category, workMode]);

  useEffect(() => {
    setVisibleJobsCount(5);
  }, [query, category, workMode]);

  const hasMoreJobs = visibleJobsCount < filtered.length;
  const visibleJobs = filtered.slice(0, visibleJobsCount);

  useEffect(() => {
    if (!hasMoreJobs) return;
    const el = jobSentinelRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setTimeout(() => {
            setVisibleJobsCount((prev) => Math.min(filtered.length, prev + 5));
          }, 350);
        }
      },
      { rootMargin: "200px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [hasMoreJobs, filtered.length]);

  return (
    <div>
      <div className="surface-card rounded-2xl p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-[1.5fr_auto_auto]">
          <label className="sr-only" htmlFor="job-search">Search roles</label>
          <input
            id="job-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search job title, company, or city…"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)',
            }}
            className="min-h-[44px] w-full rounded-lg border px-3.5 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none"
          />

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-[40px] rounded-lg px-3 text-xs font-semibold transition ${
                  category === cat
                    ? 'bg-accent text-white'
                    : 'text-fg/80 hover:bg-muted/10 hover:text-accent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter by work arrangement"
            value={workMode}
            onChange={(e) => setWorkMode(e.target.value)}
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)',
            }}
            className="min-h-[40px] rounded-lg border px-3 text-xs font-semibold text-fg focus:border-accent focus:outline-none"
          >
            {MODES.map((m) => (
              <option key={m} value={m}>
                {m === 'All' ? 'All Locations' : m}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-6 text-xs font-bold uppercase tracking-wider text-muted">
        Showing {filtered.length} {filtered.length === 1 ? 'open role' : 'open roles'}
      </p>

      {filtered.length === 0 ? (
        <div className="surface-card mt-4 rounded-2xl p-8 text-center">
          <h2 className="font-heading text-lg font-bold text-fg">No matching roles found</h2>
          <p className="mt-1.5 text-sm text-muted">
            {jobs.length === 0
              ? 'Open Sanity Studio → Job Listing to publish your first open position.'
              : 'Try clearing your search or switching category filters.'}
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {visibleJobs.map((job) => {
            const isOpen = expandedId === job._id;
            const applyHref =
              job.applyUrl?.includes('@') && !job.applyUrl.startsWith('mailto:') && !job.applyUrl.startsWith('http')
                ? `mailto:${job.applyUrl}`
                : job.applyUrl;

            return (
              <article
                key={job._id}
                style={{
                  borderColor: job.featured
                    ? 'var(--accent)'
                    : 'color-mix(in srgb, var(--muted) 22%, transparent)',
                }}
                className="surface-card rounded-2xl border p-5 transition sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    {job.logoUrl ? (
                      <img
                        src={job.logoUrl}
                        alt={job.company}
                        className="h-12 w-12 shrink-0 rounded-xl object-cover"
                      />
                    ) : (
                      <div className="surface-tint grid h-12 w-12 shrink-0 place-items-center rounded-xl font-heading text-base font-bold text-accent">
                        {(job.company || 'J').slice(0, 2).toUpperCase()}
                      </div>
                    )}

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        {job.featured ? (
                          <span className="rounded bg-accent px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                            Featured
                          </span>
                        ) : null}
                        <span className="text-xs font-bold uppercase tracking-wider text-accent">
                          {job.category}
                        </span>
                        <span className="text-xs text-muted">· {job.company}</span>
                      </div>

                      <h2 className="mt-1 font-heading text-xl font-bold text-fg">
                        {job.title}
                      </h2>

                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-medium text-muted">
                        <span className="rounded-md bg-muted/10 px-2.5 py-1 text-fg">
                          {job.workMode} · {job.location}
                        </span>
                        <span className="rounded-md bg-muted/10 px-2.5 py-1 text-fg">
                          {job.jobType}
                        </span>
                        {job.salary ? (
                          <span className="surface-tint rounded-md px-2.5 py-1 font-semibold text-fg">
                            {job.salary}
                          </span>
                        ) : null}
                        {job.experienceLevel ? <span>· {job.experienceLevel}</span> : null}
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5 sm:flex-col sm:items-end">
                    <a
                      href={applyHref}
                      target={applyHref?.startsWith('http') ? '_blank' : undefined}
                      rel={applyHref?.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="inline-flex min-h-[42px] items-center rounded-lg bg-accent px-5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
                    >
                      Apply Now ↗
                    </a>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : job._id)}
                      className="inline-flex min-h-[36px] items-center px-2 text-xs font-semibold text-muted hover:text-fg"
                    >
                      {isOpen ? 'Hide details ↑' : 'Role details ↓'}
                    </button>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted">{job.summary}</p>

                {isOpen ? (
                  <div
                    style={{ borderColor: 'color-mix(in srgb, var(--muted) 22%, transparent)' }}
                    className="mt-4 border-t pt-4"
                  >
                    {job.responsibilities?.length ? (
                      <>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-fg">
                          Responsibilities &amp; Requirements
                        </h3>
                        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-muted">
                          {job.responsibilities.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </>
                    ) : null}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                      <span>Posted {formatDate(job.publishedAt)}</span>
                      {job.deadline ? <span>Apply before {formatDate(job.deadline)}</span> : null}
                    </div>
                  </div>
                ) : null}
              </article>
            );
          })}

          {hasMoreJobs ? (
            <div ref={jobSentinelRef} role="status" aria-label="Loading more jobs" className="space-y-4 pt-2">
              {[0, 1].map((n) => (
                <div key={n} aria-hidden="true" className="surface-card rounded-2xl p-5">
                  <div className="flex items-start gap-4">
                    <div className="sk h-12 w-12 shrink-0 rounded-xl" />
                    <div className="flex-1 space-y-2.5">
                      <div className="sk h-3.5 w-28" />
                      <div className="sk h-5 w-3/4" />
                      <div className="sk h-4 w-1/2" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
