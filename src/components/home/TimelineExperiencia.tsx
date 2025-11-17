import { ReactNode } from "react";
import TimelineItemHorizontal from "../TimelineHorizontal";
import { itemsExperiencia } from "@/config/experiencia.config";

type TimelineProps = {
  marker?: ReactNode;
}

export default function TimelineExperiencia({ marker } : TimelineProps) {
  return(
    <main className="flex">
      {
        itemsExperiencia.map((item, index ) => <TimelineItemHorizontal key={index} {...item} align={index %2 == 0 ? 'end' : 'start'} /> )
      }
    </main>
  );
}