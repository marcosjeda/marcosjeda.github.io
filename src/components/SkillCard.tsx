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
    <div className="md:max-w-[32.5%] flex flex-col bg-purple-950 rounded-md">
      <section className="px-4 pb-2 pt-8 flex justify-center md:block">
        { icon ? icon : <MdiInformationSlabCircleOutline /> }
      </section>
      <div className="w-full px-4">
        <span className="block w-full border-1 border-amber-200 "></span>
      </div>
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