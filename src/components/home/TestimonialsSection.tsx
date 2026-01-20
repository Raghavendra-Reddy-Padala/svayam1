import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Wedding Celebration",
    content: "Our wedding at Svayam was nothing short of magical. The banquet hall was breathtaking, and the staff went above and beyond to make our special day perfect. Every guest was impressed by the royal treatment.",
    rating: 5,
  },
  {
    id: 2,
    name: "Rajesh Mehta",
    role: "Business Traveler",
    content: "As a frequent business traveler, I've stayed at many hotels, but Svayam stands out. The rooms are impeccably maintained, the service is prompt, and the restaurant serves the best biryani I've ever had.",
    rating: 5,
  },
  {
    id: 3,
    name: "Anita & Vikram",
    role: "Anniversary Stay",
    content: "We celebrated our 25th anniversary at Svayam and it exceeded all expectations. The attention to detail, from the rose petals to the candlelit dinner, made it truly memorable. Thank you, Svayam!",
    rating: 5,
  },
  {
    id: 4,
    name: "Corporate Team",
    role: "Annual Conference",
    content: "We hosted our annual conference at Svayam and the experience was exceptional. The event team was professional, the AV setup was perfect, and the catering received rave reviews from all attendees.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="section-padding bg-cream relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
            Testimonials
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-secondary mt-4 mb-6">
            Words from Our Guests
          </h2>
          <div className="divider-gold mb-6" />
          <p className="text-muted-foreground font-body">
            The true measure of our hospitality lies in the experiences of our cherished guests.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bg-card p-8 rounded-sm shadow-card relative group hover:shadow-elegant transition-shadow duration-500"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-gold/20" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground font-body leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-gold to-gold-light rounded-full flex items-center justify-center text-secondary font-display text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-display text-secondary text-lg">
                    {testimonial.name}
                  </p>
                  <p className="text-muted-foreground font-body text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
