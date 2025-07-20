import ServiceCard from "../components/ServiceCard";
import { serviceData } from "../data/serviceData";

const Service = () => {
  return (
    <section id="service" className="bg-cyan-800 text-slate-300 py-16 md:py-18">
      <div className="container mx-auto px-4 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-50 mb-4">
            Our Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
          {serviceData.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;
