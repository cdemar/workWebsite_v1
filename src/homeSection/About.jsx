const About = () => {
  return (
    <section id="about" className="bg-gray-800 text-zinc-300 py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl xl:max-w-5xl mx-auto text-center">
          {/* Section Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-50 mb-8">
            Adept.
            <br className="sm:hidden" /> Benevolent.
            <br className="sm:hidden" /> Committed.
          </h2>
          {/* Main About Me Content - Broken into paragraphs for readability */}
          <p className="text-lg md:text-xl leading-relaxed mb-6">
            Most startups face the same tech dilemma: you need professional
            technology to compete, but you can't afford enterprise-level
            solutions or hire a full development team.
          </p>
          <p className="text-lg md:text-xl leading-relaxed mb-6">
            That's why we created ABC DEMAR as the{" "}
            <strong className="text-orange-400">complete tech partner</strong>{" "}
            for growing startups. Whether you need a professional website to
            launch, Python automation to streamline operations, or cybersecurity
            audits to protect your data, we provide{" "}
            <strong className="text-orange-400">
              enterprise-quality solutions
            </strong>{" "}
            at startup-friendly terms.
          </p>
          <p className="text-lg md:text-xl leading-relaxed mb-6">
            We{" "}
            <strong className="text-orange-400">
              start where you are and grow with you
            </strong>
            . Many of our partnerships begin with front-end development,
            providing you with a professional web presence that can scale. As
            your startup grows, we're ready to add automation, AI features,
            security protocols, or even train your team to handle technical
            tasks in-house.
          </p>
          <p className="text-lg md:text-xl leading-relaxed mb-6">
            Our{" "}
            <strong className="text-orange-400">
              'start simple, scale smart'
            </strong>{" "}
            philosophy means you get clean, professional technology that evolves
            with your business, eliminating technical headaches so you can{" "}
            <strong className="text-orange-400">
              focus on what matters most
            </strong>
            : building and growing your startup.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
