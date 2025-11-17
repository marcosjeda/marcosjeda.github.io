'use client'
import { ReactNode } from "react";

export type TimelineItemProps = {
  marker? : ReactNode;
  titulo: string;
  subtitulo?: string;
  footer?: string;
  align?: 'start' | 'end';
}

export default function TimelineItem({ marker, titulo, subtitulo, footer, align = 'end' } : TimelineItemProps) {

  return (
    <section className={"w-full h-40 flex" + align === 'start' ? 'flex-row-reverse' : ''}>
      <div className="w-[45%] bg-gray-200"></div>
      <div className={`relative flex flex-col items-center justify-center w-[10%]`}>
        <span className={`border-1 ${true ? 'w-4' : 'w-full'}`}></span>
        {marker ? marker : (
          <div className="top-3 rounded-full border-2 border-blue-500 min-w-6 min-h-6 bg-white"></div>
        )}
        <span className="border-1 w-full"></span>
      </div>
      <div className="w-[45%] bg-gray-200 hover:scale-105">
        <main className="pt-4 text-gray-500">
          <h1 className="font-bold text-md">{titulo}</h1>
          <h2 className="text-xs">{subtitulo}</h2>
          <p className="text-sm">{footer}</p>
        </main>
      </div>
    </section>
  );
}