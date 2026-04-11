"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import Image from "next/image";
import { testimonialsData } from "@/lib/data";
import { SectionHeader } from "@/components/section-header";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 md:px-6">
        
        <SectionHeader 
          badge="Feedback"
          title="Client Testimonials"
          description="Don't just take my word for it. Here's what people I've worked with have to say about my work."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-card border border-border rounded-3xl p-8 shadow-sm flex flex-col h-full hover:shadow-xl hover:border-primary/20 transition-all group"
            >
              <Quote className="w-12 h-12 text-primary/10 mb-6 group-hover:text-primary/20 transition-colors" />
              
              <div className="flex items-center gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-foreground leading-relaxed flex-grow mb-10 italic text-lg font-medium">
                "{review.content}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto p-4 bg-muted/30 rounded-2xl border border-border/50">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-primary/20 shadow-inner">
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
                  <p className="text-sm text-primary font-bold uppercase tracking-wider">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
