import Link from 'next/link';
import { notFound } from 'next/navigation';
import Markdown, { defaultUrlTransform } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { readFileSync } from 'node:fs';
import { posts } from '@/lib/posts';
import { asset } from '@/lib/asset';
import './article.css';

type Props = { params: Promise<{id:string}> };
export const generateStaticParams = () => posts.map(post => ({ id: post.slug }));

export async function generateMetadata({ params }: Props) {
  const {id} = await params;
  const post = posts.find(p => p.slug === id);
  return { title: post?.title, description: post?.summary || post?.title };
}

export default async function Article({ params }: Props) {
  const {id} = await params;
  const post = posts.find(p => p.slug === id);
  if (!post) notFound();
  const body = readFileSync('content/posts/'+post.slug+'.md','utf8').trim();
  const series = posts.filter(p => p.group === post.group);
  const index = series.indexOf(post);
  return <article lang="zh-CN" className="max-w-3xl mx-auto px-6 py-10">
    <Link href="/posts/" className="text-accent hover:underline">← 全部文章</Link>
    <div className="flex gap-5 mt-8 mb-3 text-sm text-neutral-600"><span>{post.topic[1]}</span><time>{post.date}</time></div>
    <h1 className="font-bold text-3xl sm:text-4xl leading-snug">{post.title}</h1>
    {post.subtitle && <p className="text-neutral-600 mt-2">{post.subtitle}</p>}
    {post.missing > 0 && <p className="text-sm text-neutral-500 mt-4">原文有 {post.missing} 处插图缺失。</p>}
    <div className="reading">
      {body === '# '+post.title ? <p>原文仅有标题。</p> :
        <Markdown remarkPlugins={[remarkGfm]} urlTransform={url => url.startsWith('/') && !url.startsWith('//') ? asset(url) : defaultUrlTransform(url)}
          components={{ h1: ({children}) => <h2>{children}</h2> }}>{body}</Markdown>}
    </div>
    <nav className="flex justify-between gap-6 border-t border-neutral-200 mt-12 pt-6 text-sm text-accent">
      {index > 0 && <Link href={'/posts/'+series[index-1].slug+'/'}>← {series[index-1].title}</Link>}
      {index+1 < series.length && <Link className="ml-auto text-right" href={'/posts/'+series[index+1].slug+'/'}>{series[index+1].title} →</Link>}
    </nav>
  </article>;
}
