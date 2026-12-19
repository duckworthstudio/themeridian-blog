import { site } from '@/lib/site';

export function buildArticleFaqs(post) {
  if (Array.isArray(post?.faqs) && post.faqs.length > 0) {
    return post.faqs.filter((f) => f?.question && f?.answer);
  }

  const cleanTopic = String(post?.title || 'this topic')
    .replace(/^(How|Why|What|Inside|The Quiet Rise of|The New Economics of)\s+/i, '')
    .replace(/\?$/, '');
  const summary =
    post?.excerpt ||
    `${post?.title} is a key development covered by ${site.name} across global markets and culture.`;
  const points = Array.isArray(post?.keyPoints) ? post.keyPoints.filter(Boolean) : [];

  return [
    {
      question: `What is the main takeaway on ${cleanTopic}?`,
      answer: summary,
    },
    {
      question: `Why does ${cleanTopic} matter right now?`,
      answer:
        points.length > 0
          ? points.join(' ')
          : `Industry leaders and readers across ${post?.category || 'global sectors'} are closely watching ${cleanTopic} because it reshapes everyday decisions, costs, and long-term strategy.`,
    },
    {
      question: `Where can I read full coverage and updates on ${post?.category || 'this topic'}?`,
      answer: `${site.name} publishes verified reporting, expert breakdowns, and video explainers in our ${post?.category || 'Editorial'} section with regular updates as new developments emerge.`,
    },
  ];
}

export default function ArticleFaqSection({ post }) {
  const faqs = buildArticleFaqs(post);
  if (!faqs || faqs.length === 0) return null;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section
      aria-labelledby="faq-section-heading"
      style={{ borderColor: 'color-mix(in srgb, var(--muted) 22%, transparent)' }}
      className="mt-10 border-t pt-8"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-accent">
        People Also Ask
      </p>
      <h2
        id="faq-section-heading"
        className="mt-1 font-heading text-xl font-bold text-fg sm:text-2xl"
      >
        Frequently Asked Questions
      </h2>

      <div className="mt-5 space-y-3">
        {faqs.map((item, idx) => (
          <details
            key={idx}
            open={idx === 0}
            className="surface-card group rounded-2xl p-4 sm:p-5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-fg marker:hidden">
              <span>{item.question}</span>
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent/10 text-sm font-bold text-accent transition group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-fg/85 sm:text-base">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
