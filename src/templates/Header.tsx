import { useContext } from 'react'
import reactLogo from '../assets/react.svg'
import { DarkModeSwitch } from '../components/DarkModeSwitch'
import { MainContext } from '../contexts/ThemeContext'

export const Header = () => {

    const ThContext = useContext(MainContext)

    return <header className={`p-3 header-themed`}>
    <div className="container">
      <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start">
        <a href="/" className="d-flex align-items-center mb-2 mb-lg-0 ${text-white} text-decoration-none">
          <img src={reactLogo} />
        </a>

        <ul className="nav col-12 col-lg-auto me-lg-auto mb-2 justify-content-center mb-md-0">
          <li><a href="#" className="nav-link px-2 text-secondary">Home</a></li>
          <li><a href="#" className={`nav-link px-2 ${ThContext.mode == 'dark' ? 'text-white': 'link-body-emphasis'}`}>Features</a></li>
          <li><a href="#" className={`nav-link px-2 ${ThContext.mode == 'dark' ? 'text-white': 'link-body-emphasis'}`}>Pricing</a></li>
          <li><a href="#" className={`nav-link px-2 ${ThContext.mode == 'dark' ? 'text-white': 'link-body-emphasis'}`}>FAQs</a></li>
          <li><a href="#" className={`nav-link px-2 ${ThContext.mode == 'dark' ? 'text-white': 'link-body-emphasis'}`}>About</a></li>
        </ul>

        <div className="text-end">
          <button type="button" className="btn btn-outline-light me-2">Login</button>
          <button type="button" className="btn btn-warning">Sign-up</button>
          <DarkModeSwitch />
        </div>
      </div>
    </div>
  </header>
}