import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative bg-cyan-800 text-slate-300 flex items-center justify-center overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6 py-20 relative z-20">
        <div className="items-center md:justify-between gap-12">
          {/* Left Section */}
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl text-slate-50 font-extrabold leading-tight mb-2">
              Ready to Eliminate Manual Work?
            </h1>

            <p className="font-share-tech text-base lg:text-lg mb-4">
              Book your free 30 min strategy call now. Or reach out directly.
            </p>

            {/* Call to Action Buttons */}
            <div className="flex flex-col lg:flex-row justify-center items-center space-y-4 lg:space-y-0 lg:space-x-4 lg:text-lg">
              <div className="mt-5">
                <Link to="/book-consultation" className="btn-orange">
                  Book a Free Consultation
                </Link>
              </div>
              <div className="mt-5 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <p>
                  Email Us:{" "}
                  <a
                    href="mailto:abcd.demar@gmail.com"
                    className="text-orange-400 hover:text-orange-600 font-semibold text-lg mt-auto inline-block"
                  >
                    abcd.demar@gmail.com
                  </a>
                </p>

                <p>
                  Call us:{" "}
                  <a
                    href="tel:+14087537847"
                    className="text-orange-400 hover:text-orange-600 font-semibold text-lg mt-auto inline-block"
                  >
                    (408) 753-7847
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
