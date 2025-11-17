'use client';
import { HeaderProps } from "@/types/header.type";
import { FunctionComponent, useCallback, useState } from "react";
import { MdiMenu } from "../icons/MdiMenu";
import MobileMenu from "./mobileMenu";

const Header: FunctionComponent<HeaderProps> = ({ logo, menus }) => {
  const [showMenu, setShowMenu] = useState(false)

  const toggleMenu = useCallback(() => {
    setShowMenu(show => !show)
  }, [menus])
  return (
    <main className="w-full h-header bg-gray-200/30 flex fixed z-10 border-b-1 border-b-gray-100/60">
      <section className="max-w-[300px] mx-6 flex items-center">{logo}</section>
      <section className="hidden lg:block w-full">
        <ul className="w-fit font-bold h-full flex items-center gap-6 justify-self-end me-8">
          {
            menus.map(({ title, path }) => {
              return <li key={path} className="px-2 h-full flex items-center hover:bg-foreground/20"><a className="my-auto" href={path}>{title}</a></li>
            })
          }
        </ul>
      </section>
      <section className="lg:hidden w-full">
        <div className="h-full w-fit justify-self-end flex p-4">
          <MdiMenu onClick={toggleMenu} className="text-3xl self-center" />
        </div>
      </section>
      <MobileMenu menus={menus} visible={showMenu} closeCallback={() => setShowMenu(false)} />
    </main>
  );
}

export default Header;