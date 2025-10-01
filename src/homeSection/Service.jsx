import { useState } from "react";
import AccordionItem from "../components/AccordionItem";
import { serviceData } from "../data/serviceData";

const Service = () => {
  // State to track the currently open accordion item's ID
  const [openPhaseId, setOpenPhaseId] = useState(1); // Default to Phase 1 being open

  const handleToggle = (id) => {
    // If the clicked item is already open, close it. Otherwise, open the clicked item.
    setOpenPhaseId(openPhaseId === id ? null : id);
  };

  return (
    <section id="service" className="bg-cyan-800 text-slate-300 py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-50 mb-4">
            How We Partner With You
          </h2>
          <p className="text-xl md:text-2xl text-slate-300">
            From a simple launch to a scalable business, we provide the
            technical partnership you need at every stage.
          </p>
        </div>

        <div className="max-w-5xl mx-auto bg-gray-700 rounded-lg shadow-xl">
          {serviceData.map((phase) => (
            <AccordionItem
              key={phase.id}
              phase={phase}
              isOpen={openPhaseId === phase.id}
              onClick={() => handleToggle(phase.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;
