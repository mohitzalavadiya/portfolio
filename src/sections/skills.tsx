"use client";

import { motion } from "framer-motion";

const skillsData = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "JavaScript (ES6+)", level: 95 },
      { name: "TypeScript", level: 85 },
      { name: "Redux / Zustand", level: 80 },
    ]
  },
  {
    category: "Styling & UI",
    skills: [
      { name: "Tailwind CSS", level: 95 },
      { name: "CSS / SCSS", level: 90 },
      { name: "Framer Motion", level: 75 },
      { name: "Shadcn UI", level: 90 },
      { name: "Figma (Design/Handoff)", level: 70 },
    ]
  },
  {
    category: "Tools & Others",
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "REST APIs / GraphQL", level: 85 },
      { name: "Vercel / Netlify", level: 85 },
      { name: "Jest / React Testing Lib", level: 70 },
      { name: "Webpack / Vite", level: 80 },
    ]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 mb-4 border border-border rounded-full bg-muted/50">
            <span className="text-sm font-medium text-primary tracking-wide uppercase">My Expertise</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black font-display mb-4 tracking-tight">
            Tools & Technologies
          </h2>
          <p className="text-lg text-muted-foreground">
            A comprehensive list of my technical skills, focusing on the modern JavaScript ecosystem and UI engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillsData.map((category, idx) => (
            <motion.div 
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-card border border-border rounded-2xl p-8 shadow-sm"
            >
              <h3 className="text-2xl font-bold mb-6 font-display text-foreground border-b border-border pb-4 w-full">
                {category.category}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-foreground">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                        className="h-full bg-primary rounded-full relative"
                      >
                        <div className="absolute top-0 right-0 bottom-0 w-10 bg-white/20 blur-[2px]"></div>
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
