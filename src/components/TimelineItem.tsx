'use client'
import { ReactNode } from "react";

export type TimelineItemProps = {
  marker? : ReactNode;
  titulo: string;
  subtitulo?: string;
  footer?: string;
  display?: 'horizontal' | 'vertical';
  align?: 'start' | 'end';
}

export default function TimelineItem({ marker, titulo, subtitulo, footer, align = 'end', display = 'horizontal' } : TimelineItemProps) {

  if (display === 'horizontal') {
    return (
        <section className={`w-full h-60 flex flex-col ${ align === 'end' ? 'flex-col-reverse' : ''}`}>
        <div className="h-[45%]"></div>
        <div className={`relative flex items-center justify-center w-full`}>
          <span className={`border-1 ${true ? 'w-6' : 'w-full'}`}></span>
          {marker ? marker : (
            <div className="top-3 rounded-full border-2 border-blue-500 min-w-6 min-h-6"></div>
          )}
          <span className="border-1 w-full"></span>
        </div>
        <div className={`h-[45%] ${ align === 'end' ? 'flex items-end' : 'flex items-start'}`}>
          <main className={`ps-4 text-gray-200 hover:scale-105`}>
            <h1 className="text-md">{titulo}</h1>
            <h2 className="text-xs">{subtitulo}</h2>
            <p className="text-sm">{footer}</p>
          </main>
        </div>
      </section>
    )
  }
  return (
    <section className={`w-full max-w-[500px] h-full flex justify-center ${align === 'start' ? 'flex-row-reverse' : ''}`}>
      <div className="h-40 w-[45%]"></div>
      <div className={`relative flex flex-col items-center justify-center w-[10%]`}>
        <span className={`border-1 h-4`}></span>
        {marker ? marker : (
          <div className="top-3 rounded-full border-2 border-blue-500 min-w-6 min-h-6"></div>
        )}
        <span className="border-1 h-full"></span>
      </div>
      <div className="h-40 w-[45%] hover:scale-105">
        <main className="text-gray-200">
          <h1 className="font-bold text-md">{titulo}</h1>
          <h2 className="text-xs">{subtitulo}</h2>
          <p className="text-sm">{footer}</p>
        </main>
      </div>
    </section>
  );
}