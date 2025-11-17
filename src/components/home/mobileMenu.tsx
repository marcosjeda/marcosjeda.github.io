'use client';
import { redesSociales } from "@/config/rrss.config";
import { INavItem } from "@/types/common.type";
import { FunctionComponent, useCallback } from "react";

interface MobileMenuProps {
  menus: INavItem[];
  visible: boolean;
  closeCallback(): void;
}

const MobileMenu: FunctionComponent<MobileMenuProps> = ({ menus, visible, closeCallback }) => {
  const handleLinkClick = (sectionId: string) => {
    // Cerrar el menú
    closeCallback();
    
    // Navegar a la sección
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  return (
    <main className={`${visible ? '' : 'hidden'} flex flex-col justify-around fixed left-0 top-header h-main w-screen bg-background/90 p-4 z-10 overflow-hidden`}>
      <section>
        <ul className="flex gap-2 flex-col text-gray-600">
          {
            menus.map(({ title, path }) => {
              return <li className="border-b-1 border-gray-400 text-center py-4" key={path}><a onClick={() => handleLinkClick(path)} href={path}>{title}</a></li>
            })
          }
        </ul>
      </section>
      <section className="flex gap-2 justify-center text-gray-700">
        {
          redesSociales.map((red, index) => <a key={index} href={red.url} title={red.name} target="_blank" rel="noopener noreferrer">
            {red.icon}
          </a>)
        }
      </section>
    </main>
  );
}

export default MobileMenu;