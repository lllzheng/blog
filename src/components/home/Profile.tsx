'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, GraduationCap, Mail } from 'lucide-react';
import { asset } from '@/lib/asset';
import type { SiteConfig } from '@/lib/config';
import { useMessages } from '@/lib/i18n/useMessages';
import { useLocaleStore } from '@/lib/stores/localeStore';

interface ProfileProps {
  author: SiteConfig['author'];
  social: SiteConfig['social'];
  features: SiteConfig['features'];
  researchInterests?: string[];
}

export default function Profile({ author, social, researchInterests }: ProfileProps) {
  const [showEmails, setShowEmails] = useState(false);
  const messages = useMessages();
  const zh = useLocaleStore(state => state.locale) === 'zh';
  const links = [
    ['Google Scholar', social.google_scholar, <GraduationCap key="scholar" size={23} />],
    ['GitHub', social.github, <Github key="github" size={20} />],
    ['X', social.x, '𝕏'],
    ['Bilibili', social.bilibili, <span key="bilibili" aria-hidden="true" className="size-6 bg-current"
      style={{ mask: `url("${asset('/bilibili.svg')}") center / contain no-repeat` }} />],
    ['知乎', social.zhihu, '知'],
  ] as const;
  const iconClass = 'inline-flex h-9 w-9 items-center justify-center rounded-lg text-neutral-600 hover:text-accent hover:bg-accent/10 text-lg transition-colors cursor-pointer';
  return (
    <motion.aside initial={{ y: 10 }} animate={{ y: 0 }} className="text-center lg:sticky lg:top-24">
      <Image src={asset(author.avatar)} alt="Li Zheng 郑立" width={256} height={256} priority
        className="size-40 sm:size-52 lg:size-64 mx-auto rounded-2xl object-cover shadow-lg" />
      <h1 className="font-serif text-primary text-3xl font-bold mt-6">{author.name}
        <span className="ml-3 text-xl font-normal text-neutral-600" title="Zhèng Lì">{zh ? 'Li Zheng' : '郑立'}</span>
      </h1>
      <p className="mt-2 text-accent font-medium text-lg text-balance">{author.title}</p>
      <a href={author.institutionUrl} className="text-neutral-600 hover:text-accent">{author.institution}</a>
      <div className="flex justify-center gap-1 mt-4">
        <button className={iconClass} aria-expanded={showEmails} aria-label={messages.profile.email} title={messages.profile.email}
          onClick={() => setShowEmails(!showEmails)}><Mail size={20} /></button>
        {links.map(([name, href, icon]) => typeof href === 'string' &&
          <a key={name} className={iconClass} title={name} aria-label={name} href={href} target="_blank" rel="noopener noreferrer">{icon}</a>)}
      </div>
      {showEmails && <div className="mt-2 text-sm text-accent">{(social.emails as string[]).map(email =>
        <a className="block py-1 hover:underline" key={email} href={'mailto:' + email}>{email}</a>)}</div>}
      <h2 className="font-serif text-lg font-bold mt-6 mb-3">{messages.profile.researchInterests}</h2>
      <div className="flex flex-wrap justify-center gap-2 max-w-sm mx-auto">
        {researchInterests?.map(item => <span key={item} className="px-3 py-1 text-sm rounded-md bg-neutral-100 text-neutral-700">{item}</span>)}
      </div>
    </motion.aside>
  );
}
