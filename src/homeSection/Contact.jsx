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
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4 text-lg md:text-xl">
              <div className="mt-5">
                <a
                  href="https://cal.com/abcdemar/30-min-consultation"
                  className="btn-orange"
                >
                  Book a Free Consultation
                </a>
              </div>
              <div className="mt-5 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                {" "}
                {/* Added a new div for email/phone to maintain spacing */}
                <a href="mailto:your-email@example.com" className="btn-white">
                  {/* Replace with your email */}
                  Email Us
                </a>
                {/*<a href="tel:+12345678901" className="btn-white">
                  Call Us
                </a> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
