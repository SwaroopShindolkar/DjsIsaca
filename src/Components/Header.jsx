import React from 'react'
import Navbar from './Navbar'
import './Header.css'
import logo from "../assets/isaca.png";


const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <img src={logo} alt="DjsIsaca Logo" className="header-logo" />
        
      </div>
      <Navbar />
    </header>
  )
}

export default Header
