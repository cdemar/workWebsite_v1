import { Link } from "react-router-dom";
import {
  FaRobot,
  FaRegCommentDots,
  FaCode,
  FaShieldAlt,
  FaGraduationCap,
} from "react-icons/fa";

const ServiceCard = ({ service }) => {
  const IconComponent = {
    FaRobot: FaRobot,
    FaRegCommentDots: FaRegCommentDots,
    FaCode: FaCode,
    FaShieldAlt: FaShieldAlt,
    FaGraduationCap: FaGraduationCap,
  }[service.icon];

  return (
    <div className="bg-gray-700 text-zinc-100 p-8 rounded-lg shadow-xl flex flex-col h-full items-center text-center hover:scale-105">
      {IconComponent && <IconComponent className="w-12 h-12 mb-4" />}
      <h3 className="text-2xl md:text-3xl font-semibold mb-4">
        {service.title}
      </h3>
      <p className="text-lg leading-relaxed flex-grow mb-4">
        {service.tagline}
      </p>
      <Link to={`/Service/#${service.link}`} className="btn-green">
        {service.cta}
      </Link>
    </div>
  );
};

export default ServiceCard;
