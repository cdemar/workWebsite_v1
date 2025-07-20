import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logoName from "../assets/logo_name.svg";
import logo from "../assets/logo.svg";
import { RiMenu4Fill, RiCloseFill } from "react-icons/ri";

const navLinks = [
  { to: "/#home", id: "home", label: "Home" }, // Ensure id is present for homepage sections
  { to: "/#about", id: "about", label: "About" },
  { to: "/#service", id: "service", label: "Services" },
  { to: "/#contact", id: "contact", label: "Contact" },
  { to: "/blog", id: "blog", label: "Blog" }, // Added 'id: "blog"'
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");
  const location = useLocation();

  // Effect to handle URL changes and initial scroll
  useEffect(() => {
    const { pathname, hash } = location;

    // --- Revised Logic for setting activeLink ---
    if (pathname === "/blog" || pathname.startsWith("/blog/")) {
      setActiveLink("blog");
    } else if (pathname === "/service" || pathname.startsWith("/service/")) {
      setActiveLink("service");
    } else if (pathname === "/contact" || pathname === "/book-consultation") {
      setActiveLink("contact");
    } else if (pathname === "/") {
      // Only apply hash logic if on the root path (homepage)
      setActiveLink(hash ? hash.substring(1) : "home");
    } else {
      // Fallback for any other unexpected paths, perhaps set no active link or a default
      setActiveLink("");
    }
    // --- End Revised Logic ---

    // If there's a hash in the URL, scroll to that element.
    if (hash) {
      const id = hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [location]);

  // New useEffect for Intersection Observer
  useEffect(() => {
    const observerOptions = {
      root: null, // viewport as the root
      rootMargin: "0px",
      threshold: 0.5, // Trigger when 50% of the section is visible
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Only update if we are on the homepage (pathname is '/')
          // This prevents the observer from interfering when on dedicated pages like /blog
          if (location.pathname === "/") {
            setActiveLink(entry.target.id);
          }
        }
      });
    }, observerOptions);

    // Observe each section on the page
    // Only observe sections that have an 'id' property (i.e., homepage sections)
    navLinks.forEach((link) => {
      if (link.id && link.to.startsWith("/#")) {
        // Only observe hash links on homepage
        const element = document.getElementById(link.id);
        if (element) {
          observer.observe(element);
        }
      }
    });

    // Clean up the observer when the component unmounts
    return () => {
      navLinks.forEach((link) => {
        if (link.id && link.to.startsWith("/#")) {
          const element = document.getElementById(link.id);
          if (element) {
            observer.unobserve(element);
          }
        }
      });
    };
  }, [location.pathname]); // Re-run observer effect if pathname changes

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-emerald-900/90 text-zinc-300 font-inter">
      <div className="container mx-auto flex items-center justify-between h-18 sm:h-20 lg:h-28 px-6 sm:px-10 md:px-16 lg:px-8">
        <Link to="/#home" className="md:text-2xl font-bold tracking-wide">
          <img
            src={logoName}
            className="hidden lg:block bg-gray-50 h-20 w-auto rounded-2xl"
            alt="Cory DeMar"
          />
          <img
            src={logo}
            className="lg:hidden bg-gray-50 h-15 sm:h-16 w-auto rounded-2xl"
            alt="Cory DeMar"
          />
        </Link>

        <nav className="hidden lg:flex bg-gray-800 rounded-full p-1.5 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.id || link.label} // Use link.id if available, otherwise link.label as fallback key
              to={link.to}
              onClick={handleLinkClick}
              className={`block px-6 py-2 rounded-full font-semibold transition-colors duration-200 ${
                activeLink === link.id
                  ? "bg-zinc-300 text-gray-900 hover:bg-zinc-200"
                  : "hover:text-zinc-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link to="/Contact" className="btn-orange hidden lg:block">
          Contact Us
        </Link>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden text-zinc-300 text-3xl focus:outline-none"
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <RiCloseFill /> : <RiMenu4Fill />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-emerald-800 py-4 mt-2 rounded-lg shadow-xl">
          <div className="container mx-auto px-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.id || link.label} // Use link.id if available, otherwise link.label as fallback key
                to={link.to}
                onClick={handleLinkClick}
                className={`block py-2 text-center font-semibold text-zinc-200 rounded-lg ${
                  activeLink === link.id
                    ? "bg-emerald-700"
                    : "hover:bg-emerald-700"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/Contact"
              onClick={handleLinkClick}
              className="block py-2 text-center font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
