'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Search, ArrowUpRight } from 'lucide-react';
import { posts, topics } from '@/lib/posts';
import { useLocaleStore } from '@/lib/stores/localeStore';

export default function Blog() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const zh = useLocaleStore(s => s.locale) === 'zh';
  const results = posts.filter(post => (!category || post.group === category) &&
    [post.title, post.subtitle, post.summary, ...post.tags, ...post.topic].join(' ').toLowerCase().includes(query.toLowerCase().trim()));
  const filters = [['', zh ? '全部' : 'All'], ...Object.entries(topics).map(([key, name]) => [key, name[zh ? 1 : 0]])];
  return <div className="max-w-4xl mx-auto px-6 lg:px-8 py-10">
    <div className="flex flex-wrap gap-5 justify-between items-center mb-7">
      <h1 className="font-bold text-4xl font-serif">{zh ? '博客' : 'Blog'} <span className="align-top text-sm font-sans font-normal text-neutral-500" aria-live="polite">{results.length}</span></h1>
      <label className="flex gap-2 items-center border border-neutral-200 rounded-lg px-3 py-2 focus-within:border-accent w-full sm:w-64">
        <Search size={18} className="text-neutral-500" />
        <input type="search" className="w-full text-sm outline-none" aria-label={zh ? '搜索文章' : 'Search posts'} placeholder={zh ? '搜索文章或标签' : 'Search posts or tags'} value={query} onChange={e => setQuery(e.target.value)} />
      </label>
    </div>
    <div className="flex gap-2 flex-wrap mb-6">
      {filters.map(([key,label]) => <button key={key} onClick={() => setCategory(key)} aria-pressed={category === key}
        className={'cursor-pointer rounded-md text-sm px-3 py-2 ' + (category === key ? 'bg-primary text-background' : 'bg-neutral-100 text-neutral-600 hover:text-accent')}>{label}</button>)}
    </div>
    {results.map(post => <Link prefetch={false} key={post.slug} href={'/posts/'+post.slug+'/'} className="group flex items-center gap-5 border-t border-neutral-200 py-5">
      <div className="flex-1">
        <p className="flex gap-4 text-xs mb-2 text-neutral-500"><span className="text-accent font-medium">{post.topic[zh ? 1 : 0]}</span>{post.date && <time>{post.date}</time>}</p>
        <h2 className="text-lg font-semibold group-hover:text-accent">{post.title}</h2>
        {post.summary && <p className="text-sm mt-2 text-neutral-600 leading-relaxed">{post.summary}</p>}
      </div>
      <ArrowUpRight size={18} className="text-neutral-400 group-hover:text-accent" />
    </Link>)}
    {!results.length && <p>{zh ? '没有匹配的文章。' : 'No matching posts.'}</p>}
  </div>;
}
