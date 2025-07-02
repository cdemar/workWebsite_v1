// src/components/Footer.jsx
import React from "react";
// Import icons if you want to use them for social media links
import { FaGithub, FaLinkedin } from "react-icons/fa"; // Make sure you have react-icons installed

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-emerald-900/90 text-zinc-300 font-inter h-20 sm:h-16 flex items-center">
      <div
        className="container mx-auto flex flex-col sm:flex-row items-center justify-evenly sm:justify-between text-center
         px-6 sm:px-10 md:px-16 lg:px-8 gap-2 sm:gap-0"
      >
        {/* Copyright Information */}
        <p className="text-sm">
          &copy; {currentYear} ABCDEMAR. All rights reserved.
        </p>

        {/* Social Media Links */}
        <div className="flex space-x-8">
          <a
            href="https://github.com/cdemar"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-orange-500 transition-colors duration-300"
            aria-label="GitHub Profile"
          >
            <FaGithub className="text-2xl text-zinc-200 hover:text-zinc-50" />
          </a>
          <a
            href="https://linkedin.com/in/cdemar/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 hover:text-orange-500 transition-colors duration-300"
            aria-label="LinkedIn Profile"
          >
            <FaLinkedin className="text-2xl text-zinc-200 hover:text-zinc-50" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
