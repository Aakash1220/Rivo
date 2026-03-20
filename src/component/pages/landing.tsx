import React from 'react'
import { Button } from "@/components/ui/button";
import rivoLogo from "../../assets/rivo-logo.svg";
import "../../styles/landing.css";

const Landing = () => {
  return (
    <div className="landing-container">
      {/* Left Banner */}
      <div className="landing-banner">
        <div className="banner-content">
          {/* Logo */}
          <div className="banner-logo">
            <img src={rivoLogo} alt="Rivo Logo" className="logo-image" />
          </div>

          {/* Main Heading */}
          <h1 className="banner-heading">
            Achieve your career goals with Coursera Plus
          </h1>

          {/* Subheading */}
          <p className="banner-subheading">
            Subscribe to build job-ready skills from world-class institutions.
            <br />
            ₹2,099/month, cancel anytime
          </p>

          {/* CTA Button */}
          <Button className="banner-button">
            7 days free trial
          </Button>
        </div>
      </div>

      {/* Right Side - Student Image */}
      <div className="landing-side">
        <div className="student-image-container">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=600&fit=crop&crop=faces"
            alt="Student"
            className="student-image"
          />
        </div>
      </div>
    </div>
  )
}

export default Landing
