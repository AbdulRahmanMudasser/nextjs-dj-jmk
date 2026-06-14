import { Quote, Star } from "lucide-react";

export default function StudentTestimonials() {
  const testimonials = [
    {
      name: "Emily R.",
      feedback:
        "JMK made my transition to university life so much smoother. The community here feels like family.",
      rating: 5,
      image: "https://i.pravatar.cc/100?img=1",
    },
    {
      name: "James P.",
      feedback:
        "Modern facilities, supportive staff, and the best location near campus. Highly recommended!",
      rating: 4,
      image: "https://i.pravatar.cc/100?img=2",
    },
    {
      name: "Sophia L.",
      feedback:
        "I love the gender-specific housing. It feels safe, comfortable, and perfectly suited for students.",
      rating: 5,
      image: "https://i.pravatar.cc/100?img=3",
    },
  ];

  return (
    <section
      className="py-20 bg-green-50 relative"
      style={{
        backgroundImage:
          "url('https://www.transparenttextures.com/patterns/asfalt-light.png')",
      }}
    >
      {/* Decorative Islamic pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "url('https://i.ibb.co/vwXvBzN/islamic-pattern.png')",

          backgroundRepeat: "repeat",
          backgroundSize: "300px",
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Header */}
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-green-800 mb-3 flex justify-center items-center gap-3">
          <Quote className="h-8 w-8 text-emerald-500" />
          Student Testimonials
        </h2>
        <p className="text-green-700 mb-12 text-lg max-w-2xl mx-auto">
          Hear what our students have to say about their experience at our
          Islamic institute.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl shadow-lg p-8 border border-green-100 
              transform transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Avatar */}
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-20 h-20 rounded-full border-4 border-green-200 mx-auto -mt-16 mb-4 object-cover"
              />

              {/* Feedback */}
              <p className="text-gray-700 mb-6 italic leading-relaxed">
                “{testimonial.feedback}”
              </p>

              {/* Stars */}
              <div className="flex items-center justify-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 text-yellow-400 fill-yellow-400 drop-shadow-sm"
                  />
                ))}
              </div>

              {/* Name */}
              <p className="font-semibold text-green-900 text-lg">
                {testimonial.name}
              </p>

              {/* Hover border effect */}
              <span className="absolute inset-0 border-2 border-transparent group-hover:border-green-400 rounded-2xl transition-all duration-300"></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
