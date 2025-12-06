import { itemsExperiencia } from "@/config/experiencia.config"
import Timeline from "../Timeline"
import { itemsEducacion } from "@/config/educacion.config"

export const Experience = () => {
  return (
    <main id="experiencia"
      className="w-full
        min-h-screen pt-header px-12 bg-gradient-to-bl from-blue-900 to-purple-950 flex flex-col justify-center items-center">
      <section className="w-full xl:w-[60vw] p-2">
        <h1 className="text-2xl">Educación</h1>
        <Timeline className="hidden md:flex" display="horizontal" items={itemsEducacion} alternate></Timeline>
        <Timeline className="md:hidden" display="vertical" items={itemsEducacion} alternate></Timeline>
      </section>
      <section className="w-full xl:w-[60vw] p-2">
        <h1 className="text-2xl">Experiencia laboral</h1>
        <div className="w-fit mx-auto">
          <Timeline className="hidden md:flex" display="horizontal" items={itemsExperiencia} alternate></Timeline>
          <Timeline className="md:hidden" display="vertical" items={itemsExperiencia} alternate></Timeline>
        </div>
      </section>
    </main>
  )
}