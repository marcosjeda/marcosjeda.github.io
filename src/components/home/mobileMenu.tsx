'use client';
import { NavItem } from "@/types/header.type";
import { FunctionComponent } from "react";

interface MobileMenuProps {
  menus: NavItem[];
  visible: boolean;
}

const MobileMenu: FunctionComponent<MobileMenuProps> = ({ menus, visible }) => {
  return (
    <main className={`${visible ? '' : 'hidden'} fixed left-0 mt-header h-main w-screen bg-background/90 p-4`}>
      <ul className="flex gap-2 flex-col">
        {
          menus.map(({ title, path }) => {
            return <li key={path}><a href={path}>{title}</a></li>
          })
        }
      </ul>
    </main>
  );
}

export default MobileMenu;