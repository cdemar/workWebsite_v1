import React, { useState, useEffect } from "react"; // Import useState and useEffect
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import BlogPage from "./pages/BlogPage";
import Blog from "./pages/Blog";
import ContactPage from "./pages/ContactPage";
import LoadingPage from "./components/LoadingPage"; // Import your LoadingPage component
import BookingPage from "./pages/BookingPage";
import TagManager from "react-gtm-module";
import NotFoundPage from "./components/NotFoundPage";

function App() {
  const [isLoading, setIsLoading] = useState(true); // State to control loading display

  useEffect(() => {
    // Simulate initial global data fetching or app initialization.
    // This is where you'd put logic for things that need to load once
    // before any page content is displayed, e.g., user authentication status,
    // global configuration, or fetching a small amount of critical data.

    const gtmId = import.meta.env.VITE_GTM_ID; // Use environment variable or a placeholder

    const tagManagerArgs = {
      gtmId: gtmId,
    };
    TagManager.initialize(tagManagerArgs);

    const initializeApp = async () => {
      try {
        // Simulate a network request or heavy computation
        await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulates 2 seconds of loading

        // Once your global data is fetched or initialization is complete,
        // set isLoading to false.
        setIsLoading(false);
      } catch (error) {
        console.error("Failed to initialize app:", error);
        // Even if there's an error, you might want to stop loading
        // and potentially display an error message or fallback content.
        setIsLoading(false);
      }
    };

    initializeApp();
  }, []); // The empty dependency array ensures this effect runs only once on mount

  // Conditionally render the LoadingPage or the main application content
  if (isLoading) {
    // If you want the loading page to cover the entire screen,
    // even over the Navbar/Footer, you would return <LoadingPage /> directly here.
    // However, given your structure, it's common to show Navbar/Footer always.
    return <LoadingPage />; // This will show the loading page fullscreen
  }

  return (
    <Router>
      {/* Navbar and Footer are outside the isLoading check,
          meaning they will always be visible, even during the initial loading phase.
          If you want them to appear *after* loading, move them inside the conditional render. */}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/book-consultation" element={<BookingPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<Blog />} />

        {/* You can also add a catch-all route for 404 pages */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
