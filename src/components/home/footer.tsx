import { contactos } from "@/config/contacto.config";
import { redesSociales } from "@/config/rrss.config";
import { FooterProps } from "@/types/footer.type";

export default function Footer({ links = [] }: FooterProps) {
  return (
    <footer className="w-full md:h-1/2 px-12 bg-blue-950 flex flex-col justify-between">
      <section className="flex flex-wrap md:flex-nowrap gap-2 pt-10 items-start">
        <div className="w-full md:w-1/2">
          <img className="w-[250px]" src="/img/logo.png" alt="logo.png" />
          <h2 className="text-xl font-bold">Marcos Antonio Ojeda Silva</h2>
          <p className="text-gray-400">Gracias por visitar mi sitio.</p>
        </div>
        <div className="w-full md:w-1/4 my-5 md:my-0">
          <h2 className="text-xl font-bold my-4">Navegación</h2>
          <ul>
            {links.map((link, index) => <li className="pb-1" key={index}><a href={link.path}>{link.title}</a></li>)}
          </ul>
        </div>
        <div className="w-full md:w-1/4 my-5 md:my-0">
          <h2 className="text-xl font-bold my-4">Contacto</h2>
          <ul>
            {contactos.map((contacto, index) => <li className="pb-1" key={index}><a href={contacto.url ? contacto.url : '#'}><b>{contacto.name}</b>: {contacto.value}</a></li>)}
          </ul>
        </div>
      </section>
      <section className="pb-8 w-full flex flex-col items-center">
        <section className="flex gap-2 my-4">
          {
            redesSociales.map((red, index) => <a key={index} href={red.url} title={red.name} target="_blank" rel="noopener noreferrer">
              {red.icon}
            </a>)
          }
        </section>
        <small>© Marcos Ojeda Silva - 2025</small>
      </section>
    </footer>
  );
}