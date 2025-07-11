const Newsletter = () => {
  return (
    <section
      id="newsletter"
      className="bg-gray-800 text-zinc-300 pb-16 md:pb-18 pt-8 md:pt-9"
    >
      <div className="mt-20 text-center">
        <h2 className="text-3xl font-bold text-zinc-50 mb-4">
          Stay Up-to-Date!
        </h2>
        <p className="text-zinc-400 mb-6">
          Subscribe to our newsletter for the latest insights and updates.
        </p>
        {/* Formspree Newsletter Form */}
        <form
          action={import.meta.env.VITE_FORMSPREE_NEWS_LETTER}
          method="POST"
          className="max-w-md mx-auto flex"
        >
          <input
            type="email"
            name="email" // <-- Important: Formspree reads the 'name' attribute
            placeholder="Your email address"
            className="flex-grow p-2 sm:p-3 rounded-l-md bg-gray-700 border border-gray-600 text-zinc-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
            required // Makes the email field mandatory
          />
          {/* Optional: Add a honeypot field for basic spam protection */}
          <input type="text" name="_gotcha" style={{ display: "none" }} />

          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-2 sm:px-6 rounded-r-md transition duration-300"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
