import { useContext } from "react"
import { MainContext } from "../contexts/ThemeContext"

export const DarkModeSwitch = () => {
    const { mode, changeMode } = useContext(MainContext)

    const handleSwitch = () => {
        changeMode!(mode == 'dark' ? 'light' : 'dark')
    }

    return <button
                data-toggle="tooltip" data-placement="top"
                className={`btn rounded-circle m-1 btn-${mode == 'dark' ? 'light' : 'dark'}`} 
                onClick={ handleSwitch }
                title={mode == 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
            <i className={`bi ${mode == 'dark' ? 'bi-brightness-high' : 'bi-moon'}`}></i>
        </button>
}