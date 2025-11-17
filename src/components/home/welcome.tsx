import { redesSociales } from "@/config/rrss.config";
import FloatingButton from "../buttons/FloatingButton";
import { MdiArrowDown } from "../icons/MdiArrowDown";
import { MdiGithubBox } from "../icons/MdiGithubBox";
import { MdiLinkedin } from "../icons/MdiLinkedin";

export const Welcome = () => {
  return (
    <main
      className="w-full 
        h-dvh
        flex
        flex-col
        justify-between
        items-start
        lg:items-center
        bg-gradient-to-bl
        bg-[url('/img/fondo-teclado-desenfocado.jpg')]
        bg-cover
        bg-fixed
        relative">
      <section className="w-full flex h-full items-center justify-start">
        <div className="h-full bg-blue-950/70 px-8 flex flex-col justify-center">
          <h1 className="font-bold text-xl text-gray-900 py-2 rounded-md bg-foreground/60 w-fit px-4">¡Hola!</h1>
          <h2 className="text-3xl xl:text-[60px] md:text-nowrap mt-4 font-bold">Soy Marcos Ojeda</h2>
          <h3 className="text-md xl:text-xl">Ingeniero en informática</h3>
          <section className="flex gap-2 mt-4">
            {
              redesSociales.map((red, index) => <a key={index} href={red.url} title={red.name} target="_blank" rel="noopener noreferrer">
                {red.icon}
              </a>)
            }
          </section>
        </div>
      </section>
      <section className="w-full absolute bottom-0">
        <a href="#acerca-de" className="flex justify-center pb-4 h-fit">
          <FloatingButton className="bg-blue-900 hover:bg-blue-800 " iconAlign="right" icon={<MdiArrowDown className="animate-bounce" />}>
            Conocer más
          </FloatingButton>
        </a>
      </section>
    </main>
  );
};
