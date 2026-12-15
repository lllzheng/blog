'use client';

import { useEffect, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// 阅读器与解析线程使用同一版本，构建时一并发布到本站。
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url
).toString();

export default function PdfViewer({ file, zoom, zh }: { file: string; zoom: number; zh: boolean }) {
  const frame = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const loading = zh ? '正在加载简历…' : 'Loading CV…';
  const error = zh ? '简历加载失败，请打开 PDF 查看。' : 'Could not load the CV. Open the PDF to view it.';
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(frame.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={frame} className="cv-frame overflow-x-auto" lang="zh-CN">
      {width > 0 && (
        <Document file={file} suspense={false} loading={loading} error={error}
          externalLinkTarget="_blank" externalLinkRel="noopener noreferrer" className="grid gap-5">
          {({ pdf }) => Array.from({ length: pdf.numPages }, (_, index) => (
            <Page key={index} pageNumber={index + 1} width={Math.floor(width * zoom)}
              devicePixelRatio={Math.max(1.5, window.devicePixelRatio)}
              suspense={false} loading={loading} error={error} className="cv-sheet" />
          ))}
        </Document>
      )}
    </div>
  );
}
