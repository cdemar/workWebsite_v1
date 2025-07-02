const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="bg-gray-800 text-slate-300 p-8 rounded-lg shadow-md flex flex-col h-full justify-between">
      {/* Group top content (image, author, title) */}
      <div className="text-center min-h-55">
        <div className="w-24 h-24 mx-auto mb-4">
          <img
            src={testimonial.image}
            alt={testimonial.author}
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        <h3 className="text-slate-100 text-xl font-semibold mb-3">
          {testimonial.author}
        </h3>
        <h4 className="text-lg font-light mb-3">{testimonial.title}</h4>
      </div>

      <p className="text-lg italic leading-relaxed flex-grow text-center min-h-58">
        "{testimonial.quote}"
      </p>
    </div>
  );
};

export default TestimonialCard;
