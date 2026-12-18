'use client';

import Link from 'next/link';
import { useSlowNavigate } from './NavigationProvider';

/** A normal same-tab link that goes through the "Opening your post…" loader first. */
export default function SlowLink({ href, onClick, children, ...rest }) {
  const go = useSlowNavigate();

  const handleClick = (event) => {
    if (onClick) onClick(event);
    if (event.defaultPrevented || !go) return;
    // Let ctrl/cmd/shift/middle-click behave normally (open in a new tab, etc.).
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    go(href);
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}