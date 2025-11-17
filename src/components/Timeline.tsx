'use client'
import { ITimelineItemProp } from "@/types/timeline.type";
import { ReactNode, useEffect, useState } from "react";
import TimelineItem from "./TimelineItem";

export type TimelineProps = {
  marker?: ReactNode;
  align?: 'start' | 'end';
  display?: 'vertical' | 'horizontal';
  items: ITimelineItemProp[];
  alternate?: boolean;
}

export default function Timeline({ marker, items = [], align = 'end', display = "horizontal", alternate = false }: TimelineProps) {

  return (
    <main className={`flex ${display === "horizontal" ? '' : 'flex-col'}`}>
      {
        items.map((item, index) => {
          const alignment = alternate ? (index % 2 === 0 ? 'end' : 'start') : align;
          return <TimelineItem key={index} {...item} align={alignment} display={display} />
        })
      }
    </main>
  );
}