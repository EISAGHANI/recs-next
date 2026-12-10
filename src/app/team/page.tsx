import CtaBanner from '@/components/page/CtaBanner';
import PageHero from '@/components/page/PageHero';
import Section from '@/components/page/Section';
import TeamList from '@/components/page/TeamList';
import { ASSOCIATE_NETWORK, TEAM_GROUP_TITLES, TEAM_INTRO, teamFor } from '@/content';
import type { TeamGroup } from '@/content/types';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Our Team',
  description: TEAM_INTRO,
  path: '/team',
});

const GROUPS: TeamGroup[] = ['leadership', 'pakistan', 'kenya'];

export default function TeamPage() {
  return (
    <>
      <PageHero eyebrow="Our team" title="Our Team" summary={TEAM_INTRO} />
      {GROUPS.map((group, i) => (
        <Section key={group} title={TEAM_GROUP_TITLES[group]} className={i % 2 === 1 ? 'bg-gray-50' : undefined}>
          <TeamList members={teamFor(group)} />
        </Section>
      ))}
      <Section title="Our Associate Network">
        <p className="max-w-3xl text-lg leading-relaxed text-gray-700">{ASSOCIATE_NETWORK}</p>
      </Section>
      <CtaBanner title="Want to join us?" text="We are always looking for skilled enumerators, field supervisors, data analysts and sector experts." href="/careers" cta="Join our roster" />
    </>
  );
}
