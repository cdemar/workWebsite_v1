// components/PricingCard.js
import { Link } from "react-router-dom"; // Import Link from react-router-dom

// Utility function to check if a URL is external
const isExternalLink = (url) => {
  return url.startsWith("http://") || url.startsWith("https://");
};

const PricingCard = ({ title, features, href }) => {
  const commonClasses =
    "rounded-2xl border p-6 shadow-md transition bg-zinc-900 border-orange-700 text-slate-300 hover:scale-105 hover:bg-orange-700 hover:border-orange-500 hover:text-white";

  return (
    <>
      {isExternalLink(href) ? (
        // Render an <a> tag for external links
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer" // Added for security best practices with target="_blank"
          className={commonClasses}
        >
          <h3 className="text-xl md:text-2xl font-semibold text-orange-400 mb-4">
            {title}
          </h3>
          <ul className="text-sm sm:text-base list-disc ml-5 space-y-1">
            {features.map((feature, i) => (
              <li key={i}>{feature}</li>
            ))}
          </ul>
        </a>
      ) : (
        // Render a Link component for internal links
        <Link to={href} className={commonClasses}>
          {/* Apply className directly to the Link */}
          <h3 className="text-xl md:text-2xl font-semibold text-orange-400 mb-4">
            {title}
          </h3>
          <ul className="text-sm sm:text-base list-disc ml-5 space-y-1">
            {features.map((feature, i) => (
              <li key={i}>{feature}</li>
            ))}
          </ul>
        </Link>
      )}
    </>
  );
};

export default PricingCard;
