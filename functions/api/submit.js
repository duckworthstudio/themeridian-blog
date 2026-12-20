const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json',
};

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const projectId = env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'l8o3bm91';
  const dataset = env.NEXT_PUBLIC_SANITY_DATASET || 'production';
  const token = env.SANITY_WRITE_TOKEN;

  if (!token) {
    return new Response(
      JSON.stringify({ ok: false, error: 'SANITY_WRITE_TOKEN is not configured on Cloudflare Pages.' }),
      { status: 500, headers: CORS_HEADERS }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid JSON body' }), {
      status: 400,
      headers: CORS_HEADERS,
    });
  }

  const rawAction = String(body.action || body.type || '');
  const action = rawAction === 'visitor' ? 'visit' : rawAction === 'reaction' ? 'react' : rawAction;
  const now = new Date().toISOString();
  const mutations = [];

  if (action === 'comment') {
    const name = String(body.name || 'Reader').trim().slice(0, 80);
    const email = String(body.email || '').trim().slice(0, 120);
    const message = String(body.message || '').trim().slice(0, 2000);
    const targetId = String(body.targetId || '').trim();
    const parentId = body.parentId ? String(body.parentId).trim() : undefined;

    if (!message || !targetId) {
      return new Response(JSON.stringify({ ok: false, error: 'Missing message or targetId' }), {
        status: 400,
        headers: CORS_HEADERS,
      });
    }

    mutations.push({
      create: {
        _type: 'comment',
        name,
        email,
        message,
        parentId,
        approved: true,
        target: { _type: 'reference', _ref: targetId },
        createdAt: now,
      },
    });
  } else if (action === 'react') {
    const targetId = String(body.targetId || '').trim();
    const fieldMap = {
      like: 'likes',
      dislike: 'dislikes',
      love: 'loves',
      share: 'shares',
    };
    const field = fieldMap[body.reaction];
    if (!targetId || !field) {
      return new Response(JSON.stringify({ ok: false, error: 'Invalid reaction' }), {
        status: 400,
        headers: CORS_HEADERS,
      });
    }

    mutations.push({
      patch: {
        id: targetId,
        setIfMissing: { likes: 0, dislikes: 0, loves: 0, shares: 0 },
        inc: { [field]: 1 },
      },
    });
    mutations.push({
      create: {
        _type: 'activityLog',
        action: body.reaction,
        target: { _type: 'reference', _ref: targetId },
        createdAt: now,
      },
    });
  } else if (action === 'subscribe') {
    const email = String(body.email || '').trim().toLowerCase().slice(0, 160);
    const source = String(body.source || 'newsletter').slice(0, 60);
    if (!email || !email.includes('@')) {
      return new Response(JSON.stringify({ ok: false, error: 'Valid email required' }), {
        status: 400,
        headers: CORS_HEADERS,
      });
    }
    mutations.push({
      create: {
        _type: 'subscriber',
        email,
        source,
        subscribedAt: now,
      },
    });
  } else if (action === 'job_seeker') {
    const email = String(body.email || '').trim().toLowerCase().slice(0, 160);
    const category = String(body.category || 'All').slice(0, 60);
    if (!email || !email.includes('@')) {
      return new Response(JSON.stringify({ ok: false, error: 'Valid email required' }), {
        status: 400,
        headers: CORS_HEADERS,
      });
    }
    mutations.push({
      create: {
        _type: 'jobSeeker',
        email,
        category,
        createdAt: now,
      },
    });
  } else if (action === 'job_submission') {
    mutations.push({
      create: {
        _type: 'jobSubmission',
        title: String(body.title || '').slice(0, 140),
        company: String(body.company || '').slice(0, 140),
        category: String(body.category || 'Technology').slice(0, 60),
        workMode: String(body.workMode || 'Remote').slice(0, 40),
        location: String(body.location || 'Remote').slice(0, 120),
        applyUrl: String(body.applyUrl || '').slice(0, 300),
        contactEmail: String(body.contactEmail || '').slice(0, 160),
        status: 'New',
        submittedAt: now,
      },
    });
  } else if (action === 'visit') {
    const cf = request.cf || {};
    mutations.push({
      create: {
        _type: 'visitorLog',
        path: String(body.path || '/').slice(0, 200),
        country: String(cf.country || 'Unknown'),
        city: String(cf.city || ''),
        device: String(body.device || 'Desktop'),
        browser: String(body.browser || ''),
        referrer: String(body.referrer || '').slice(0, 300),
        visitedAt: now,
      },
    });
  } else if (action === 'error') {
    mutations.push({
      create: {
        _type: 'errorLog',
        message: String(body.message || 'Unknown error').slice(0, 500),
        path: String(body.path || '/').slice(0, 200),
        stack: String(body.stack || '').slice(0, 1500),
        occurredAt: now,
      },
    });
  } else {
    return new Response(JSON.stringify({ ok: false, error: 'Unknown action' }), {
      status: 400,
      headers: CORS_HEADERS,
    });
  }

  const sanityRes = await fetch(
    `https://${projectId}.api.sanity.io/v2025-01-01/data/mutate/${dataset}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ mutations }),
    }
  );

  const result = await sanityRes.json();
  if (!sanityRes.ok) {
    return new Response(JSON.stringify({ ok: false, error: result }), {
      status: 502,
      headers: CORS_HEADERS,
    });
  }

  return new Response(JSON.stringify({ ok: true, result }), {
    status: 200,
    headers: CORS_HEADERS,
  });
}
