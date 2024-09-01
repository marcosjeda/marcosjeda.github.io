import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { AppRoutes } from './Routes'
import { ThemeProvider } from '@/contexts'

const appRouter = createBrowserRouter( AppRoutes )

export const AppRouterProvider = () => {
    return <ThemeProvider>
        <RouterProvider router={ appRouter } />
    </ThemeProvider>
}