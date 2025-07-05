import { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";
import {
  FaRobot,
  FaRegCommentDots,
  FaCode,
  FaShieldAlt,
  FaGraduationCap,
  // Add other icons if you use them in serviceData, e.g., FaInfoCircle
} from "react-icons/fa";

const ServiceCard = ({ service }) => {
  const IconComponent = {
    FaRobot: FaRobot,
    FaRegCommentDots: FaRegCommentDots,
    FaCode: FaCode,
    FaShieldAlt: FaShieldAlt,
    FaGraduationCap: FaGraduationCap,
    // Map any new icons here
  }[service.icon];

  // Initialize Cal.com embed for this specific service
  useEffect(() => {
    // Only proceed if calLink and calNamespace are present, as expected
    if (service.calLink && service.calNamespace) {
      (async function () {
        const cal = await getCalApi({ namespace: service.calNamespace });
        cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
      })();
    }
  }, [service.calLink, service.calNamespace]); // Re-run if these props change

  return (
    <div className="bg-gray-700 text-zinc-100 p-8 rounded-lg shadow-xl flex flex-col h-full items-center text-center hover:scale-105">
      {IconComponent && <IconComponent className="w-12 h-12 mb-4" />}
      <h3 className="text-2xl md:text-3xl font-semibold mb-4">
        {service.title}
      </h3>
      <p className="text-lg leading-relaxed flex-grow mb-4">
        {service.tagline}
      </p>
      {/* Since all services in your data now have calLink, we can directly render the button */}
      <button
        data-cal-namespace={service.calNamespace}
        data-cal-link={service.calLink}
        data-cal-config='{"layout":"month_view"}' // Ensure this config is what you want
        className="btn-green" // Apply your existing button styles
      >
        {service.cta}
      </button>
    </div>
  );
};

export default ServiceCard;
