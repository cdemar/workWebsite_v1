import { testimonialData } from "../data/testimonialData";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles (these are still needed for Swiper's core functionality)
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Keyboard, Pagination, Navigation, Autoplay } from "swiper/modules";

export default function App() {
  return (
    // Changed bg-gray-100 to bg-gray-800 to match your sections
    <section className="py-16 md:py-24 bg-gray-800 text-zinc-300">
      <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-4xl text-center mb-12">
        <h2 className="text-4xl md:text-5xl text-zinc-50 font-bold mb-4">
          What Our Clients Say
        </h2>
      </div>
      <div className="max-w-3xl mx-auto">
        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          keyboard={{
            enabled: true,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          loop={true}
          modules={[Keyboard, Pagination, Navigation, Autoplay]}
          className="w-full h-auto pb-12"
        >
          {testimonialData.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              {/* Testimonial card with white background and darker text for contrast */}
              <div className="flex justify-center items-center p-8 bg-slate-50 rounded-lg shadow-lg min-h-[250px]">
                <div className="max-w-2xl text-center">
                  {/* Quote text now uses a darker gray for readability on white background */}
                  <p className="text-2xl italic text-gray-700 mb-4 leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  {/* Author name uses a darker gray or even orange for emphasis */}
                  <p className="text-lg font-semibold text-gray-800">
                    {/* Or text-orange-400 for accent */}- {testimonial.author}
                  </p>
                  {/* Title uses a softer gray */}
                  <p className="text-md text-gray-500">{testimonial.title}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
