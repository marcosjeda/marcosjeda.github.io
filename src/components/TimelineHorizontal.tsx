'use client'
import { ReactNode, useEffect, useState } from "react";

export type TimelineItemProps = {
  marker? : ReactNode;
  titulo: string;
  subtitulo?: string;
  footer?: string;
  align?: 'start' | 'end';
  orientation?: 'vertical' | 'horizontal';
}

export default function TimelineItemHorizontal({ marker, titulo, subtitulo, footer, align = 'end'} : TimelineItemProps) {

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
  );
}