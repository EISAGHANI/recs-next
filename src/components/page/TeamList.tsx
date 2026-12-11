import type { TeamMember } from '@/content/types';

const initials = (name: string) =>
  name
    .replace(/^Dr\.\s+/, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('');

export default function TeamList({ members }: { members: TeamMember[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {members.map((m) => (
        <li key={m.name} className="flex flex-col rounded-xl border border-gray-200 bg-white p-6">
          <div className="mb-4 flex items-center gap-4">
            <span
              aria-hidden="true"
              className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary-100 text-lg font-bold text-primary-800"
            >
              {initials(m.name)}
            </span>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{m.name}</h3>
              <p className="text-sm font-medium text-primary-700">{m.role}</p>
            </div>
          </div>
          <p className="flex-1 text-sm leading-relaxed text-gray-700">{m.bio}</p>
          {m.education && (
            <p className="mt-4 border-t border-gray-100 pt-4 text-sm leading-relaxed text-gray-700">
              <span className="font-semibold text-gray-900">Education:</span> {m.education}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
