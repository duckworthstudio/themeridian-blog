'use client';

import { useEffect, useMemo, useState } from 'react';
import { formatCommentCount, formatDate } from '@/lib/format';

const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

export default function CommentSection({ targetId, initialComments = [], heading = 'Discussion' }) {
  const [comments, setComments] = useState(initialComments);
  const [authorName, setAuthorName] = useState('');
  const [body, setBody] = useState('');
  const [replyTo, setReplyTo] = useState(null); // { _id, authorName }
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState('');

  // Fetch latest comments from Sanity CDN so new comments show without rebuilding
  useEffect(() => {
    if (!targetId || !/^[a-z0-9-]+$/.test(PROJECT_ID)) return;
    const query = encodeURIComponent(
      `*[_type == "comment" && target._ref == "${targetId}" && approved == true] | order(createdAt asc){ _id, parentId, authorName, body, createdAt }`
    );
    const url = `https://${PROJECT_ID}.apicdn.sanity.io/v2025-01-01/data/query/${DATASET}?query=${query}`;

    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data?.result)) setComments(data.result);
      })
      .catch(() => {});
  }, [targetId]);

  const { topLevel, repliesByParent } = useMemo(() => {
    const top = [];
    const map = {};
    for (const c of comments) {
      if (c.parentId) {
        if (!map[c.parentId]) map[c.parentId] = [];
        map[c.parentId].push(c);
      } else {
        top.push(c);
      }
    }
    return { topLevel: top, repliesByParent: map };
  }, [comments]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!authorName.trim() || !body.trim() || submitting) return;
    setSubmitting(true);
    setNotice('');

    const optimistic = {
      _id: `local-${Date.now()}`,
      parentId: replyTo?._id || null,
      authorName: authorName.trim(),
      body: body.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'comment',
          targetId,
          parentId: replyTo?._id || null,
          authorName: optimistic.authorName,
          body: optimistic.body,
        }),
      });
    } catch {}

    setComments((prev) => [...prev, optimistic]);
    setBody('');
    setReplyTo(null);
    setSubmitting(false);
    setNotice('Comment posted ✓');
  };

  return (
    <section
      id="comments"
      aria-labelledby="comments-heading"
      style={{ borderColor: 'color-mix(in srgb, var(--muted) 22%, transparent)' }}
      className="mt-12 border-t pt-8"
    >
      <div className="flex items-center justify-between">
        <h2 id="comments-heading" className="font-heading text-xl font-bold text-fg sm:text-2xl">
          {heading}
        </h2>
        <span className="text-xs font-bold uppercase tracking-wider text-muted">
          {formatCommentCount(comments.length)}
        </span>
      </div>

      {/* Comment & Reply Form */}
      <form
        onSubmit={handleSubmit}
        className="surface-card mt-5 rounded-2xl p-4 sm:p-5"
      >
        {replyTo ? (
          <div className="mb-3 flex items-center justify-between rounded-lg bg-accent/10 px-3 py-2 text-xs font-semibold text-accent">
            <span>Replying to {replyTo.authorName}</span>
            <button
              type="button"
              onClick={() => setReplyTo(null)}
              className="underline hover:opacity-80"
            >
              Cancel reply
            </button>
          </div>
        ) : null}

        <div className="grid gap-3">
          <input
            type="text"
            required
            maxLength={80}
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Your name *"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)',
            }}
            className="min-h-[42px] w-full rounded-lg border px-3.5 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none sm:max-w-xs"
          />

          <textarea
            rows={3}
            required
            maxLength={1500}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={replyTo ? `Write a reply to ${replyTo.authorName}…` : 'Share your thoughts on this…'}
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'color-mix(in srgb, var(--muted) 25%, transparent)',
            }}
            className="w-full rounded-lg border p-3.5 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none"
          />
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-xs font-semibold text-accent">{notice}</span>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[42px] items-center rounded-lg bg-accent px-5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:opacity-60"
          >
            {submitting ? 'Posting…' : replyTo ? 'Post Reply' : 'Post Comment'}
          </button>
        </div>
      </form>

      {/* Threaded Comment List */}
      <div className="mt-8 space-y-5">
        {topLevel.length === 0 ? (
          <p className="text-sm text-muted">No comments yet. Be the first to join the conversation.</p>
        ) : (
          topLevel.map((comment) => {
            const replies = repliesByParent[comment._id] || [];
            return (
              <div key={comment._id} className="space-y-3">
                {/* Parent Comment */}
                <div className="surface-card rounded-2xl p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="surface-tint grid h-8 w-8 place-items-center rounded-full font-heading text-xs font-bold text-accent">
                        {(comment.authorName || 'R').slice(0, 2).toUpperCase()}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-fg">{comment.authorName}</p>
                        {comment.createdAt ? (
                          <p className="text-[11px] text-muted">{formatDate(comment.createdAt)}</p>
                        ) : null}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setReplyTo({ _id: comment._id, authorName: comment.authorName });
                        document.getElementById('comments')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex min-h-[34px] items-center rounded-lg px-2.5 text-xs font-bold text-accent hover:bg-accent/10"
                    >
                      Reply ↩
                    </button>
                  </div>

                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-fg/90">
                    {comment.body}
                  </p>
                </div>

                {/* Indented Replies with Shifted Background Color */}
                {replies.length > 0 ? (
                  <div className="ml-6 space-y-2.5 border-l-2 border-accent pl-4 sm:ml-10 sm:pl-5">
                    {replies.map((reply) => (
                      <div
                        key={reply._id}
                        className="surface-tint rounded-2xl p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="grid h-7 w-7 place-items-center rounded-full bg-accent/15 font-heading text-[11px] font-bold text-accent">
                              {(reply.authorName || 'R').slice(0, 2).toUpperCase()}
                            </span>
                            <p className="text-xs font-bold text-fg">{reply.authorName}</p>
                            {reply.createdAt ? (
                              <span className="text-[11px] text-muted">· {formatDate(reply.createdAt)}</span>
                            ) : null}
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setReplyTo({ _id: comment._id, authorName: reply.authorName });
                              document.getElementById('comments')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="text-[11px] font-bold text-accent hover:underline"
                          >
                            Reply
                          </button>
                        </div>

                        <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-fg/90">
                          {reply.body}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
