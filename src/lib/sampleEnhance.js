// Adds the editorial fields (kicker, author, key points, tags, pull quote, video, closing image)
// to the sample posts, so you can preview the new article layout before connecting Sanity.

const VIDEO_URL = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
const DAY = 24 * 60 * 60 * 1000;

const AUTHORS = ['Amina Hassan', 'Daniel Otieno', 'Grace Wanjiru', 'Samuel Kiptoo', 'Lucy Njeri', 'Brian Mwangi'];

const KICKERS = {
  Technology: 'Explainer',
  Business: 'Analysis',
  Fashion: 'Style & Design',
  Culture: 'Culture & Ideas',
  Culture: 'Feature',
  Opinion: 'Opinion',
};

// Made-up names, only for previewing how tags look.
const TAGS = {
  Technology: [['Jane Mwangi', 'person'], ['Acme Labs', 'organisation'], ['Nairobi', 'place'], ['Web performance', 'topic'], ['Security', 'topic']],
  Business: [['Peter Odhiambo', 'person'], ['Northwind Trading', 'organisation'], ['Kenya', 'place'], ['Small business', 'topic'], ['Pricing', 'topic']],
  Fashion: [['Dr. Faith Achieng', 'person'], ['Sunrise Wellness', 'organisation'], ['Nairobi', 'place'], ['Habits', 'topic'], ['Wellbeing', 'topic']],
  Culture: [['Mary Chebet', 'person'], ['Coastline Tours', 'organisation'], ['Mombasa', 'place'], ['Nairobi', 'place'], ['City breaks', 'topic']],
  Culture: [['Joseph Kamau', 'person'], ['Riverside Books', 'organisation'], ['Nairobi', 'place'], ['Reading', 'topic'], ['Music', 'topic']],
  Opinion: [['Ruth Naliaka', 'person'], ['Brightpath Group', 'organisation'], ['Kenya', 'place'], ['Work culture', 'topic'], ['Productivity', 'topic']],
};

let counter = 0;
const key = () => `e${counter++}`;
const textBlock = (style, text) => ({
  _type: 'block',
  _key: key(),
  style,
  markDefs: [],
  children: [{ _type: 'span', _key: key(), text, marks: [] }],
});
const plain = (block) => (block.children || []).map((c) => c.text).join('');
const photo = (seed) => `https://picsum.photos/seed/${seed}/1600/900`;

export function enhanceSamplePosts(posts) {
  return posts.map((post, i) => {
    const author = AUTHORS[i % AUTHORS.length];
    const bullets = post.body.filter((b) => b.listItem).map(plain);

    // Turn the plain quote into a designed pull quote.
    let body = post.body.map((block) =>
      block.style === 'blockquote'
        ? { _type: 'pullQuote', _key: key(), quote: plain(block), attribution: author }
        : block
    );

    const closingParagraph = body[body.length - 1];
    const main = body.slice(0, -1);

    // Every other post gets extra sections, so the "In this article" list appears.
    if (i % 2 === 0) {
      main.push(
        textBlock('h2', 'What to do next'),
        textBlock('normal', 'Pick one small step from this article and try it this week. Progress comes from doing, not from planning.'),
        textBlock('h2', 'Common mistakes'),
        textBlock('normal', 'Most people try to change everything at once. Start with one habit, measure the result, then move on.')
      );
    }

    // The second post shows an inline video inside the story.
    if (i === 1) {
      main.push({
        _type: 'videoBlock',
        _key: key(),
        url: VIDEO_URL,
        caption: 'A short clip showing how video looks inside a story.',
      });
    }

    body = [...main, closingParagraph];

    const updated = i % 3 === 0 ? new Date(Date.parse(post._updatedAt) + 2 * DAY).toISOString() : post._updatedAt;

    return {
      ...post,
      _updatedAt: updated,
      kicker: KICKERS[post.category] || post.category,
      author,
      keyPoints: bullets.slice(0, 3).map((t) => t.replace(/\.$/, '')),
      tags: (TAGS[post.category] || []).map(([label, kind]) => ({ label, kind })),
      videoUrl: i === 0 ? VIDEO_URL : null,
      videoCaption: i === 0 ? 'A short clip showing how a lead video looks at the top of a story.' : null,
      coverImage: { ...post.coverImage, caption: post.coverImage.alt, credit: 'Photo: Picsum Photos' },
      closingImage: {
        url: photo(`${post.slug}-closing`),
        width: 1600,
        height: 900,
        alt: 'A closing photo that appears last in the story',
        caption: 'The closing image always appears last in the story.',
        credit: 'Photo: Picsum Photos',
      },
      body,
    };
  });
}
