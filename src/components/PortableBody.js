import Link from 'next/link';
import { PortableText, toPlainText } from '@portabletext/react';
import TrackedVideo from '@/components/TrackedVideo';
import { bodyImage } from '@/lib/image';
import { slugify } from '@/lib/format';

// Rendered on the server: the article body ships as HTML, not as JavaScript.

const heading = (Tag) =>
  function Heading({ children, value }) {
    const id = slugify(toPlainText(value));
    return <Tag id={id || undefined}>{children}</Tag>;
  };

function buildComponents(slug) {
  return {
    block: {
      h2: heading('h2'),
      h3: heading('h3'),
      h4: ({ children }) => <h4>{children}</h4>,
      blockquote: ({ children }) => <blockquote>{children}</blockquote>,
    },
    marks: {
      link: ({ children, value }) => {
        const href = value?.href || '';
        if (href.startsWith('/') && !href.startsWith('//')) {
          return <Link href={href}>{children}</Link>;
        }
        const external = /^https?:\/\//i.test(href);
        return (
          <a href={href} {...(external ? { rel: 'noopener noreferrer' } : {})}>
            {children}
          </a>
        );
      },
    },
    types: {
      image: ({ value }) => {
        if (!value?.url) return null;
        const img = bodyImage(value.url);
        return (
          <figure className="article-wide">
            <img
              src={img.src}
              srcSet={img.srcSet}
              sizes={img.sizes}
              width={value.width || 1200}
              height={value.height || 675}
              alt={value.alt || ''}
              loading="lazy"
              decoding="async"
            />
            {value.caption || value.credit ? (
              <figcaption>
                {value.caption}
                {value.caption && value.credit ? ' ' : null}
                {value.credit ? <span className="text-muted/80">{value.credit}</span> : null}
              </figcaption>
            ) : null}
          </figure>
        );
      },
      videoBlock: ({ value }) => {
        if (!value?.url) return null;
        return (
          <figure className="article-wide">
            <TrackedVideo src={value.url} title={value.caption || 'Video'} slug={slug} />
            {value.caption ? <figcaption>{value.caption}</figcaption> : null}
          </figure>
        );
      },
      pullQuote: ({ value }) => {
        if (!value?.quote) return null;
        return (
          <figure className="pull-quote article-wide">
            <p className="pull-quote-text">&ldquo;{value.quote}&rdquo;</p>
            {value.attribution ? <figcaption>{value.attribution}</figcaption> : null}
          </figure>
        );
      },
      codeBlock: ({ value }) => (
        <pre data-lang={value?.language || 'text'} tabIndex={0}>
          <code>{value?.code || ''}</code>
        </pre>
      ),
      callout: ({ value }) => (
        <div role="note" className={`callout callout-${value?.tone || 'info'}`}>
          {value?.title ? <p className="callout-title">{value.title}</p> : null}
          <p className="whitespace-pre-line">{value?.text}</p>
        </div>
      ),
    },
  };
}

export default function PortableBody({ value, slug = '' }) {
  return <PortableText value={value || []} components={buildComponents(slug)} />;
}