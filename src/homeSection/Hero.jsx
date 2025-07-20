import { Link } from "react-router-dom";
import heroImg from "../assets/code_camping.png";
import { RiTerminalLine } from "react-icons/ri";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative bg-cyan-800 text-slate-300 min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6 pb-10 sm:pb-12 lg:pb-16 pt-22 sm:pt-16 md:pt-24 lg:pt-32 relative z-20">
        <div className="flex flex-col lg:flex-row items-center md:justify-between gap-10 lg:gap-0 xl:gap-6">
          {/* Left Section */}
          <div className="text-center lg:text-left md:w-5/6 lg:w-4/5 xl:w-3/5 2xl:w-full lg:pl-2 xl:px-10">
            <h1 className="text-slate-100 text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-10 flex items-start">
              <RiTerminalLine className="hidden lg:block text-orange-500 font-share-tech mr-2 text-2xl md:text-3xl lg:text-3xl xl:text-4xl mt-1" />{" "}
              <span className="flex-1">
                Your Complete Tech Partner:
                <br className="hidden 2xl:block" /> From Websites to Automation
              </span>
            </h1>

            <h2 className="text-lg md:text-xl lg:text-2xl font-semibold mb-4 flex items-start">
              <RiTerminalLine className="hidden lg:block text-orange-500 font-share-tech mr-2 text-2xl md:text-3xl lg:text-3xl xl:text-4xl mt-1" />{" "}
              <span className="flex-1">
                We handle the technical complexity—professional websites,
                automation, AI chatbots, cybersecurity, and training—so you can
                focus on growing your business.
              </span>
            </h2>

            {/* Call to Action Buttons */}
            <div
              className="flex flex-col sm:flex-row justify-center md:justify-start items-center space-y-4 sm:space-y-0
              sm:space-x-4 md:space-x-10 sm:px-4 xl:px-6 sm:pt-2 lg:pt-5 text-lg md:text-xl"
            >
              <Link
                to="/book-consultation"
                className="btn-orange text-center md:w-1/2"
              >
                Book a <br className="hidden md:block" />
                Consultation
              </Link>
              <Link to="/#contact" className="btn-white text-center md:w-1/2">
                Join our <br className="hidden md:block" />
                Newsletter
              </Link>
            </div>
          </div>

          {/* Right Section: Image */}
          <div className="w-full md:w-5/6 xl:w-2/5 2xl:w-fill flex justify-center lg:justify-end lg:pr-2">
            <img
              src={heroImg}
              alt="Hero Image"
              className="max-w-xs sm:max-w-sm md:max-w-md xl:max-w-lg 2xl:max-w-xl rounded-full lg:rounded-4xl shadow-2xl border-4 border-orange-500 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
