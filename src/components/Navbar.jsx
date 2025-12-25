import React from 'react'
import { Link } from "react-router-dom";



const Navbar = () => {
  return (
    <>
      <nav className="navbar bg-dark navbar-expand-lg">
        <div className="container">
          <Link className="navbar-brand text-white" to="/">Mywebsite</Link>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link text-white" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link  text-white" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link  text-white" to="/services">Services</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link  text-white" to="/contact">Contact</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link  text-white" to="/register">Register</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link  text-white" to="/login">Login</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar