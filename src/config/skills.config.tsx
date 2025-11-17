import { MdiDatabaseCheck } from "@/components/icons/MdiDatabaseCheck";
import { MdiFileCodeOutline } from "@/components/icons/MdiFileCodeOutline";
import { MdiGit } from "@/components/icons/MdiGit";
import { MdiInfinity } from "@/components/icons/MdiInfinity";
import { MdiLinux } from "@/components/icons/MdiLinux";

export const skills = [
  {
    title: 'Linux',
    description: `Instalación, particionado y configuración de sistemas Linux, 
    manejo de la terminal, gestión de usuarios, grupos y permisos en directorios y ficheros.`,
    icon: <MdiLinux width={30} height={30} />
  },
  {
    title: 'Git',
    description: `Gestión de repositorios locales y en la nube, resolución de conflictos,
    manejo de flujos de trabajo en equipos de desarrollo.`,
    icon: <MdiGit width={30} height={30} />
  },
  {
    title: 'Bases de datos',
    description: `Diseño y gestión de bases de datos, optimización de consultas, 
    creación de vistas, funciones y procedimientos almacenados. Gestión de usuarios y permisos.`,
    icon: <MdiDatabaseCheck width={30} height={30} />
  },
  {
    title: 'Programación',
    description: `Manejo de programación estructurada y orientada a objetos, 
    adaptabilidad para trabajar en múltiples lenguajes adoptando buenas prácticas y código limpio.`,
    icon: <MdiFileCodeOutline width={30} height={30} />
  },
  {
    title: 'DevOps',
    description: `Administración de servidores para despliegue de aplicaciones, 
    experiencia en pipelines de CI/CD, manejo de docker, docker compose y K8s.`,
    icon: <MdiInfinity width={30} height={30} />
  },
]