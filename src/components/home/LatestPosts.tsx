import Link from 'next/link';
import { posts } from '@/lib/posts';
import { useLocaleStore } from '@/lib/stores/localeStore';

export default function LatestPosts() {
  const zh = useLocaleStore(s => s.locale) === 'zh';
  return <section>
    <div className="flex justify-between items-center mb-3">
      <h2 className="font-serif text-2xl font-bold">{zh ? '近期文章' : 'Recent Posts'}</h2>
      <Link className="text-accent font-medium text-sm" href="/posts/">{zh ? '查看全部' : 'View All'} →</Link>
    </div>
    {posts.filter(p => p.date).slice(0,3).map(post => <Link key={post.slug} href={'/posts/'+post.slug+'/'} className="flex items-baseline gap-4 py-3 border-b border-neutral-200 hover:text-accent">
      <time className="text-xs text-neutral-500 shrink-0 tabular-nums">{post.date}</time>
      <span className="font-medium">{post.title}</span>
    </Link>)}
  </section>;
}
