'use client';

import { getExperience } from '@/lib/experience';
import profile from '../../../content/experience.json';
import { useLocaleStore } from '@/lib/stores/localeStore';

export default function Experience() {
  const { skills, talk } = profile;
  const zh = useLocaleStore(s => s.locale) === 'zh';
  return <div className="max-w-4xl mx-auto px-6 lg:px-8 py-10">
    <h1 className="font-serif font-bold text-4xl mb-9">{zh ? '个人经历' : 'Experience'}</h1>
    <ol className="ml-1 border-l border-neutral-200">
      {getExperience(zh).map((item) => <li key={item.id} className="relative pl-6 mb-8">
        <span className="absolute size-2.5 -left-[5.5px] top-1.5 rounded-full bg-accent" />
        <div className="flex sm:items-center justify-between gap-1 sm:gap-4 flex-col-reverse sm:flex-row">
          <h2 className="font-semibold text-lg">{item.title}</h2>
          <span className="text-sm text-neutral-600 tabular-nums whitespace-nowrap">{item.period}</span>
        </div>
        <p className="mt-1 text-neutral-600">{item.url ? <a className="text-accent hover:underline" href={item.url}>{item.company}</a> : item.company}{item.location && ` · ${item.location}`}</p>
      </li>)}
    </ol>
    <h2 className="font-serif font-bold text-2xl mt-10 mb-3">{zh ? '学术报告' : 'Talks'}</h2>
    <p className="leading-relaxed text-neutral-700"><a className="text-accent hover:underline" href={talk.url}>{zh ? talk.title_zh : talk.title}</a><br/>{zh ? talk.conference_zh : talk.conference}</p>
    <div className="grid sm:grid-cols-2 gap-10 mt-10">{skills.map((section) => <section key={section.name}>
      <h2 className="font-serif font-bold text-2xl mb-4">{zh ? section.name_zh : section.name}</h2>
      {section.items.map(item => <div key={item.name} className="my-3">
        <div className="flex justify-between text-sm text-neutral-600"><span>{zh ? item.name_zh : item.name}</span><span>{item.percent}%</span></div>
        <div className="mt-1 h-1 bg-neutral-100 rounded"><div className="h-full bg-accent rounded" style={{width:item.percent+'%'}} /></div>
      </div>)}
    </section>)}</div>
  </div>;
}
