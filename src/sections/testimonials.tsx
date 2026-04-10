"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import Image from "next/image";

const testimonialsData = [
  {
    name: "Sarah Jenkins",
    role: "Product Manager at TechFlow",
    content: "Mohit completely transformed our frontend architecture. His attention to detail and deep understanding of Next.js helped us reduce load times by over 40%. A true professional who delivers on his promises.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    rating: 5
  },
  {
    name: "David Chen",
    role: "Founder, StartupX",
    content: "Working with Mohit was an absolute pleasure. He didn't just write code; he actively contributed to our product discussions and improved our UI/UX immensely. The final product exceeded our expectations.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    rating: 5
  },
  {
    name: "Emily Rodriguez",
    role: "Lead Designer at Creative Duo",
    content: "As a designer, it's rare to find developers who actually care about pixel perfection. Mohit nailed every single interaction and animation I designed. His implementation of Framer Motion is top-notch.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 mb-4 border border-border rounded-full bg-muted/50">
            <span className="text-sm font-medium text-primary tracking-wide uppercase">Feedback</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black font-display mb-4 tracking-tight">
            Client Testimonials
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take my word for it. Here's what people I've worked with have to say about my work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-card border border-border rounded-2xl p-8 shadow-sm flex flex-col h-full hover:shadow-lg transition-shadow"
            >
              <Quote className="w-10 h-10 text-primary/20 mb-6" />
              
              <div className="flex items-center gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-foreground leading-relaxed flex-grow mb-8 italic text-lg">
                "{review.content}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-primary/20">
                  <Image 
                    src={review.avatar} 
                    alt={review.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg">{review.name}</h4>
                  <p className="text-sm text-primary font-medium">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
