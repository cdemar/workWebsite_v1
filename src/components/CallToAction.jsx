import { Link } from "react-router-dom";

const CallToAction = () => {
  return (
    <section className="bg-orange-700 py-16 px-4 sm:px-6 lg:px-8 text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-white text-4xl sm:text-5xl font-bold mb-4 leading-tight">
          Ready to eliminate manual work?
        </h2>
        <p className="text-white text-lg sm:text-xl mb-8 opacity-90">
          Let's discuss how our solutions can streamline your operations and
          free up your valuable time.
        </p>

        <Link to="/book-consultation" className="btn-white">
          Get your Free Consultation
        </Link>
      </div>
    </section>
  );
};

export default CallToAction;
