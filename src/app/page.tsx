import { AboutMe } from "@/components/home/about-me";
import Header from "@/components/home/header";
import { Experience } from "@/components/home/experience";
import { Welcome } from "@/components/home/welcome";
import { NavMenus } from "@/config/nav.config";
import { Skills } from "@/components/home/skills";
import Footer from "@/components/home/footer";

export default function Home() {
  return (
    <main className="h-screen w-full">
      <Header menus={NavMenus} logo={<img src={"/img/logo.png"} className="w-[200px]"/>} />
      <Welcome />
      <AboutMe />
      <Experience />
      <Skills />
      <Footer links={NavMenus} />
    </main>);
}
