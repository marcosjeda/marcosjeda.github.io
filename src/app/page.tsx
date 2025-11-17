import { AboutMe } from "@/components/home/about-me";
import Header from "@/components/home/header";
import { Experience } from "@/components/home/experience";
import { Welcome } from "@/components/home/welcome";
import { NavMenus } from "@/config/nav.config";
import { Skills } from "@/components/home/skills";
import Footer from "@/components/home/footer";
import { Fragment } from "react";

export default function Home() {
  return (
    <Fragment>
      <Header menus={NavMenus} logo={<img src={"/img/logo.png"} className="w-[200px]" />} />
      <main className="h-screen w-full overflow-y-scroll scroll-smooth">
        <Welcome />
        <AboutMe />
        <Experience />
        <Skills />
        <Footer links={NavMenus} />
      </main>
    </Fragment>);
}
