// Preview content shown only while Sanity is not connected.

let n = 0;
const key = () => `k${n++}`;
const span = (text, marks = []) => ({ _type: 'span', _key: key(), text, marks });
const block = (style, text) => ({
  _type: 'block',
  _key: key(),
  style,
  markDefs: [],
  children: [span(text)],
});
const p = (t) => block('normal', t);
const h2 = (t) => block('h2', t);
const h3 = (t) => block('h3', t);
const quote = (t) => block('blockquote', t);
const li = (t) => ({ ...block('normal', t), listItem: 'bullet', level: 1 });
const linkP = (before, label, href, after) => {
  const k = key();
  return {
    _type: 'block',
    _key: key(),
    style: 'normal',
    markDefs: [{ _type: 'link', _key: k, href }],
    children: [span(before), span(label, [k]), span(after)],
  };
};
const code = (language, text) => ({ _type: 'codeBlock', _key: key(), language, code: text });
const callout = (tone, title, text) => ({ _type: 'callout', _key: key(), tone, title, text });
const photo = (seed) => `https://picsum.photos/seed/${seed}/1600/900`;
const image = (seed, alt, caption) => ({
  _type: 'image',
  _key: key(),
  url: photo(seed),
  width: 1600,
  height: 900,
  alt,
  caption,
});
const cover = (seed, alt) => ({ alt, url: photo(seed), width: 1600, height: 900 });

