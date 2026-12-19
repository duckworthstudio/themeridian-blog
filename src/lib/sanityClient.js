import { createClient } from '@sanity/client';
import { enhanceSamplePosts } from './sampleEnhance';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

// Real project IDs are lowercase letters, digits and dashes. Anything else
// (empty, or the "your_sanity_project_id" placeholder) means Sanity is not set up yet.
const sanityReady = /^[a-z0-9-]+$/.test(projectId);

export const client = sanityReady
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2025-01-01',
      useCdn: false,
      perspective: 'published',
    })
  : null;

/* ------------------------------------------------------------------ */
/* Sample content, used only while Sanity is not connected.            */
/* ------------------------------------------------------------------ */

let keyCounter = 0;
const key = () => `k${keyCounter++}`;
const span = (text, marks = []) => ({ _type: 'span', _key: key(), text, marks });
const block = (style, text) => ({ _type: 'block', _key: key(), style, markDefs: [], children: [span(text)] });
const p = (t) => block('normal', t);
const h2 = (t) => block('h2', t);
const quote = (t) => block('blockquote', t);
const li = (t) => ({ ...block('normal', t), listItem: 'bullet', level: 1 });
const photo = (seed) => `https://picsum.photos/seed/${seed}/1600/900`;

function buildBody(s) {
  const body = [p(s.intro), h2(s.heading)];
  s.points.forEach((t) => body.push(li(t)));
  if (s.quote) body.push(quote(s.quote));
  if (s.note) body.push({ _type: 'callout', _key: key(), tone: s.note[0], title: s.note[1], text: s.note[2] });
  body.push({
    _type: 'image',
    _key: key(),
    url: photo(`${s.slug}-inline`),
    width: 1600,
    height: 900,
    alt: s.alt,
    caption: s.caption,
  });
  if (s.code) body.push({ _type: 'codeBlock', _key: key(), language: s.code[0], code: s.code[1] });
  body.push(p(s.closing));
  return body;
}

