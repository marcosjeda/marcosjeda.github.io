import { ReactNode } from "react";

export interface INavItem {
  title: string;
  path: string;
}

export interface IRedSocialItem {
  name: string;
  url: string;
  icon: ReactNode
}