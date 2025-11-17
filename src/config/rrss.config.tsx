import { MdiGithubBox } from "@/components/icons/MdiGithubBox";
import { MdiLinkedin } from "@/components/icons/MdiLinkedin";
import { IRedSocialItem } from "@/types/common.type";

export const redesSociales: Array<IRedSocialItem> = [
  {
    name: 'Github',
    url: 'https://www.github.com/marcosjeda',
    icon: <MdiGithubBox width={30} height={30}/>
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/marcos-ojeda-silva-b16950126/',
    icon: <MdiLinkedin width={30} height={30}/>
  },
];