// Newest first. Dates step back three days per post from 15 Dec 2026.
const RAW = [
  {
    slug: 'why-your-website-feels-slow',
    title: 'Why your website feels slow, and the five fixes that matter',
    category: 'Technology',
    minutes: 6,
    excerpt: 'Most slow sites are slow for the same handful of reasons. Here is how to find yours in ten minutes and fix the biggest one first.',
    alt: 'A blurred highway at dusk',
    caption: 'Page weight dropped by two thirds after fixing images alone.',
    intro: 'Speed complaints usually come down to a few repeat offenders. Before you rewrite anything, measure on a real phone over mobile data.',
    heading: 'The five fixes',
    points: [
      'Resize images to the size they are shown at.',
      'Remove scripts you no longer use.',
      'Use system fonts instead of downloading several families.',
      'Load comments and video only when they scroll into view.',
      'Pre-build pages as static HTML.',
    ],
    quote: 'The fastest request is the one you never make.',
    note: ['tip', 'Quick test', 'Run the page through PageSpeed Insights and note only the three largest problems.'],
    code: ['html', '<img src="photo.jpg" width="800" height="450" loading="lazy" alt="A mountain lake" />'],
    closing: 'Fix one thing, measure again, then move to the next. Small wins add up quickly.',
  },
  {
    slug: 'read-a-profit-and-loss-statement',
    title: 'A beginner-friendly way to read a profit and loss statement',
    category: 'Business',
    minutes: 5,
    excerpt: 'You do not need an accounting degree to understand where your money goes. Three numbers tell you most of the story.',
    alt: 'A desk with a calculator and notebook',
    caption: 'A simple monthly comparison beats a complicated dashboard.',
    intro: 'A profit and loss statement looks intimidating, but it answers one question: did we make more than we spent?',
    heading: 'Three numbers to find first',
    points: [
      'Revenue: everything customers paid you.',
      'Gross profit: revenue minus the direct cost of what you sold.',
      'Net profit: what is left after every expense, including tax.',
    ],
    note: ['warning', 'Watch out', 'Profit is not cash. A business can show a profit and still run out of money if customers pay late.'],
    closing: 'Compare this month with the last one. Trends reveal problems long before totals do.',
  },
  {
    slug: 'the-slow-morning',
    title: 'The slow morning: a routine that takes twenty minutes',
    category: 'Fashion',
    minutes: 4,
    excerpt: 'A calmer start to the day does not need an hour or a cold plunge. It needs a small, boring routine you can repeat.',
    alt: 'Sunlight over a kitchen table with a cup of tea',
    caption: 'The best routines are the ones that feel almost too easy.',
    intro: 'The routines that last are the ones that are almost too easy. Mine fits inside twenty minutes.',
    heading: 'The routine',
    points: [
      'Drink a glass of water and look out a window for two minutes.',
      'Stretch gently for five minutes.',
      'Write the one thing that matters today on a card.',
      'Keep the phone in another room until you have eaten.',
    ],
    quote: 'Make it so small that skipping it feels silly.',
    note: ['info', 'Note', 'If you miss a day, do the short version. Never skip two days in a row.'],
    closing: 'After two weeks the routine runs on its own, and you can add one thing. Only one.',
  },
  {
    slug: 'three-days-in-nairobi',
    title: 'Three days in Nairobi without a car',
    category: 'Culture',
    minutes: 7,
    excerpt: 'Matatus, walkable neighbourhoods and one very good park. A relaxed plan for seeing the city without fighting traffic.',
    alt: 'A city skyline at golden hour',
    caption: 'Mornings are the easiest time to explore on foot.',
    intro: 'Nairobi rewards patience. Plan fewer stops per day than you think, and keep the afternoons loose.',
    heading: 'A simple three-day shape',
    points: [
      'Day one: walk the city centre early, when the streets are calm.',
      'Day two: spend the morning in green spaces, then a slow lunch.',
      'Day three: browse a craft market and eat where the queues are longest.',
    ],
    note: ['tip', 'Getting around', 'Ride-hailing apps are handy in the evening. For short daytime hops, walking is often just as fast.'],
    closing: 'Leave room for the unplanned. The best moments are rarely on the itinerary.',
  },
  {
    slug: 'what-a-good-bookshop-teaches-us',
    title: 'What a good bookshop teaches us about recommendations',
    category: 'Culture',
    minutes: 5,
    excerpt: 'A great bookseller never says you will love this. They ask a question, listen, then hand you something unexpected.',
    alt: 'Shelves of books in warm light',
    caption: 'A shelf chosen by a person feels different from a feed chosen by a formula.',
    intro: 'Algorithms recommend what is similar. Booksellers recommend what is next.',
    heading: 'The question beats the answer',
    points: [
      'Ask what the last unputdownable book was.',
      'Listen for the feeling, not the genre.',
      'Offer one surprise alongside the safe pick.',
    ],
    quote: 'A recommendation is a small act of attention.',
    closing: 'That attention is what we miss online, where suggestions arrive without a conversation.',
  },
  {
    slug: 'in-defence-of-the-short-meeting',
    title: 'In defence of the short meeting',
    category: 'Business',
    minutes: 3,
    excerpt: 'Most meetings expand to fill the time they are given. Here is the case for fifteen minutes, a written agenda and no chairs.',
    alt: 'A small team standing around a whiteboard',
    caption: 'Standing meetings rarely overrun.',
    intro: 'If a meeting needs an hour, it probably needs a document first.',
    heading: 'Why shorter works',
    points: [
      'People prepare when time is tight.',
      'Decisions get made instead of postponed.',
      'Everyone gets part of the day back.',
    ],
    note: ['info', 'Try it', 'Next week, cut one recurring meeting from 60 minutes to 25 and send the agenda the day before.'],
    closing: 'You will not miss the extra time. You will miss the silence at minute forty.',
  },
  {
    slug: 'a-gentle-guide-to-password-managers',
    title: 'A gentle guide to password managers',
    category: 'Technology',
    minutes: 5,
    excerpt: 'Reusing passwords is the most common way accounts get taken over. A password manager fixes it in an afternoon.',
    alt: 'A laptop showing a login screen',
    caption: 'One strong master password replaces dozens of weak ones.',
    intro: 'You do not need to be technical to be safe online. You need one habit: never reuse a password.',
    heading: 'Getting started',
    points: [
      'Pick a reputable manager and install it on your phone and laptop.',
      'Create one long master password made of random words.',
      'Change the passwords for your email and bank first.',
      'Turn on two-step verification wherever it is offered.',
    ],
    note: ['warning', 'Important', 'Never share your master password, and store a recovery code somewhere offline.'],
    closing: 'Within a week the manager fills everything in for you, and logging in gets easier, not harder.',
  },
  {
    slug: 'pricing-a-small-service',
    title: 'How to price a small service without guessing',
    category: 'Business',
    minutes: 6,
    excerpt: 'Underpricing feels safe and quietly drains a business. A simple three-step method gets you to a fair number.',
    alt: 'A notebook with prices written in pencil',
    caption: 'Write the maths down. It makes the number easier to defend.',
    intro: 'Most small businesses set prices by looking at competitors. Start from your own costs instead.',
    heading: 'Three steps',
    points: [
      'Work out the hours a job really takes, including admin.',
      'Decide the hourly income you need after tax and costs.',
      'Add a margin for slow weeks, then compare with the market.',
    ],
    quote: 'A price is a message about the value you deliver.',
    closing: 'Review your prices every six months. Costs move, and your skills do too.',
  },
  {
    slug: 'cooking-once-eating-thrice',
    title: 'Cook once, eat three times: a weekday system',
    category: 'Fashion',
    minutes: 5,
    excerpt: 'Batch cooking gets a bad name for being boring. Build meals from components and it stops feeling repetitive.',
    alt: 'Glass containers of prepared food on a kitchen counter',
    caption: 'Prepare components, not whole meals.',
    intro: 'The trick is to cook parts, not plates. Parts can be combined differently each night.',
    heading: 'A Sunday starter set',
    points: [
      'One big pot of beans or lentils.',
      'A tray of roasted vegetables.',
      'A grain such as rice or millet.',
      'One sauce that makes everything taste different.',
    ],
    note: ['tip', 'Keep it fresh', 'Store sauce separately and add it when serving so meals do not turn soggy.'],
    closing: 'Forty minutes on Sunday buys back a calm hour every weekday evening.',
  },
  {
    slug: 'a-weekend-on-the-coast',
    title: 'A slow weekend on the Kenyan coast',
    category: 'Culture',
    minutes: 6,
    excerpt: 'Warm water, good seafood and nowhere to be. How to plan a coastal weekend that actually feels like a break.',
    alt: 'A quiet beach with palm trees',
    caption: 'Early mornings on the beach are worth the alarm.',
    intro: 'A weekend away works best when the plan is almost empty.',
    heading: 'What to book, and what to leave open',
    points: [
      'Book the stay and one meal you are looking forward to.',
      'Leave the rest unplanned.',
      'Walk the beach at low tide.',
    ],
    note: ['info', 'Sun sense', 'Bring a hat and reapply sunscreen after swimming, even when it feels cloudy.'],
    closing: 'You will come home rested, which is the whole point of going.',
  },
  {
    slug: 'why-we-still-need-local-music',
    title: 'Why we still need local music',
    category: 'Culture',
    minutes: 4,
    excerpt: 'Streaming gives us everything, everywhere. Local scenes give us something rarer: a place to belong.',
    alt: 'A band playing in a small venue',
    caption: 'Small venues are where new sounds find their audience.',
    intro: 'Global catalogues are wonderful, but a song hits differently when you know the people who made it.',
    heading: 'Small ways to support a scene',
    points: [
      'Go to one live show a month.',
      'Buy music or merchandise directly from artists.',
      'Share local artists with friends, not just global stars.',
    ],
    quote: 'Culture lives where people gather.',
    closing: 'A scene is only as strong as the audience that turns up.',
  },
  {
    slug: 'stop-saying-you-are-busy',
    title: 'Stop saying you are busy',
    category: 'Business',
    minutes: 3,
    excerpt: 'Busy has become a badge of honour. It hides what we are choosing, and what we are choosing not to do.',
    alt: 'A crowded calendar on a desk',
    caption: 'A full calendar is not the same as a meaningful week.',
    intro: 'When someone asks how you are and you say busy, you have told them nothing.',
    heading: 'Say what is true instead',
    points: [
      'Name the thing that is taking your time.',
      'Say what you are choosing to protect.',
      'Offer a date when you will be free.',
    ],
    note: ['tip', 'Try this', 'Replace "I am so busy" with "I am focused on one project until Friday" for a week.'],
    closing: 'Clarity is kinder than busyness, to you and to the people waiting on you.',
  },
  {
    slug: 'backups-you-will-actually-keep',
    title: 'Backups you will actually keep up',
    category: 'Technology',
    minutes: 5,
    excerpt: 'Everyone plans to back up their photos and documents. A simple rule makes it automatic.',
    alt: 'An external hard drive next to a laptop',
    caption: 'Automatic backups beat good intentions every time.',
    intro: 'The best backup system is the one that runs without you.',
    heading: 'The 3-2-1 rule',
    points: [
      'Keep three copies of anything important.',
      'Store them on two different kinds of storage.',
      'Keep one copy somewhere else, such as cloud storage.',
    ],
    code: ['bash', '# Copy a folder to an external drive, skipping unchanged files\nrsync -av --progress ~/Documents /media/backup/'],
    closing: 'Test a restore once a year. A backup you have never restored is only a hope.',
  },
  {
    slug: 'the-first-ten-customers',
    title: 'Finding your first ten customers',
    category: 'Business',
    minutes: 6,
    excerpt: 'You do not need a marketing budget to start. You need ten conversations with the right people.',
    alt: 'Two people talking over coffee',
    caption: 'Early customers come from conversations, not campaigns.',
    intro: 'The first ten customers almost never come from ads. They come from people who already know you.',
    heading: 'Where to look',
    points: [
      'Past colleagues and clients who trust your work.',
      'Communities where your customers already gather.',
      'Friends of friends, introduced by someone who vouches for you.',
    ],
    quote: 'Do things that do not scale, then scale what works.',
    note: ['info', 'Ask for feedback', 'After every early sale, ask what almost stopped them from buying.'],
    closing: 'Ten happy customers give you stories, proof and a clear idea of who to find next.',
  },
  {
    slug: 'walking-meetings-and-clear-heads',
    title: 'Walking meetings and clearer heads',
    category: 'Fashion',
    minutes: 3,
    excerpt: 'Some conversations go better when you are side by side and moving. Here is how to try one.',
    alt: 'Two colleagues walking along a tree-lined path',
    caption: 'Side-by-side conversations feel less confrontational.',
    intro: 'Moving changes how we talk. Disagreements soften and ideas flow more easily.',
    heading: 'How to run one',
    points: [
      'Keep it to two or three people.',
      'Choose a familiar route so nobody has to navigate.',
      'Agree on one question to answer before you set off.',
    ],
    closing: 'Take notes afterwards, not during. Your hands and your attention will thank you.',
  },
  {
    slug: 'markets-museums-and-the-city',
    title: 'Markets, museums and the story of a city',
    category: 'Culture',
    minutes: 5,
    excerpt: 'Museums tell you what a city says about itself. Markets show you how it actually lives. See both.',
    alt: 'Colourful stalls in a busy market',
    caption: 'A market is a museum of the present.',
    intro: 'To understand a place, pair a museum visit with a morning in a market.',
    heading: 'A good pairing',
    points: [
      'Start in the museum to learn the official story.',
      'Walk to the nearest market for the everyday one.',
      'Eat something you cannot name.',
    ],
    note: ['tip', 'Respect', 'Ask before taking photos of people or their stalls.'],
    closing: 'The gap between the two stories is where a city becomes interesting.',
  },
  {
    slug: 'on-reading-slowly',
    title: 'On reading slowly',
    category: 'Culture',
    minutes: 4,
    excerpt: 'We skim more than ever. Choosing to read slowly is a small act of resistance, and a real pleasure.',
    alt: 'An open book beside a cup of coffee',
    caption: 'Slow reading is a skill you can rebuild.',
    intro: 'Skimming is useful for information. It is terrible for understanding.',
    heading: 'Ways to slow down',
    points: [
      'Read one chapter without your phone nearby.',
      'Underline a sentence that surprised you.',
      'Tell someone what you read the same day.',
    ],
    quote: 'Attention is the rarest form of generosity.',
    closing: 'Start with ten minutes. The rest follows once you remember how good it feels.',
  },
  {
    slug: 'the-case-for-boring-technology',
    title: 'The case for boring technology',
    category: 'Business',
    minutes: 4,
    excerpt: 'New tools are exciting. Proven ones are productive. Why the dull choice is often the smart one.',
    alt: 'A tidy workbench with simple tools',
    caption: 'Reliable tools let you focus on the work.',
    intro: 'Every new tool has a hidden cost: the time you spend learning it instead of using it.',
    heading: 'When to pick the boring option',
    points: [
      'When the project must be maintained for years.',
      'When your team already knows the tool well.',
      'When failure would be expensive.',
    ],
    note: ['warning', 'Not a rule', 'Boring does not mean stuck. Adopt new tools deliberately, one at a time, where they clearly pay off.'],
    closing: 'Choose excitement for your hobbies and reliability for your foundations.',
  },
];
const DAY = 24 * 60 * 60 * 1000;
const START = Date.UTC(2026, 11, 15, 9, 0, 0);

