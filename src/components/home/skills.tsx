import { skills } from "@/config/skills.config"
import SkillCard from "../SkillCard"

export const Skills = () => {
  return (
    <main id="habilidades"
      className="w-full
        min-h-screen pt-header px-12 pb-4 bg-gradient-to-br from-purple-950 to-blue-900">
      <main className="max-w-full h-full lg:max-w-10/12 flex flex-col justify-center mx-auto">
        <section className="w-full xl:w-[60vw] py-8 px-4">
          <h1 className="text-2xl">Habilidades y conocimientos</h1>
        </section>
        <section className="flex justify-start max-w-screen flex-wrap gap-2">
          {
            skills.map((skill, index) => <SkillCard key={index} {...skill} />)
          }
        </section>
      </main>
    </main>
  )
}