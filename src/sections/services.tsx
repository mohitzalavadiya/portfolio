"use client";

import { motion } from "framer-motion";
import { LayoutTemplate, Code, Gauge, CheckCircle2, ArrowRight } from "lucide-react";
import { servicesData } from "@/lib/data";
import { SectionHeader } from "@/components/section-header";

const IconMap = {
  LayoutTemplate: <LayoutTemplate className="w-8 h-8 text-primary" />,
  Code: <Code className="w-8 h-8 text-primary" />,
  Gauge: <Gauge className="w-8 h-8 text-primary" />,
};

export function Services() {
  return (
    <section id="services" className="py-24 relative bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        
        <SectionHeader 
          badge="Freelance Services"
          title="How I can help you"
          description="I partner with ambitious brands and founders to build scalable digital products that prioritize user experience and performance."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesData.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-card flex flex-col border border-border rounded-3xl p-8 lg:p-10 hover:border-primary/50 transition-colors shadow-sm hover:shadow-xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
              
              <div className="flex justify-between items-start mb-8">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                  {IconMap[service.iconName]}
                </div>
                <div className="text-right">
                  <span className="text-sm text-muted-foreground font-medium uppercase tracking-wider block mb-1">Starting at</span>
                  <span className="text-3xl font-black text-primary font-display">{service.price}</span>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
                {service.description}
              </p>

              <div className="flex-grow">
                <ul className="space-y-4 mb-10">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3 text-muted-foreground font-semibold">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <a 
                href={`mailto:hello@mohit-dev.com?subject=Inquiry: ${service.title}`}
                className="inline-flex items-center justify-center gap-2 w-full py-5 rounded-2xl bg-background border-2 border-border font-bold hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 shadow-sm"
              >
                Get a Quote <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
