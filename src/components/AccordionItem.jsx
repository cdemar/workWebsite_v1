import { FaChevronDown } from "react-icons/fa";
import { FaRocket, FaCogs, FaSeedling } from "react-icons/fa";

// Map string names to the actual icon components
const iconMap = {
  FaRocket: FaRocket,
  FaCogs: FaCogs,
  FaSeedling: FaSeedling,
};

const AccordionItem = ({ phase, isOpen, onClick }) => {
  const IconComponent = iconMap[phase.icon];

  return (
    <div className="border-b-2 border-cyan-700">
      {/* The clickable header */}
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left py-6 px-4 md:px-6 focus:outline-none"
      >
        <div className="flex items-center">
          {IconComponent && (
            <IconComponent className="w-8 h-8 mr-4 text-cyan-400" />
          )}
          <h3 className="text-2xl md:text-3xl font-semibold text-slate-50">
            {phase.title}
          </h3>
        </div>
        <FaChevronDown
          className={`w-6 h-6 text-slate-300 transform transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* The collapsible content */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-screen" : "max-h-0"
        }`}
      >
        <div className="p-6 pt-0">
          <p className="text-lg leading-relaxed mb-6">{phase.description}</p>
          <ul className="text-left text-lg space-y-3">
            {phase.services.map((service, index) => (
              <li key={index} className="flex items-start">
                <span className="text-cyan-400 mr-3 mt-1">✓</span>
                <span>{service}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AccordionItem;
