import React, { useEffect, useState } from 'react';
import { useClient } from 'sanity';

const QUERY = `{
  "totalVisits": count(*[_type == "visitorLog"]),
  "recentVisits": *[_type == "visitorLog"] | order(visitedAt desc)[0...15]{
    _id, path, country, city, device, browser, referrer, visitedAt
  },
  "totalErrors": count(*[_type == "errorLog"]),
  "recentErrors": *[_type == "errorLog"] | order(occurredAt desc)[0...10]{
    _id, errorType, message, path, device, country, occurredAt
  },
  "subscribers": count(*[_type == "subscriber"]),
  "jobSeekers": count(*[_type == "jobSeeker"]),
  "hiringInbox": count(*[_type == "jobSubmission" && status == "new"]),
  "totalComments": count(*[_type == "comment"]),
  "engagement": *[_type in ["post", "video"]]{
    "likes": coalesce(likes, 0),
    "loves": coalesce(loves, 0),
    "dislikes": coalesce(dislikes, 0),
    "shares": coalesce(shares, 0)
  }
}`;

const cardStyle = {
  border: '1px solid rgba(128,128,128,0.22)',
  borderRadius: '12px',
  padding: '16px',
  background: 'rgba(128,128,128,0.04)',
};

const btnStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  padding: '10px 16px',
  borderRadius: '8px',
  background: '#C65D43',
  color: '#FFFFFF',
  fontWeight: 600,
  fontSize: '13px',
  textDecoration: 'none',
};

const outlineBtnStyle = {
  ...btnStyle,
  background: 'transparent',
  color: 'inherit',
  border: '1px solid rgba(128,128,128,0.35)',
};

