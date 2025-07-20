import { Link } from "react-router-dom";

const ContactNews = () => {
  return (
    <section
      id="contact"
      className="relative bg-gray-800 text-zinc-300 py-16 md:py-20 lg:py-24 overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6 relative z-20">
        <div className="flex flex-col lg:flex-row items-stretch md:justify-between gap-10 lg:gap-0 xl:gap-12">
          {/* Contact Section (Left/Top) */}
          <div className="text-center lg:text-left md:w-full lg:w-1/2 xl:w-[45%]">
            <h1 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl text-zinc-50 font-extrabold leading-tight mb-4 lg:mb-6">
              Ready to Eliminate Manual Work?
            </h1>

            <p className="font-share-tech text-lg lg:text-xl mb-6 lg:mb-8">
              Book your free 30-minute strategy call now. Or reach out directly.
            </p>

            {/* Call to Action (CTA) Button & Contact Info */}
            <div className="flex flex-col justify-center lg:justify-start items-center space-y-4 lg:space-y-0 lg:space-x-0">
              <div className="mt-5 pb-5 lg:pb-10">
                <Link
                  to="/book-consultation"
                  className="btn-orange text-lg md:text-xl py-3 px-6"
                >
                  Book a Free Consultation
                </Link>
              </div>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <p className="text-lg">
                  Email Us:{" "}
                  <a
                    href="mailto:abcd.demar@gmail.com"
                    className="text-orange-400 hover:text-orange-600 font-semibold text-lg mt-auto inline-block"
                  >
                    abcd.demar@gmail.com
                  </a>
                </p>

                <p className="text-lg">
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

          {/* Horizontal Separator Line (Visible on small/medium screens, hidden on large) */}
          {/* This line appears when sections are stacked */}
          <div className="lg:hidden w-full h-px bg-gray-200 my-10 mx-auto"></div>

          {/* Vertical Separator Line (Hidden on small/medium, visible on large screens) */}
          {/* This line appears when sections are side-by-side */}
          <div className="hidden lg:block w-px bg-gray-200 mx-8 xl:mx-12"></div>

          {/* Newsletter Section (Right/Bottom) */}
          <div className="text-center lg:text-left md:w-full lg:w-1/2 xl:w-[45%]">
            <h2 className="text-3xl md:text-4xl lg:text-3xl xl:text-4xl font-bold text-zinc-50 mb-4 lg:mb-6">
              Stay Up-to-Date!
            </h2>
            <p className="text-lg lg:text-xl mb-6 lg:mb-8">
              Subscribe to our newsletter for the latest insights and updates.
            </p>
            {/* Formspree Newsletter Form */}
            <form
              action={import.meta.env.VITE_FORMSPREE_NEWS_LETTER}
              method="POST"
              className="max-w-md mx-auto flex lg:mx-0"
            >
              <input
                type="email"
                name="email"
                placeholder="Your email address"
                className="w-full p-3 rounded-l-md bg-gray-700 border border-gray-600 text-zinc-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
              <input type="text" name="_gotcha" style={{ display: "none" }} />

              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-r-md transition duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactNews;