export const SAMPLE_POSTS = [
  {
    _id: 'sample-1',
    _updatedAt: '2026-12-14T09:00:00Z',
    title: 'Why your website feels slow, and the five fixes that matter',
    slug: 'why-your-website-feels-slow',
    publishedAt: '2026-12-14T09:00:00Z',
    excerpt:
      'Most slow sites are slow for the same handful of reasons. Here is how to find yours in ten minutes and fix the biggest one first.',
    category: 'Technology',
    estimatedReadTime: 6,
    videoUrl: null,
    coverImage: cover('speed', 'A blurred highway at dusk'),
    body: [
      p('Speed complaints usually come down to a few repeat offenders. Before you rewrite anything, measure.'),
      h2('Start with a real measurement'),
      p('Open your site on a mid-range phone using mobile data, not your fast office wifi. Whatever annoys you there is what your readers feel every day.'),
      callout('tip', 'Quick test', 'Run the page through PageSpeed Insights and note only the three largest problems. Ignore the rest for now.'),
      h2('The five fixes'),
      li('Resize images to the size they are shown at, and serve modern formats.'),
      li('Remove scripts you no longer use, especially old chat and tracking widgets.'),
      li('Use system fonts, or load one font family and no more.'),
      li('Load comments, maps and video players only when they scroll into view.'),
      li('Pre-build pages as static HTML so nothing is computed per visit.'),
      image('speed-chart', 'A line chart trending downward', 'Page weight dropped by two thirds after fixing images alone.'),
      h3('A tiny example'),
      p('Lazy-loading below-the-fold images takes one attribute:'),
      code('html', '<img src="photo.jpg" width="800" height="450" loading="lazy" alt="A mountain lake" />'),
      quote('The fastest request is the one you never make.'),
      linkP('Want the full checklist? Read the ', 'web.dev performance guide', 'https://web.dev/learn/performance', ' and work through it in order.'),
    ],
  },
  {
    _id: 'sample-2',
    _updatedAt: '2026-12-10T09:00:00Z',
    title: 'A beginner-friendly way to read a profit and loss statement',
    slug: 'read-a-profit-and-loss-statement',
    publishedAt: '2026-12-10T09:00:00Z',
    excerpt:
      'You do not need an accounting degree to understand where your money goes. Three numbers tell you most of the story.',
    category: 'Business',
    estimatedReadTime: 5,
    videoUrl: null,
    coverImage: cover('finance', 'A desk with a calculator and notebook'),
    body: [
      p('A profit and loss statement looks intimidating, but it answers one question: did we make more than we spent?'),
      h2('Three numbers to find first'),
      li('Revenue: everything customers paid you.'),
      li('Gross profit: revenue minus the direct cost of what you sold.'),
      li('Net profit: what is left after every expense, including tax.'),
      callout('warning', 'Watch out', 'Profit is not cash. A business can show a profit and still run out of money if customers pay late.'),
      h2('What to look at each month'),
      p('Compare this month with the last one, not with a perfect target. Trends reveal problems long before totals do.'),
      image('finance-notes', 'Hands writing numbers in a notebook', 'A simple monthly comparison beats a complicated dashboard.'),
      p('If gross profit is shrinking while revenue grows, your costs are rising faster than your prices. That is the signal to act on.'),
    ],
  },
  {
    _id: 'sample-3',
    _updatedAt: '2026-12-06T09:00:00Z',
    title: 'The slow morning: a routine that takes twenty minutes',
    slug: 'the-slow-morning',
    publishedAt: '2026-12-06T09:00:00Z',
    excerpt:
      'A calmer start to the day does not need an hour or a cold plunge. It needs a small, boring routine you can repeat.',
    category: 'Lifestyle',
    estimatedReadTime: 4,
    videoUrl: null,
    coverImage: cover('morning', 'Sunlight over a kitchen table with a cup of tea'),
    body: [
      p('The routines that last are the ones that are almost too easy. Mine fits inside twenty minutes.'),
      h2('The routine'),
      li('Water and a window: drink a glass and look outside for two minutes.'),
      li('Move gently: stretch for five minutes, nothing more.'),
      li('Write the one thing that matters today on a card.'),
      li('Phone stays in another room until you have eaten.'),
      quote('Make it so small that skipping it feels silly.'),
      p('After two weeks, the routine runs on its own, and you can add one thing. Only one.'),
      callout('info', 'Note', 'If you miss a day, do the short version. Never skip two days in a row.'),
    ],
  },
  {
    _id: 'sample-4',
    _updatedAt: '2026-12-02T09:00:00Z',
    title: 'Three days in Nairobi without a car',
    slug: 'three-days-in-nairobi',
    publishedAt: '2026-12-02T09:00:00Z',
    excerpt:
      'Matatus, walkable neighbourhoods and one very good park. A relaxed plan for seeing the city without fighting traffic.',
    category: 'Travel',
    estimatedReadTime: 7,
    videoUrl: null,
    coverImage: cover('city', 'A city skyline at golden hour'),
    body: [
      p('Nairobi rewards patience. Plan fewer stops per day than you think, and keep the afternoons loose.'),
      h2('Day one: the centre'),
      p('Start early in the city centre, when streets are calm. Walk between landmarks, stop for tea, and finish with sunset from a rooftop.'),
      image('city-street', 'A busy street with colourful buses', 'Mornings are the easiest time to explore on foot.'),
      h2('Day two: green spaces'),
      p('Spend the morning outdoors, then a slow lunch. Book popular places a day ahead.'),
      h2('Day three: markets and food'),
      p('Browse a craft market, eat where the queues are longest, and leave room for dessert.'),
      callout('tip', 'Getting around', 'Ride-hailing apps are handy for evenings. For short daytime hops, walking is often just as fast.'),
    ],
  },
  {
    _id: 'sample-5',
    _updatedAt: '2026-11-28T09:00:00Z',
    title: 'What a good bookshop teaches us about recommendations',
    slug: 'what-a-good-bookshop-teaches-us',
    publishedAt: '2026-11-28T09:00:00Z',
    excerpt:
      'A great bookseller never says "you will love this". They ask a question, listen, then hand you something unexpected.',
    category: 'Culture',
    estimatedReadTime: 5,
    videoUrl: null,
    coverImage: cover('books', 'Shelves of books in warm light'),
    body: [
      p('Algorithms recommend what is similar. Booksellers recommend what is next.'),
      h2('The question beats the answer'),
      p('The best shop assistants start with a question: what was the last book you could not put down? The answer tells them more than a bestseller list ever could.'),
      quote('A recommendation is a small act of attention.'),
      p('That attention is what we miss online, where suggestions arrive without a conversation.'),
      linkP('For a deeper look at how recommendation systems work, see the ', 'Wikipedia overview', 'https://en.wikipedia.org/wiki/Recommender_system', '.'),
    ],
  },
  {
    _id: 'sample-6',
    _updatedAt: '2026-11-22T09:00:00Z',
    title: 'In defence of the short meeting',
    slug: 'in-defence-of-the-short-meeting',
    publishedAt: '2026-11-22T09:00:00Z',
    excerpt:
      'Most meetings expand to fill the time they are given. Here is the case for fifteen minutes, a written agenda and no chairs.',
    category: 'Opinion',
    estimatedReadTime: 3,
    videoUrl: null,
    coverImage: cover('meeting', 'A small team standing around a whiteboard'),
    body: [
      p('If a meeting needs an hour, it probably needs a document first.'),
      h2('Why shorter works'),
      li('People prepare when time is tight.'),
      li('Decisions get made instead of postponed.'),
      li('Everyone gets part of the day back.'),
      callout('info', 'Try it', 'Next week, cut one recurring meeting from 60 minutes to 25 and send the agenda the day before.'),
      p('You will not miss the extra time. You will miss the silence at minute forty.'),
    ],
  },
];