export default function AnalyticsTool() {
  const client = useClient({ apiVersion: '2025-01-01' });
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadStats = () => {
    setLoading(true);
    client
      .fetch(QUERY)
      .then((res) => setData(res))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadStats();
  }, [client]);

  const totals = (data?.engagement || []).reduce(
    (acc, item) => ({
      likes: acc.likes + (item.likes || 0),
      loves: acc.loves + (item.loves || 0),
      dislikes: acc.dislikes + (item.dislikes || 0),
      shares: acc.shares + (item.shares || 0),
    }),
    { likes: 0, loves: 0, dislikes: 0, shares: 0 }
  );

  const countries = {};
  const devices = {};
  for (const v of data?.recentVisits || []) {
    const c = v.country || 'Unknown';
    const d = v.device || 'Unknown';
    countries[c] = (countries[c] || 0) + 1;
    devices[d] = (devices[d] || 0) + 1;
  }
  return (
    <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '28px 20px', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
        <div>
          <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#C65D43', margin: 0 }}>
            theMeridian Intelligence
          </p>
          <h1 style={{ fontSize: '26px', fontWeight: 800, margin: '4px 0 0' }}>
            Analytics, Audience &amp; Site Health
          </h1>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <button type="button" onClick={loadStats} style={{ ...outlineBtnStyle, cursor: 'pointer' }}>
            {loading ? 'Refreshing…' : '↻ Refresh Live Data'}
          </button>
          <a href="https://google.com" target="_blank" rel="noopener noreferrer" style={btnStyle}>
            Google Analytics 4 ↗
          </a>
          <a href="https://microsoft.com" target="_blank" rel="noopener noreferrer" style={outlineBtnStyle}>
            Microsoft Clarity Heatmaps ↗
          </a>
          <a href="https://cloudflare.com" target="_blank" rel="noopener noreferrer" style={outlineBtnStyle}>
            Cloudflare Traffic ↗
          </a>
          <a href="https://beta.publishers.adsterra.com/websites" target="_blank" rel="noopener noreferrer" style={outlineBtnStyle}>
            Adsterra Ads &amp; Websites ↗
          </a>
          <a href="https://monetag.com" target="_blank" rel="noopener noreferrer" style={outlineBtnStyle}>
            Monetag Ads ↗
          </a>
          <a href="https://google.com" target="_blank" rel="noopener noreferrer" style={outlineBtnStyle}>
            Google AdSense ↗
          </a>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '14px', marginTop: '24px' }}>
        <div style={cardStyle}>
          <div style={{ fontSize: '12px', opacity: 0.7 }}>Logged Page Visits</div>
          <div style={{ fontSize: '28px', fontWeight: 800, marginTop: '4px' }}>{data?.totalVisits ?? '—'}</div>
        </div>
        <div style={cardStyle}>
          <div style={{ fontSize: '12px', opacity: 0.7 }}>Likes / Loves / Shares</div>
          <div style={{ fontSize: '20px', fontWeight: 800, marginTop: '6px' }}>
            👍 {totals.likes} · ❤️ {totals.loves} · ↗ {totals.shares}
          </div>
          <div style={{ fontSize: '11px', opacity: 0.65, marginTop: '4px' }}>👎 Dislikes: {totals.dislikes}</div>
        </div>
        <div style={cardStyle}>
          <div style={{ fontSize: '12px', opacity: 0.7 }}>Reader Comments</div>
          <div style={{ fontSize: '28px', fontWeight: 800, marginTop: '4px' }}>{data?.totalComments ?? '—'}</div>
        </div>
        <div style={cardStyle}>
          <div style={{ fontSize: '12px', opacity: 0.7 }}>Newsletter &amp; Job Alerts</div>
          <div style={{ fontSize: '20px', fontWeight: 800, marginTop: '6px' }}>
            {data?.subscribers ?? 0} Sub · {data?.jobSeekers ?? 0} Jobs
          </div>
          <div style={{ fontSize: '11px', opacity: 0.65, marginTop: '4px' }}>New Hiring Inbox: {data?.hiringInbox ?? 0}</div>
        </div>
        <div style={cardStyle}>
          <div style={{ fontSize: '12px', opacity: 0.7 }}>Site Errors Logged</div>
          <div style={{ fontSize: '28px', fontWeight: 800, marginTop: '4px', color: (data?.totalErrors || 0) > 0 ? '#C65D43' : 'inherit' }}>
            {data?.totalErrors ?? '—'}
          </div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginTop: '20px' }}>
        <div style={cardStyle}>
          <h2 style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 12px' }}>
            Recent Visitor Countries
          </h2>
          {Object.keys(countries).length === 0 ? (
            <p style={{ fontSize: '13px', opacity: 0.7 }}>No visits recorded yet. Deploy to Cloudflare Pages to log live traffic.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '8px', fontSize: '13px' }}>
              {Object.entries(countries).map(([country, count]) => (
                <li key={country} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>{country}</span>
                  <strong>{count}</strong>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div style={cardStyle}>
          <h2 style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 12px' }}>
            Device Breakdown
          </h2>
          {Object.keys(devices).length === 0 ? (
            <p style={{ fontSize: '13px', opacity: 0.7 }}>Device stats will appear automatically as readers visit.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '8px', fontSize: '13px' }}>
              {Object.entries(devices).map(([dev, count]) => (
                <li key={dev} style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>{dev}</span>
                  <strong>{count}</strong>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px', marginTop: '20px' }}>
        <div style={cardStyle}>
          <h2 style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 12px' }}>
            Latest Visitor Activity
          </h2>
          {(data?.recentVisits || []).length === 0 ? (
            <p style={{ fontSize: '13px', opacity: 0.7 }}>Waiting for first visitor log…</p>
          ) : (
            <div style={{ display: 'grid', gap: '10px', fontSize: '13px' }}>
              {data.recentVisits.map((v) => (
                <div key={v._id} style={{ borderBottom: '1px solid rgba(128,128,128,0.15)', paddingBottom: '8px' }}>
                  <div style={{ fontWeight: 700 }}>{v.path}</div>
                  <div style={{ fontSize: '12px', opacity: 0.75 }}>
                    {[v.city, v.country].filter(Boolean).join(', ') || 'Unknown'} · {v.device} ({v.browser}) · {v.visitedAt ? new Date(v.visitedAt).toLocaleString() : ''}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={cardStyle}>
          <h2 style={{ fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 12px' }}>
            Recent Site Issues &amp; Errors
          </h2>
          {(data?.recentErrors || []).length === 0 ? (
            <p style={{ fontSize: '13px', opacity: 0.7 }}>No errors reported—your site is running smoothly.</p>
          ) : (
            <div style={{ display: 'grid', gap: '10px', fontSize: '13px' }}>
              {data.recentErrors.map((err) => (
                <div key={err._id} style={{ borderBottom: '1px solid rgba(128,128,128,0.15)', paddingBottom: '8px' }}>
                  <div style={{ fontWeight: 700, color: '#C65D43' }}>[{err.errorType}] {err.path}</div>
                  <div style={{ fontSize: '12px', marginTop: '2px' }}>{err.message}</div>
                  <div style={{ fontSize: '11px', opacity: 0.7, marginTop: '2px' }}>
                    {err.device} · {err.country} · {err.occurredAt ? new Date(err.occurredAt).toLocaleString() : ''}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
