'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { asset } from '@/lib/asset';
import { useMessages } from '@/lib/i18n/useMessages';
import { useLocaleStore } from '@/lib/stores/localeStore';
import type { Publication } from '@/types/publication';
import FormattedBibTeXText from './FormattedBibTeXText';

interface Props {
  pub: Publication;
  index: number;
  compact?: boolean;
}

const action = 'inline-flex items-center rounded-md px-3 py-1.5 text-xs font-medium bg-neutral-100 text-neutral-700 hover:bg-accent/15 hover:text-primary transition-colors aria-expanded:bg-primary aria-expanded:text-background';

function Citation({ text, id }: { text: string; id: string }) {
  const zh = useLocaleStore((state) => state.locale === 'zh');
  const [status, setStatus] = useState<'ready' | 'copied' | 'error'>('ready');
  const textByStatus = zh
    ? { ready: '复制', copied: '已复制', error: '无法访问剪贴板' }
    : { ready: 'Copy', copied: 'Copied', error: 'Clipboard unavailable' };

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="mt-4 rounded-lg bg-neutral-50 p-4">
      <pre className="whitespace-pre-wrap [overflow-wrap:anywhere] text-xs leading-relaxed text-neutral-700">{text}</pre>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className={action} onClick={copy} aria-live="polite">{textByStatus[status]}</button>
        <a className={action} href={`data:application/x-bibtex;charset=utf-8,${encodeURIComponent(text)}`} download={`${id}.bib`}>{zh ? '下载' : 'Download'} .bib</a>
      </div>
    </div>
  );
}

export default function PublicationCard({ pub, index, compact = false }: Props) {
  const [panel, setPanel] = useState<'abstract' | 'bibtex' | null>(null);
  const { publications: labels } = useMessages();
  const zh = useLocaleStore((state) => state.locale === 'zh');
  const doiUrl = pub.doi && `https://doi.org/${pub.doi}`;
  const articleUrl = pub.url || doiUrl;
  const title = <FormattedBibTeXText nodes={pub.titleNodes} fallback={pub.title} />;
  const links = [
    ['DOI', doiUrl],
    ['PDF', pub.pdfUrl && asset(`/papers/${pub.pdfUrl}`)],
    [zh ? '海报' : 'Poster', pub.poster && asset(`/papers/${pub.poster}`)],
    [zh ? '视频' : 'Video', pub.video && asset(`/papers/${pub.video}`)],
    [zh ? '手稿' : 'Manuscript', pub.manuscript],
    [labels.code, pub.code],
  ];

  return (
    <motion.article
      id={compact ? undefined : pub.id}
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className={`scroll-mt-24 rounded-xl border border-neutral-200 shadow-sm transition-shadow hover:shadow-md ${compact ? 'bg-neutral-50 p-4' : 'bg-background p-4 sm:p-6'}`}
    >
      <div className={`flex flex-col sm:flex-row ${compact ? 'gap-4' : 'gap-6'}`}>
        {pub.preview && (
          <a
            href={asset(`/papers/${pub.figure || pub.preview}`)}
            target="_blank" rel="noopener noreferrer"
            aria-label={zh ? `查看原图 · ${pub.title}` : `View full-size figure for ${pub.title}`}
            title={zh ? '查看原图 · 图片来源：郑立' : 'View full-size figure · Image credit: Li Zheng'}
            className={`relative block w-full shrink-0 overflow-hidden rounded-lg bg-white ring-1 ring-neutral-200 ${compact ? 'h-40 sm:h-28 sm:w-36' : 'h-48 sm:h-36 sm:w-48'}`}
          >
            <Image src={asset(`/papers/${pub.preview}`)} alt="" fill sizes="(max-width: 640px) 90vw, 192px" className="object-contain" />
          </a>
        )}
        <div className="min-w-0 flex-1">
          <h3 className={`mb-2 font-semibold leading-snug text-primary ${compact ? 'text-base' : 'text-xl'}`}>
            {compact ? (
              <Link href={`/publications/#${pub.id}`} className="hover:underline underline-offset-4">{title}</Link>
            ) : articleUrl ? (
              <a href={articleUrl} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">{title}</a>
            ) : title}
          </h3>
          <p className="mb-1 text-sm leading-relaxed text-neutral-600">
            {pub.authors.map((author, i) => (
              <span key={i}>
                {i > 0 && ', '}
                <span className={author.isHighlighted ? 'font-semibold text-accent' : ''}>{author.name}</span>
                {author.isCorresponding && <sup title={zh ? '通讯作者' : 'Corresponding author'}>✉</sup>}
              </span>
            ))}
          </p>
          <p className="text-sm text-neutral-600">
            <em>{pub.journal || pub.conference}</em> · {pub.year}
          </p>
          {!compact && (
            <>
              {pub.description && <p className="mt-3 text-sm leading-relaxed text-neutral-700">{pub.description}</p>}
              <div className="mt-4 flex flex-wrap gap-2">
                {links.map(([label, url]) => url && (
                  <a key={label} href={url} target="_blank" rel="noopener noreferrer" className={action}>{label}</a>
                ))}
                {pub.abstract && (
                  <button type="button" className={action} aria-expanded={panel === 'abstract'}
                    onClick={() => setPanel(panel === 'abstract' ? null : 'abstract')}>{labels.abstract}</button>
                )}
                {pub.bibtex && (
                  <button type="button" className={action} aria-expanded={panel === 'bibtex'}
                    onClick={() => setPanel(panel === 'bibtex' ? null : 'bibtex')}>{labels.bibtex}</button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
      {panel === 'abstract' && <p className="mt-4 rounded-lg bg-neutral-50 p-4 text-sm leading-relaxed text-neutral-700">{pub.abstract}</p>}
      {panel === 'bibtex' && pub.bibtex && <Citation text={pub.bibtex} id={pub.id} />}
    </motion.article>
  );
}
