"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experienceData = [
  {
    role: "Senior Frontend Developer",
    company: "TechNova Solutions",
    period: "2024 - Present",
    description: "Leading the frontend architecture for an enterprise SaaS platform. Mentoring junior developers and establishing CI/CD best practices for UI delivery.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand"]
  },
  {
    role: "Frontend Engineer",
    company: "Elevate UX",
    period: "2023 - 2024",
    description: "Developed and maintained highly interactive e-commerce storefronts. Improved Core Web Vitals by 40% through code splitting and image optimization.",
    techStack: ["React", "JavaScript", "SCSS", "Redux Toolkit"]
  },
  {
    role: "Web Developer",
    company: "Creative Studio",
    period: "2022 - 2023",
    description: "Built pixel-perfect landing pages and marketing websites. Integrated CMS solutions and improved SEO metrics for client portfolios.",
    techStack: ["HTML5", "CSS3", "JavaScript", "WordPress"]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 mb-4 border border-border rounded-full bg-background">
            <span className="text-sm font-medium text-primary tracking-wide uppercase">Journey</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black font-display mb-4 tracking-tight">
            Professional Experience
          </h2>
          <p className="text-lg text-muted-foreground">
            My career path over the last 3 years, building web experiences from agency sites to complex SaaS products.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-2 border-border pl-8 md:pl-0 md:border-l-0 md:border-t-0 before:content-[''] md:before:absolute md:before:h-full md:before:w-0.5 md:before:bg-border md:before:left-1/2 md:before:-ml-[1px]">
            
            {experienceData.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.2 }}
                  className={`relative mb-12 flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute -left-[41px] top-0 md:top-1/2 md:-translate-y-1/2 md:left-1/2 md:-ml-[20px] w-10 h-10 rounded-full bg-primary border-4 border-background flex items-center justify-center shadow-sm z-10">
                    <Briefcase className="w-4 h-4 text-white" />
                  </div>

                  {/* Content Box */}
                  <div className={`w-full md:w-[calc(50%-3rem)] ${isEven ? 'md:pl-0 md:pr-12' : 'md:pr-0 md:pl-12'}`}>
                    <div className="bg-card border border-border p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                        <div>
                          <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                          <p className="text-primary font-medium">{exp.company}</p>
                        </div>
                        <span className="px-3 py-1 bg-muted rounded-full text-xs font-medium text-muted-foreground whitespace-nowrap">
                          {exp.period}
                        </span>
                      </div>
                      
                      <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                        {exp.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2">
                        {exp.techStack.map(tech => (
                          <span key={tech} className="text-xs font-medium px-2 py-1 bg-background border border-border rounded-md text-foreground">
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
