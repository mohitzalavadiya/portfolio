"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experienceData } from "@/lib/data";
import { SectionHeader } from "@/components/section-header";

export function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        
        <SectionHeader 
          badge="Journey"
          title="Professional Experience"
          description="My career path over the last 3 years, building web experiences from agency sites to complex SaaS products."
          centered
        />

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-2 border-border pl-8 md:pl-0 md:border-l-0 md:border-t-0 before:content-[''] md:before:absolute md:before:h-full md:before:w-0.5 md:before:bg-border md:before:left-1/2 md:before:-ml-[1px]">
            
            {experienceData.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.2 }}
                  className={`relative mb-16 flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute -left-[41px] top-0 md:top-1/2 md:-translate-y-1/2 md:left-1/2 md:-ml-[20px] w-10 h-10 rounded-full bg-primary border-4 border-background flex items-center justify-center shadow-lg z-10">
                    <Briefcase className="w-4 h-4 text-white" />
                  </div>

                  {/* Content Box */}
                  <div className={`w-full md:w-[calc(50%-3rem)] ${isEven ? 'md:pl-0 md:pr-12 text-right' : 'md:pr-0 md:pl-12 text-left'}`}>
                    <div className="bg-card border border-border p-8 rounded-3xl shadow-sm hover:shadow-xl hover:border-primary/30 transition-all group">
                      <div className={`flex flex-col mb-4 gap-2 ${isEven ? 'items-end' : 'items-start'}`}>
                        <span className="px-3 py-1 bg-primary/10 rounded-full text-xs font-bold text-primary whitespace-nowrap uppercase tracking-widest">
                          {exp.period}
                        </span>
                        <h3 className="text-2xl font-black text-foreground">{exp.role}</h3>
                        <p className="text-primary font-bold text-lg">{exp.company}</p>
                      </div>
                      
                      <p className="text-muted-foreground mb-6 text-base leading-relaxed">
                        {exp.description}
                      </p>
                      
                      <div className={`flex flex-wrap gap-2 ${isEven ? 'justify-end' : 'justify-start'}`}>
                        {exp.techStack.map(tech => (
                          <span key={tech} className="text-xs font-bold px-3 py-1 bg-muted border border-border rounded-lg text-foreground group-hover:bg-primary/5 group-hover:border-primary/20 transition-colors">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
