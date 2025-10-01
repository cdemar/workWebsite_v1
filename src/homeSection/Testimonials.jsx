import { testimonialData } from "../data/testimonialData";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles (these are still needed for Swiper's core functionality)
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Keyboard, Pagination, Navigation, Autoplay } from "swiper/modules";

const Testimonials = () => {
  return (
    <section className="bg-cyan-800 pb-16">
      <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-4xl text-center mb-12">
        <h2 className="text-4xl md:text-5xl text-slate-50 font-bold mb-4">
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
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          modules={[Keyboard, Pagination, Navigation, Autoplay]}
          className="w-full h-auto pb-12"
        >
          {testimonialData.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <div className="flex justify-center items-center p-8 bg-gray-700 rounded-lg shadow-lg min-h-[250px] mx-4">
                <div className="max-w-2xl text-center">
                  <p className="text-2xl italic mb-4 text-slate-50 leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <p className="text-lg font-semibold text-orange-500">
                    - {testimonial.author}
                  </p>
                  <p className="text-md text-slate-300">{testimonial.title}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
