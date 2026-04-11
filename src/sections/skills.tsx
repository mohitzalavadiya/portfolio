"use client";

import { motion } from "framer-motion";
import { skillsData } from "@/lib/data";
import { SectionHeader } from "@/components/section-header";

export function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 md:px-6">
        
        <SectionHeader 
          badge="My Expertise"
          title="Tools & Technologies"
          description="A comprehensive list of my technical skills, focusing on the modern JavaScript ecosystem and UI engineering."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillsData.map((category, idx) => (
            <motion.div 
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-card border border-border rounded-3xl p-8 shadow-sm hover:border-primary/50 transition-colors group"
            >
              <h3 className="text-2xl font-bold mb-8 font-display text-foreground border-b border-border pb-4 w-full">
                {category.category}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-foreground">{skill.name}</span>
                      <span className="text-sm font-medium text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                        className="h-full bg-primary rounded-full relative"
                      >
                        <div className="absolute top-0 right-0 bottom-0 w-12 bg-white/30 blur-[2px] animate-pulse"></div>
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
