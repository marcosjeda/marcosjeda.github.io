import { ReactNode } from "react";
import TimelineItemHorizontal from "../TimelineHorizontal";
import { itemsEducacion } from "@/config/educacion.config";

type TimelineProps = {
  marker?: ReactNode;
}

export default function TimelineEducacion({ marker } : TimelineProps) {
  return(
    <main className="flex">
      {
        itemsEducacion.map((item, index ) => <TimelineItemHorizontal key={index} {...item} align={index %2 == 0 ? 'end' : 'start'} /> )
      }
    </main>
  );
}