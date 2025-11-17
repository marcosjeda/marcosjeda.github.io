'use client'
import { ReactNode } from "react";
import { MdiInformationSlabCircleOutline } from "./icons/MdiInformationSlabCircleOutline";

export type SkillCardProps = {
  icon?: ReactNode;
  title: string;
  description?: string;
  footer?: string;
}

export default function SkillCard({ icon, title, description, footer }: SkillCardProps) {

  return (
    <div className="max-w-70 flex flex-col bg-gray-700 rounded-md">
      <section className="px-4 pb-2 pt-8">
        { icon ? icon : <MdiInformationSlabCircleOutline /> }
      </section>
      <section className="px-4 py-2">
        <h2 className="text-xl font-bold py-1">{title}</h2>
        <p>{description}</p>
      </section>
      <section className="px-4 py-2">
        <small>{footer}</small>
      </section>
    </div>
  );
}