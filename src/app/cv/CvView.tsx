'use client';

import dynamic from 'next/dynamic';
import { useState, type ReactNode } from 'react';
import { Download, ExternalLink, Minus, Plus } from 'lucide-react';
import { useLocaleStore } from '@/lib/stores/localeStore';

const PdfViewer = dynamic(() => import('./PdfViewer'), { ssr: false });
const control = 'inline-flex items-center justify-center gap-1.5 px-3 h-9 rounded-lg cursor-pointer hover:bg-neutral-100 disabled:opacity-35 disabled:cursor-default';
const scales = [1, 1.25, 1.5, 1.75, 2];

export default function CvView({ file, children }: { file: string; children: ReactNode }) {
  const zh = useLocaleStore(s => s.locale === 'zh');
  const [web, setWeb] = useState(false);
  const [step, setStep] = useState(0);
  return (
    <div className="cv-view">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <h1 className="font-serif text-3xl font-bold">{zh ? '个人简历' : 'Curriculum Vitae'}</h1>
        <div className="inline-flex rounded-xl p-1 bg-neutral-100 text-sm font-medium">
          {([false, true] as const).map(isWeb => (
            <button key={String(isWeb)} aria-pressed={web === isWeb} onClick={() => setWeb(isWeb)}
              className="px-3 py-1.5 rounded-lg cursor-pointer text-neutral-600 aria-pressed:bg-background aria-pressed:text-primary aria-pressed:shadow-sm">
              {isWeb ? (zh ? '网页版' : 'Web version') : (zh ? 'PDF 版' : 'PDF (Chinese)')}
            </button>
          ))}
        </div>
      </div>
      {web ? children : (
        <div className="cv-pdf max-w-4xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between flex-wrap gap-2 text-sm py-4 print:hidden">
            <div className="flex items-center border border-neutral-200 rounded-lg">
              <button className={control} disabled={step === 0} aria-label={zh ? '缩小' : 'Zoom out'} onClick={() => setStep(step-1)}><Minus size={15}/></button>
              <button className="w-14 tabular-nums cursor-pointer" title={zh ? '适应宽度' : 'Fit width'} onClick={() => setStep(0)}>{scales[step]*100}%</button>
              <button className={control} disabled={step === scales.length-1} aria-label={zh ? '放大' : 'Zoom in'} onClick={() => setStep(step+1)}><Plus size={15}/></button>
            </div>
            <div className="flex items-center gap-1">
              <a href={file} target="_blank" rel="noopener noreferrer" className={control}><ExternalLink size={15}/>{zh ? '打开' : 'Open'}</a>
              <a href={file} download="郑立个人简历.pdf" className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg bg-primary text-background hover:opacity-85"><Download size={15}/>{zh ? '下载' : 'Download'}</a>
            </div>
          </div>
          <PdfViewer file={file} zoom={scales[step]} zh={zh} />
        </div>
      )}
    </div>
  );
}
