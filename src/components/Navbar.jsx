import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logoName from "../assets/logo_name.svg";
import logo from "../assets/logo.svg";
import { RiMenu4Fill, RiCloseFill } from "react-icons/ri";

const navLinks = [
  { to: "/#home", id: "home", label: "Home" },
  { to: "/#about", id: "about", label: "About" },
  { to: "/#service", id: "service", label: "Services" },
  { to: "/#blog", id: "blog", label: "Blog" },
  { to: "/#contact", id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");
  const location = useLocation(); // Hook to get current URL info

  // Effect to handle URL changes and initial scroll
  useEffect(() => {
    const { pathname, hash } = location;

    // Logic to set active link based on specific pages (if applicable)
    if (pathname === "/Service" || pathname.startsWith("/Service/")) {
      setActiveLink("service");
    } else if (
      pathname === "/Blog" ||
      pathname.startsWith("/Blog/") ||
      (pathname === "/" && hash === "#newsletter")
    ) {
      setActiveLink("blog");
    } else if (pathname === "/Contact" || pathname === "/book-consultation") {
      setActiveLink("contact");
    } else {
      // Otherwise (on the homepage), use the hash to set the active link.
      // Remove the '#' before setting activeLink
      setActiveLink(hash ? hash.substring(1) : "home");
    }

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
          // When a section enters the viewport, set its ID as the active link
          setActiveLink(entry.target.id);
        }
      });
    }, observerOptions);

    // Observe each section on the page
    navLinks.forEach((link) => {
      const element = document.getElementById(link.id);
      if (element) {
        observer.observe(element);
      }
    });

    // Clean up the observer when the component unmounts
    return () => {
      navLinks.forEach((link) => {
        const element = document.getElementById(link.id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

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
              key={link.id}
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
                key={link.id}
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
