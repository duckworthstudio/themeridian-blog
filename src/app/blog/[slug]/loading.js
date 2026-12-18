export default function ArticleLoadingSkeleton() {
  return (
    <main id="main" aria-busy="true" className="mx-auto max-w-3xl px-4 pt-8 pb-16 sm:px-6">
      <div className="sk h-4 w-28 rounded" />
      <div className="sk mt-4 h-10 w-full rounded-lg" />
      <div className="sk mt-2.5 h-10 w-4/5 rounded-lg" />
      <div className="sk mt-4 h-5 w-full rounded" />
      <div className="sk mt-2 h-5 w-2/3 rounded" />
      <div className="sk mt-5 h-4 w-48 rounded" />
      <div className="sk mt-8 aspect-[16/9] w-full rounded-2xl" />
      <div className="mt-8 space-y-3">
        <div className="sk h-4 w-full rounded" />
        <div className="sk h-4 w-full rounded" />
        <div className="sk h-4 w-5/6 rounded" />
        <div className="sk h-4 w-full rounded" />
      </div>
    </main>
  );
}