const BASE_SAMPLES = RAW.map((s, i) => {
  const iso = new Date(START - i * 3 * DAY).toISOString();
  return {
    _id: `sample-${i + 1}`,
    _updatedAt: iso,
    title: s.title,
    slug: s.slug,
    publishedAt: iso,
    excerpt: s.excerpt,
    category: s.category,
    estimatedReadTime: s.minutes,
    videoUrl: null,
    coverImage: { alt: s.alt, url: photo(s.slug), width: 1600, height: 900 },
    body: buildBody(s),
  };
});

// Adds kicker, author, key points, tags, closing image, pull quote and video for the preview.
const SAMPLE_POSTS = enhanceSamplePosts(BASE_SAMPLES);

/* ------------------------------------------------------------------ */
/* Queries                                                             */
/* ------------------------------------------------------------------ */

const IMAGE = (name) => `${name}{
  alt,
  caption,
  credit,
  "url": asset->url,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height
}`;

const CARD_FIELDS = `
  _id,
  _updatedAt,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  category,
  featured,
  kicker,
  author,
  estimatedReadTime,
  videoUrl,
  "likes": coalesce(likes, 0),
  "loves": coalesce(loves, 0),
  "shares": coalesce(shares, 0),
  "commentCount": count(*[_type == "comment" && references(^._id) && approved == true]),
  ${IMAGE('coverImage')}
`;

