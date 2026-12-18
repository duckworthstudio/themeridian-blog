import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main id="main" className="mx-auto w-full max-w-2xl px-4 py-20 sm:px-6">
      <h1 className="font-serif text-4xl font-bold tracking-tight">This page does not exist</h1>
      <p className="mt-4 font-serif text-lg text-muted">
        The link may be broken, or the post may have been moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-[44px] items-center font-medium text-accent hover:underline"
      >
        ← Back to all posts
      </Link>
    </main>
  );
}
