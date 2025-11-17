import { MdiPhoneOutline } from "@/components/icons/MdiPhoneOutline";
import { MdiEmailOutline } from "@/components/icons/MdiEmailOutline";
import { MdiMapMarker } from "@/components/icons/MdiMapMarker";

export const contactos = [
  {
    name: 'Teléfono',
    value: '+569 57251133',
    url: 'tel:+56957251133',
    icon: <MdiPhoneOutline width={30} height={30}/>
  },
  {
    name: 'Email',
    value: 'marcosjeda93@gmail.com',
    url: 'mailto:marcosjeda93@gmail.com',
    icon: <MdiEmailOutline width={30} height={30}/>
  },
  {
    name: 'Dirección',
    value: 'Puerto Montt',
    url: '',
    icon: <MdiMapMarker width={30} height={30}/>
  },
];