/** All published posts, newest first. */
export async function getAllPosts() {
  if (!client) return SAMPLE_POSTS;
  const posts = await client.fetch(
    `*[_type == "post" && defined(slug.current) && publishedAt <= now()]
      | order(publishedAt desc){ ${CARD_FIELDS} }`
  );
  return posts || [];
}

/** One post (with its Portable Text body and extras) by slug, or null. */
export async function getPostBySlug(slug) {
  if (!client) return SAMPLE_POSTS.find((post) => post.slug === slug) || null;
  const post = await client.fetch(
    `*[_type == "post" && slug.current == $slug && publishedAt <= now()][0]{
      ${CARD_FIELDS},
      videoCaption,
      keyPoints,
      faqs[]{ question, answer },
      tags[]{ label, kind },
      ${IMAGE('closingImage')},
      body[]{
        ...,
        _type == "image" => {
          "url": asset->url,
          "width": asset->metadata.dimensions.width,
          "height": asset->metadata.dimensions.height
        }
      }
    }`,
    { slug }
  );
  return post || null;
}

/** Every slug, for generateStaticParams(). */
export async function getAllSlugs() {
  if (!client) return SAMPLE_POSTS.map((post) => post.slug);
  const slugs = await client.fetch(
    `*[_type == "post" && defined(slug.current) && publishedAt <= now()].slug.current`
  );
  return slugs || [];
}
/** Posts in a given category (case-insensitive), newest first. */
export async function getPostsByCategory(categorySlug) {
  const target = (categorySlug || "").toLowerCase();
  if (!client) {
    return SAMPLE_POSTS.filter((p) => (p.category || "").toLowerCase() === target);
  }
  const posts = await client.fetch(
    `*[_type == "post" && defined(slug.current) && lower(category) == $target && publishedAt <= now()]
      | order(publishedAt desc){ ${CARD_FIELDS} }`,
    { target }
  );
  return posts || [];
}

