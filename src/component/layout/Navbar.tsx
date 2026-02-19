import React from 'react'
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
       
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold text-blue-600">
              Logo
            </a>
          </div>

          {/* Navigation Tabs */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 transition duration-300 font-medium"
            >
              Products
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 transition duration-300 font-medium"
            >
              Customers
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 transition duration-300 font-medium"
            >
              Pricing
            </a>
            <a
              href="#"
              className="text-gray-700 hover:text-blue-600 transition duration-300 font-medium"
            >
              FAQs
            </a>
          </div>

          {/* Buttons */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" >
              Login
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Sign up
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
