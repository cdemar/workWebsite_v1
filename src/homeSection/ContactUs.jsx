import React, { useEffect } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { getCalApi } from "@calcom/embed-react";

const ContactUs = () => {
  // 1. Initialize the useForm hook for the contact form
  const [state, handleSubmit] = useForm(
    import.meta.env.VITE_FORMSPREE_CONTACT_FORM,
  );

  // 2. Use useEffect to load the Cal.com embed script
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "consultation" });
      cal("ui", {
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  return (
    <section
      id="contact"
      className="relative bg-gray-800 text-zinc-300 py-16 md:py-20 lg:py-24 overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6 relative z-20">
        <div className="flex flex-col lg:flex-row items-stretch md:justify-between gap-10 lg:gap-0 xl:gap-12">
          {/* Left Section: Contact Info */}
          <div className="text-center lg:text-left md:w-full lg:w-1/2 xl:w-[45%] flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl text-zinc-50 font-extrabold leading-tight mb-4 lg:mb-6">
              Ready to Eliminate Manual Work?
            </h1>
            <p className="font-share-tech text-lg lg:text-xl mb-6 lg:mb-8">
              Book your free strategy call now. Or reach out directly.
            </p>
            {/* Call to Action (CTA) Button & Contact Info */}
            <div className="flex flex-col justify-center lg:justify-start items-center space-y-4 lg:space-y-0 lg:space-x-0">
              <div className="mt-5 pb-5 lg:pb-10">
                {/* Updated Button to use Cal.com embed */}
                <button
                  data-cal-namespace="consultation"
                  data-cal-link="abcdemar/consultation"
                  data-cal-config='{"layout":"month_view"}'
                  className="btn-orange text-lg md:text-xl py-3 px-6"
                >
                  Book a Free Consultation
                </button>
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
          {/* Separator Lines for responsive layout */}
          <div className="lg:hidden w-full h-px bg-gray-600 my-10 mx-auto"></div>
          <div className="hidden lg:block w-px bg-gray-600 mx-8 xl:mx-12"></div>
          {/* Right Section: Form */}
          <div className="md:w-full lg:w-1/2 xl:w-[45%] flex items-center">
            {/* 3. Check for success state and show a thank you message */}
            {state.succeeded ? (
              <div className="text-center w-full">
                <h2 className="text-3xl font-bold mb-4">
                  Thanks for reaching out!
                </h2>
                <p className="text-lg">We'll get back to you soon.</p>
              </div>
            ) : (
              // If not succeeded, show the form
              <form onSubmit={handleSubmit} className="space-y-6 w-full">
                {/* Name Fields */}
                <div>
                  <label
                    htmlFor="first-name"
                    className="block text-sm font-medium mb-1"
                  >
                    Name (required)
                  </label>
                  <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                    <input
                      type="text"
                      name="first-name"
                      id="first-name"
                      placeholder="First Name"
                      className="block w-full px-4 py-3 rounded-md bg-gray-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500"
                      required
                    />
                    <input
                      type="text"
                      name="last-name"
                      id="last-name"
                      placeholder="Last Name"
                      className="block w-full px-4 py-3 rounded-md bg-gray-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500"
                      required
                    />
                  </div>
                </div>
                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-1"
                  >
                    Email (required)
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your.email@example.com"
                    className="block w-full px-4 py-3 rounded-md bg-gray-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500"
                    required
                  />
                  {/* 6. Add validation error for the email field */}
                  <ValidationError
                    prefix="Email"
                    field="email"
                    errors={state.errors}
                    className="text-red-500 mt-2 text-sm"
                  />
                </div>
                {/* Message Field */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-1"
                  >
                    Message (required)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="How can we help?"
                    className="block w-full px-4 py-3 rounded-md bg-gray-700 border border-transparent focus:outline-none focus:ring-2 focus:ring-orange-500"
                    required
                  ></textarea>
                  {/* 6. Add validation error for the message field */}
                  <ValidationError
                    prefix="Message"
                    field="message"
                    errors={state.errors}
                    className="text-red-500 mt-2 text-sm"
                  />
                </div>
                {/* Checkbox */}
                <div className="flex items-center">
                  <input
                    id="news-updates"
                    name="news-updates"
                    type="checkbox"
                    className="h-4 w-4 text-orange-400 focus:ring-orange-500 border-gray-600 rounded bg-gray-700"
                  />
                  <label htmlFor="news-updates" className="ml-2 block text-sm">
                    Sign up for news and updates
                  </label>
                </div>
                {/* Submit Button */}
                <div className="flex justify-center lg:justify-start">
                  <button
                    type="submit"
                    disabled={state.submitting} // 5. Disable the button during submission
                    className="w-auto flex justify-center py-3 px-8 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-orange-500 disabled:bg-orange-400 disabled:cursor-not-allowed"
                  >
                    Submit
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
