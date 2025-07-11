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
        <div className="flex flex-col lg:flex-row items-center md:justify-between gap-12">
          {/* Left Section */}
          <div className="text-center lg:text-left md:w-5/6 lg:w-4/5 xl:w-2/3 lg:pl-2 xl:px-10">
            <p className="text-orange-500 font-share-tech text-base md:text-lg lg:text-xl mb-2">
              <RiTerminalLine className="inline-block align-middle mr-2 text-2xl md:text-3xl lg:text-4xl" />
              Hello World! We want to help you
            </p>

            <h1 className="text-slate-100 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-2">
              Achieve More: Eliminate Barriers and Focus on What Matters
            </h1>

            <p className="font-share-tech text-orange-500 text-base md:text-lg lg:text-xl mb-4">
              <RiTerminalLine className="inline-block align-middle mr-2 text-2xl md:text-3xl lg:text-4xl" />
              We'll help your company
            </p>

            <h2 className="block text-xl md:text-2xl lg:text-3xl font-semibold mb-4">
              Streamline operations by eliminating manual work and tech
              hurdles—so you can focus on your mission and grow.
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
              <Link
                to="/#newsletter"
                className="btn-white text-center md:w-1/2"
              >
                Join our <br className="hidden md:block" />
                Newsletter
              </Link>
            </div>
          </div>

          {/* Right Section: Image */}
          <div className="w-full md:w-5/6 xl:w-1/3 flex justify-center lg:justify-end lg:pr-2">
            <img
              src={heroImg}
              alt="Hero Image"
              className="max-w-xs sm:max-w-sm md:max-w-md lg:max-w-md 2xl:max-w-lg rounded-full lg:rounded-4xl shadow-2xl border-4 border-orange-500 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
