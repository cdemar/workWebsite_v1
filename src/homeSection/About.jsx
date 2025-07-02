const About = () => {
  return (
    <section id="about" className="bg-gray-800 text-zinc-300 py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Section Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-50 mb-8">
            Approcable. Expert. Curious.
          </h2>

          {/* Main About Me Content - Broken into paragraphs for readability */}
          <p className="text-lg md:text-xl leading-relaxed mb-6">
            At ABCDEMAR, we are a{" "}
            <strong className="text-orange-400">mission-driven team</strong>{" "}
            deeply passionate about the power of{" "}
            <strong className="text-orange-400">code and community</strong>. We
            understand that navigating the world of technology can often feel
            overwhelming, and we believe it shouldn't be.
          </p>
          <p className="text-lg md:text-xl leading-relaxed mb-6">
            Whether you need a{" "}
            <strong className="text-orange-400">single, powerful script</strong>{" "}
            to automate a tedious task or a{" "}
            <strong className="text-orange-400">
              comprehensive subscription retainer
            </strong>{" "}
            for ongoing development and strategic tech guidance, our core
            promise is to{" "}
            <strong className="text-orange-400">demystify tech</strong>. We take
            complex problems, break them down, and translate them into clear,
            actionable solutions, ensuring you always understand the 'how' and
            the 'why.'
          </p>
          <p className="text-lg md:text-xl leading-relaxed mb-6">
            This approach empowers you to{" "}
            <strong className="text-orange-400">
              eliminate manual work, save valuable time
            </strong>
            , and ultimately{" "}
            <strong className="text-orange-400">
              focus on what matters most
            </strong>{" "}
            – driving your core business forward with confidence, free from
            technical headaches.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
