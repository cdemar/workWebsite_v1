import Cal from "@calcom/embed-react";
import Title from "../components/Title"; // Assuming Title component path
import { RiTerminalLine } from "react-icons/ri"; // Assuming react-icons is installed

const BookingPage = () => {
  return (
    <section
      id="booking"
      // min-h-screen allows the page to grow for a footer.
      // flex items-center justify-center centers content vertically if it fits.
      className="relative bg-cyan-800 text-slate-300 min-h-screen flex items-center justify-center"
    >
      <Title title="Book a Consultation" />

      <div
        // This container will hold the content and should take up available space
        className="container mx-auto px-4 md:px-6 py-10 sm:py-12 lg:py-16 relative z-20
                   flex flex-col flex-grow items-center pt-22 sm:pt-16 md:pt-24 lg:pt-32"
      >
        <div
          // This div now creates a single-column layout, stacking items vertically
          className="flex flex-col items-center gap-12 flex-grow w-full"
        >
          {/* Top Section: Text Content */}
          <div className="text-center w-full max-w-3xl px-4">
            <h1 className="text-slate-100 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-2">
              Book Your Free 30-Minute Consultation
            </h1>

            <p className="text-lg md:text-xl text-zinc-300 leading-relaxed">
              Choose a convenient time on the calendar to schedule a direct
              conversation with our experts. We're excited to learn about your
              needs!
            </p>
          </div>

          {/* Bottom Section: Cal.com Embed */}
          <div className="w-full flex justify-center flex-grow items-center">
            <div
              // This div wraps the Cal.com embed and provides styling and controlled overflow
              className="w-full max-w-4xl rounded-xl flex flex-col overflow-y-auto"
              style={{ height: "auto", maxHeight: "min(80vh, 700px)" }}
            >
              <Cal
                namespace="30-min-consultation"
                calLink="abcdemar/30-min-consultation"
                // Cal.com embed itself should take full height and handle its own internal scrolling
                style={{ width: "100%", height: "100%", overflowY: "auto" }}
                config={{ layout: "month_view", hideEventTypeDetails: false }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingPage;
