import React from 'react'
import { Button } from "@/components/ui/button";
import rivoLogo from "../../assets/rivo-logo.svg";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 navbar-bg shadow-md">
       
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#">
              <img src={rivoLogo} alt="Rivo Logo" className="h-12" />
            </a>
          </div>

          {/* Navigation Tabs */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#"
              className="navbar-text hover:text-blue-600 transition duration-300 font-medium"
            >
              Products
            </a>
            <a
              href="#"
              className="navbar-text hover:text-blue-600 transition duration-300 font-medium"
            >
              Customers
            </a>
            <a
              href="#"
              className="navbar-text hover:text-blue-600 transition duration-300 font-medium"
            >
              Pricing
            </a>
            <a
              href="#"
              className="navbar-text hover:text-blue-600 transition duration-300 font-medium"
            >
              FAQs
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="outline" className='btn-beige' >
              Login
            </Button>
          
            <Button className='btn-green' >
              Sign up
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
