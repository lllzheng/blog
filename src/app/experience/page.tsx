'use client';

import profile from '../../../content/experience.json';
import { useLocaleStore } from '@/lib/stores/localeStore';

export default function Experience() {
  const { experience, skills } = profile;
  const zh = useLocaleStore(s => s.locale) === 'zh';
  return <div className="max-w-4xl mx-auto px-6 lg:px-8 py-10">
    <h1 className="font-serif font-bold text-4xl mb-9">{zh ? '个人经历' : 'Experience'}</h1>
    <ol className="ml-1 border-l border-neutral-200">
      {experience.map((item) => <li key={item.date_start} className="relative pl-6 mb-8">
        <span className="absolute size-2.5 -left-[5.5px] top-1.5 rounded-full bg-accent" />
        <div className="flex sm:items-center justify-between gap-1 sm:gap-4 flex-col-reverse sm:flex-row">
          <h2 className="font-semibold text-lg">{item.course || item.title}</h2>
          <span className="text-sm text-neutral-600 tabular-nums whitespace-nowrap">{item.date_start.slice(0,7)} – {item.date_end.slice(0,7) || (zh ? '至今' : 'Present')}</span>
        </div>
        <p className="mt-1 text-neutral-600">{item.company_url ? <a className="text-accent hover:underline" href={item.company_url}>{item.company}</a> : item.company} · {item.location}</p>
      </li>)}
    </ol>
    <h2 className="font-serif font-bold text-2xl mt-10 mb-3">{zh ? '学术报告' : 'Talks'}</h2>
    <p className="leading-relaxed text-neutral-700"><a className="text-accent hover:underline" href="http://www.robio2023.org/">自主导航与操作论坛</a> · 机器人与仿生学国际会议<br/>IEEE International Conference on Robotics and Biomimetics 2023</p>
    <div className="grid sm:grid-cols-2 gap-10 mt-10">{skills.map((section,i) => <section key={section.name}>
      <h2 className="font-serif font-bold text-2xl mb-4">{zh ? ['技能','爱好'][i] : section.name}</h2>
      {section.items.map(item => <div key={item.name} className="my-3">
        <div className="flex justify-between text-sm text-neutral-600"><span>{item.name}</span><span>{item.percent}%</span></div>
        <div className="mt-1 h-1 bg-neutral-100 rounded"><div className="h-full bg-accent rounded" style={{width:item.percent+'%'}} /></div>
      </div>)}
    </section>)}</div>
  </div>;
}
