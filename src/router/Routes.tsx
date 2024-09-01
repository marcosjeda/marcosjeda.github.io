import { RouteObject } from "react-router-dom";

// Importación de paginas
import { Home } from "@/pages/Home";

// Rutas principales
export const AppRoutes : Array<RouteObject> = [
    {
        path: '/',
        element: <Home />
    }
]