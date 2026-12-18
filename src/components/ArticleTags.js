const GROUPS = [
  {
    kind: 'person',
    title: 'People',
    chip: 'bg-accent/10 text-accent',
    icon: 'M20 21a8 8 0 1 0-16 0 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  },
  {
    kind: 'organisation',
    title: 'Companies and organisations',
    chip: 'bg-accent/10 text-accent',
    icon: 'M3 21h18 M5 21V7l7-4 7 4v14 M9 21v-5h6v5 M9 10h.01 M15 10h.01 M12 10h.01',
  },
  {
    kind: 'place',
    title: 'Places',
    chip: 'bg-accent/10 text-accent',
    icon: 'M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  },
  {
    kind: 'topic',
    title: 'Topics',
    chip: 'bg-accent/10 text-accent',
    icon: 'M5 9h14 M4 15h14 M10 3L8 21 M16 3l-2 18',
  },
];

const KNOWN = GROUPS.map((g) => g.kind);

/** "Tagged in this story": people, companies, places and topics, grouped. */
export default function ArticleTags({ tags }) {
  const clean = (tags || []).filter((t) => t && t.label);
  const groups = GROUPS.map((group) => ({
    ...group,
    items: clean.filter((t) => (KNOWN.includes(t.kind) ? t.kind : 'topic') === group.kind),
  })).filter((group) => group.items.length > 0);

  if (groups.length === 0) return null;

  return (
    <section aria-label="Tagged in this story" className="mt-12 rounded-2xl border border-rule p-5 sm:p-6">
      <h2 className="font-serif text-xl font-bold tracking-tight">Tagged in this story</h2>
      <div className="mt-4 space-y-5">
        {groups.map((group) => (
          <div key={group.kind}>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-muted">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d={group.icon} />
              </svg>
              {group.title}
            </h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {group.items.map((tag) => (
                <li key={`${group.kind}-${tag.label}`} className={`rounded-full px-3 py-1.5 text-sm font-medium ${group.chip}`}>
                  {tag.label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}