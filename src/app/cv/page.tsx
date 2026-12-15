import { getConfig } from '@/lib/config';
import { getPageConfig, getBibtexContent } from '@/lib/content';
import { parseBibTeX } from '@/lib/bibtexParser';
import type { CardPageConfig } from '@/types/page';
import Resume from './Resume';
import './print.css';

export const metadata = { title: 'CV · 简历' };

function details(locale: string) {
  const about = getPageConfig<{ profile: { research_interests: string[] } }>('about', locale);
  const courses = getPageConfig<CardPageConfig>('teaching', locale);
  if (!about || !courses) throw new Error('简历需要研究方向和教学资料');
  return { interests: about.profile.research_interests, teaching: courses.items };
}

export default function CV() {
  const { social } = getConfig();
  const papers = parseBibTeX(getBibtexContent('publications.bib'))
    .filter(p => p.authors[0].isHighlighted)
    .map(p => ({ id: p.id, title: p.title, venue: p.journal || p.conference, year: p.year }));
  return <Resume en={details('en')} zh={details('zh')} emails={social.emails as string[]}
    github={social.github} scholar={social.google_scholar} papers={papers} />;
}