/** All published standalone videos AND posts with a videoUrl, featured first then newest. */
export async function getVideoPosts() {
  if (!client) return SAMPLE_POSTS.filter((p) => Boolean(p.videoUrl));
  const items = await client.fetch(
    `*[
      (_type == "video" && defined(slug.current) && (defined(videoUrl) || defined(videoFile.asset)) && publishedAt <= now()) ||
      (_type == "post" && defined(slug.current) && defined(videoUrl) && videoUrl != "" && publishedAt <= now())
    ] | order(coalesce(featured, false) desc, publishedAt desc){
      _id,
      _type,
      featured,
      title,
      "slug": slug.current,
      publishedAt,
      "excerpt": coalesce(description, excerpt),
      category,
      author,
      duration,
      sourceName,
      estimatedReadTime,
      "likes": coalesce(likes, 0),
      "loves": coalesce(loves, 0),
      "shares": coalesce(shares, 0),
      "commentCount": count(*[_type == "comment" && references(^._id) && approved == true]),
      "videoUrl": coalesce(videoUrl, videoFile.asset->url),
      videoCaption,
      "coverImage": coalesce(
        thumbnail{ alt, "url": asset->url },
        coverImage{ alt, "url": asset->url }
      )
    }`
  );
  return items || [];
}

/** Single video by slug (from standalone video doc or post with video). */
export async function getVideoBySlug(slug) {
  if (!client) return SAMPLE_POSTS.find((p) => p.slug === slug && p.videoUrl) || null;
  const item = await client.fetch(
    `*[
      slug.current == $slug && publishedAt <= now() && (
        (_type == "video" && (defined(videoUrl) || defined(videoFile.asset))) ||
        (_type == "post" && defined(videoUrl) && videoUrl != "")
      )
    ][0]{
      _id,
      _type,
      featured,
      title,
      "slug": slug.current,
      publishedAt,
      "excerpt": coalesce(description, excerpt),
      category,
      author,
      duration,
      sourceName,
      estimatedReadTime,
      "likes": coalesce(likes, 0),
      "loves": coalesce(loves, 0),
      "shares": coalesce(shares, 0),
      "commentCount": count(*[_type == "comment" && references(^._id) && approved == true]),
      "videoUrl": coalesce(videoUrl, videoFile.asset->url),
      videoCaption,
      "coverImage": coalesce(
        thumbnail{ alt, "url": asset->url },
        coverImage{ alt, "url": asset->url }
      )
    }`,
    { slug }
  );
  return item || null;
}

/** Fetch all approved comments & replies for a given post or video _id, oldest first. */
export async function getCommentsForTarget(targetId) {
  if (!client || !targetId) return [];
  const list = await client.fetch(
    `*[_type == "comment" && target._ref == $targetId && approved == true]
      | order(createdAt asc){
        _id,
        parentId,
        authorName,
        body,
        createdAt
      }`,
    { targetId }
  );
  return list || [];
}

/** All active published job listings, featured first then newest. */
export async function getAllJobs() {
  if (!client) return [];
  const jobs = await client.fetch(
    `*[_type == "job" && publishedAt <= now()]
      | order(coalesce(featured, false) desc, publishedAt desc){
        _id,
        featured,
        title,
        "slug": slug.current,
        company,
        "logoUrl": companyLogo.asset->url,
        category,
        jobType,
        workMode,
        location,
        salary,
        experienceLevel,
        summary,
        responsibilities,
        applyUrl,
        deadline,
        publishedAt
      }`
  );
  return jobs || [];
}
