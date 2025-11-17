import TimelineEducacion from "./TimelineEducacion"
import TimelineExperiencia from "./TimelineExperiencia"

export const Experience = () => {
  return (
    <main id="experiencia"
      className="w-full
        h-screen pt-header px-12 bg-gradient-to-bl from-blue-900 to-purple-950 flex flex-col justify-center items-center">
      <section className="w-full xl:w-[60vw] p-2">
        <h1 className="text-2xl">Educación</h1>
        <TimelineEducacion />
      </section>
      <section className="w-full xl:w-[60vw] p-2">
        <h1 className="text-2xl">Experiencia laboral</h1>
        <TimelineExperiencia />
      </section>
    </main>
  )
}