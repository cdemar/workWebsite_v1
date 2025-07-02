import ServicesCard from "../components/ServicesCard";
import { serviceData } from "../data/serviceData";

const ServicePage = () => {
  return (
    <div className="bg-cyan-800 text-slate-300 font-inter px-6 pb-2.5 lg:pb-5 xl:pb-8 pt-10 sm:pt-14 lg:pt-20 xl:pt-10">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12 mt-12 xl:mt-30">
          <p className="text-sm md:test-base lg:text-lg font-share-tech text-orange-600 tracking-widest uppercase">
            Byte-sized Content
          </p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-orange-500">
            Services & Packages
          </h1>
          <p className="sm:text-lg md:text-xl lg:text-2xl text-slate-200 max-w-3xl mx-auto mt-4">
            Choose from clearly defined, value-driven services—whether you're a
            business, team, or individual.
          </p>
        </div>

        {serviceData.map((section, i) => (
          <section
            className="mb-17 lg:mb-10 pt-2.5 lg:pt-10"
            id={section.id}
            key={i}
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-100 mb-2 text-center">
              {section.title}
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl italic text-slate-300 mb-6 text-center">
              {section.tagline}
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.offerings.map((pkg, idx) => (
                <ServicesCard
                  key={idx}
                  title={pkg.title}
                  features={pkg.features}
                  href={pkg.cta}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default ServicePage;
