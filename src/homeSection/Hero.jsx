import React, { useEffect } from "react";
import heroImg from "../assets/code_camping.png";
import { RiTerminalLine } from "react-icons/ri";
import { getCalApi } from "@calcom/embed-react";

const Hero = () => {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "consultation" });
      cal("ui", {
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  return (
    <section
      id="home"
      className="relative bg-cyan-800 text-slate-300 min-h-screen flex items-center justify-center overflow-hidden py-20"
    >
      <div className="container mx-auto max-w-7xl px-4 md:px-6 relative z-20">
        <div className="flex flex-col lg:flex-row items-center md:justify-between gap-10 lg:gap-16 xl:gap-20">
          {/* Left Section */}
          <div className="text-center lg:text-left md:w-full lg:w-1/2 flex flex-col items-center lg:items-start">
            <h1 className="text-slate-100 text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-6 flex items-start">
              <RiTerminalLine className="hidden lg:block text-orange-500 mr-2 text-2xl md:text-3xl lg:text-4xl mt-1" />
              <span className="flex-1">
                Your On-Demand Tech Co-pilot: From Websites to Automation.
              </span>
            </h1>

            <h2 className="text-lg md:text-xl lg:text-2xl font-semibold mb-8 flex items-start">
              <RiTerminalLine className="hidden lg:block text-orange-500 mr-2 text-2xl md:text-3xl lg:text-4xl mt-1" />
              <span className="flex-1">
                We manage your foundational technology—from your website to your
                security—so you can focus on what matters most: your business.
              </span>
            </h2>

            {/* Call to Action Buttons */}
            <div className="flex justify-center lg:justify-start">
              <button
                data-cal-namespace="consultation"
                data-cal-link="abcdemar/consultation"
                data-cal-config='{"layout":"month_view"}'
                className="btn-orange w-auto px-10 py-3 lg:px-12 lg:py-4 md:w-auto font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Book a Consultation
              </button>
            </div>
          </div>

          {/* Right Section: Image */}
          <div className="w-full md:w-5/6 lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative p-2.5">
              <div className="absolute inset-0rounded-[4rem]"></div>
              <img
                src={heroImg}
                alt="Hero Image"
                className="max-w-xs sm:max-w-sm md:max-w-md xl:max-w-lg 2xl:max-w-xl rounded-[4rem] shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
