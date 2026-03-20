import React, { useState } from 'react'
import { Button } from "@/components/ui/button";
import rivoLogo from "../../assets/rivo-logo.svg";

const Navbar = () => {
  const [showExploreMenu, setShowExploreMenu] = useState(false);

  const courses = [
    "Web Development",
    "Mobile Development",
    "Data Science",
    "Machine Learning",
    "UI/UX Design",
    "Cloud Computing"
  ];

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
            {/* Explore Menu */}
            <div
              className="relative group"
              onMouseEnter={() => setShowExploreMenu(true)}
              onMouseLeave={() => setShowExploreMenu(false)}
            >
              <button className="navbar-text hover:text-blue-600 transition duration-300 font-medium">
                Explore
              </button>
              {showExploreMenu && (
                <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-10">
                  {courses.map((course, index) => (
                    <a
                      key={index}
                      href="#"
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition duration-200"
                    >
                      {course}
                    </a>
                  ))}
                </div>
              )}
            </div>
            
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

          {/* Search Bar and Buttons */}
          <div className="flex items-center space-x-4">
            {/* Search Bar */}
            <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-2">
              <input
                type="text"
                placeholder="What do you want to learn?"
                className="bg-gray-100 outline-none text-gray-700 placeholder-gray-500 text-sm w-48"
              />
              <svg
                className="w-4 h-4 text-gray-500 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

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
