import { ReactNode } from "react";
import { INavItem } from "./common.type";

export interface HeaderProps {
  logo: ReactNode;
  menus: INavItem[]
}