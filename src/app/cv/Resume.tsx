'use client';

import Link from 'next/link';
import { Printer } from 'lucide-react';
import { useLocaleStore } from '@/lib/stores/localeStore';
import type { CardItem } from '@/types/page';
import { getExperience } from '@/lib/experience';

interface Details {
  interests: string[];
  teaching: CardItem[];
}

interface Props {
  en: Details;
  zh: Details;
  emails: string[];
  github?: string;
  scholar?: string;
  papers: { id: string; title: string; venue?: string; year: number }[];
}

export default function Resume(props: Props) {
  const zh = useLocaleStore(state => state.locale === 'zh');
  const experience = getExperience(zh);
  const { interests, teaching } = zh ? props.zh : props.en;
  return <article className="resume max-w-4xl mx-auto px-6 lg:px-8 py-10">
    <header className="flex items-start justify-between gap-4 flex-wrap">
      <h1 className="text-4xl font-serif font-bold">
        {zh ? '郑立' : 'Li Zheng'} <span className="ml-1 text-xl text-neutral-600 font-normal">{zh ? 'Li Zheng' : '郑立'}</span>
      </h1>
      <button onClick={() => window.print()} className="print:hidden inline-flex items-center gap-2 cursor-pointer rounded-lg px-3 py-2 border border-neutral-200 text-sm hover:text-accent">
        <Printer size={16} />{zh ? '打印 / 另存为 PDF' : 'Print / Save PDF'}
      </button>
    </header>
    <div className="flex flex-wrap gap-x-5 gap-y-1 mt-4 text-sm text-accent">
      {props.emails.map(email => <a key={email} href={'mailto:' + email}>{email}</a>)}
      <a href={props.github}>GitHub</a>
      <a href={props.scholar}>Google Scholar</a>
    </div>
    <section>
      <h2>{zh ? '研究方向' : 'Research Interests'}</h2>
      <p>{interests.join(' · ')}</p>
    </section>
    {[false, true].map(study => <section key={String(study)}>
      <h2>{study ? (zh ? '教育背景' : 'Education') : (zh ? '工作与实习' : 'Research Experience')}</h2>
      {experience.filter(item => item.education === study).map(item =>
        <div key={item.id} className="flex flex-col sm:flex-row justify-between sm:gap-6 mb-4">
          <div>
            <h3 className="font-semibold">{item.company}</h3>
            <p>{item.title}</p>
          </div>
          <span className="text-sm tabular-nums text-neutral-600 whitespace-nowrap">{item.period}</span>
        </div>)}
    </section>)}
    <section>
      <h2><Link href="/teaching/">{zh ? '教学经历' : 'Teaching'}</Link></h2>
      {teaching.map(item => <div key={item.title}><h3 className="font-semibold">{item.title} · {item.subtitle}</h3>
        <p>{item.tags?.join(zh ? '、' : ' · ')}</p></div>)}
    </section>
    <section>
      <h2 className="flex items-center justify-between gap-3">{zh ? '第一作者论文' : 'First-Author Publications'}
        <Link className="text-sm font-sans font-normal text-accent print:hidden" href="/publications/">{zh ? '全部论文' : 'All publications'} →</Link>
      </h2>
      {props.papers.map(paper => <div className="mb-4" key={paper.id}>
        <Link className="font-medium" href={'/publications/#'+paper.id}>{paper.title}</Link>
        <p className="text-sm italic">{paper.venue} · {paper.year}</p>
      </div>)}
    </section>
  </article>;
}
