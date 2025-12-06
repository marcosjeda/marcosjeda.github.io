'use client'
import { ITimelineItemProp } from "@/types/timeline.type";
import React, { ReactNode } from "react";
import TimelineItem from "./TimelineItem";

export type TimelineProps = {
  marker?: ReactNode;
  align?: 'start' | 'end';
  display?: 'vertical' | 'horizontal';
  items: ITimelineItemProp[];
  alternate?: boolean;
} & React.HtmlHTMLAttributes<HTMLDivElement>

export default function Timeline(props: TimelineProps) {
  const { marker, items = [], align = 'end', display = "horizontal", alternate = false, ...htmlProps } = props;
  return (
    <main className={`flex ${display === "horizontal" ? '' : 'flex-col'}`} {...htmlProps}>
      {
        items.map((item, index) => {
          const alignment = alternate ? (index % 2 === 0 ? 'end' : 'start') : align;
          return <TimelineItem key={index} {...item} align={alignment} display={display} />
        })
      }
    </main>
  );
}