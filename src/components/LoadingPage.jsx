import React from "react";

/**
 * A minimal loading page component for React applications.
 * Displays a simple "Loading..." message centered on a dark background.
 * Uses Tailwind CSS for styling.
 */
const LoadingPage = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-zinc-300">
      <div className="flex flex-col items-center space-y-2">
        {/* Minimal Loading Text */}
        <p className="text-5xl font-light text-zinc-300 animate-pulse">
          Loading...
        </p>
      </div>
    </div>
  );
};

export default LoadingPage;
