import { createContext, useState } from "react"
import { ThemeConfig } from "./types"

const savedMode = localStorage.getItem('theme') == 'dark' ? 'dark' : 'light'
document.body.setAttribute('data-bs-theme', savedMode)

export const MainContext = createContext<ThemeConfig>({
    mode: savedMode
})

export const ThemeProvider = ({ children } : { children? : React.ReactNode }) => {
    const [ mode, setMode ] = useState<ThemeConfig["mode"]>(savedMode)

    const changeMode = ( mode : 'dark' | 'light' ) => {
        localStorage.setItem('theme', mode)
        document.body.setAttribute('data-bs-theme', mode)
        setMode( mode )
    }

    return (
        <MainContext.Provider value={{mode, changeMode}}>
            { children }
        </MainContext.Provider>
    )
}