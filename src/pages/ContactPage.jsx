import { useForm, ValidationError } from "@formspree/react";
import Title from "../components/Title";

const ContactPage = () => {
  const [state, handleSubmit] = useForm(
    import.meta.env.VITE_FORMSPREE_EMAIL_ME,
  );
  // Success state: display a thank you message
  if (state.succeeded) {
    return (
      <section
        id="contact"
        className="bg-cyan-800 text-slate-300 h-screen mb-[-5rem] sm:mb-[-4rem] overflow-hidden flex items-center"
      >
        <Title title="Contact Us" />
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Message Sent!
            </h2>
            <p className="text-2xl font-bold text-orange-500 mb-6">
              Thanks for your message! We'll get back to you soon.
            </p>
            <p className="text-lg md:text-xl text-zinc-300 leading-relaxed font-semibold">
              I appreciate you reaching out.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div
      id="contact"
      className="bg-cyan-800 text-slate-300 h-screen mb-[-5rem] sm:mb-[-4rem] overflow-hidden flex items-center"
    >
      <Title title="Contact Page" />
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          {/* Section Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-50 mb-8">
            Get in Touch
          </h2>

          {/* Introductory Message */}
          <p className="text-lg md:text-xl text-zinc-300 leading-relaxed mb-4">
            Have an opportunity, a project idea, or just want to connect? I'm
            always eager to discuss how my passion for secure, empathetic
            software development can add value.
          </p>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-6 text-left"
          >
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-bold mb-2">
                Name
              </label>
              <input
                id="name"
                type="text"
                name="name" // The 'name' attribute is crucial for Formspree
                className="w-full px-4 py-3 rounded-md bg-slate-200 border border-zinc-600 focus:outline-none focus:ring-3 focus:ring-orange-500 text-black"
                required
              />
              <ValidationError
                prefix="Name"
                field="name"
                errors={state.errors}
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-bold mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email" // The 'name' attribute is crucial for Formspree
                className="w-full px-4 py-3 rounded-md bg-slate-200 border border-zinc-600 focus:outline-none focus:ring-3 focus:ring-orange-500 text-black"
                required
              />
              <ValidationError
                prefix="Email"
                field="email"
                errors={state.errors}
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* Message Field */}
            <div>
              <label htmlFor="message" className="block text-sm font-bold">
                Message
              </label>
              <textarea
                id="message"
                name="message" // The 'name' attribute is crucial for Formspree
                rows="5"
                className="w-full px-4 py-3 rounded-md bg-slate-200 border border-zinc-600 focus:outline-none focus:ring-3 focus:ring-orange-500 text-black"
                required
              ></textarea>
              <ValidationError
                prefix="Message"
                field="message"
                errors={state.errors}
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={state.submitting}
              className="btn-orange font-semibold text-lg self-auto mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {state.submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
