"use client";

import { motion } from "framer-motion";
import { Code2, Zap, Target, Laptop } from "lucide-react";
import { cn } from "@/lib/utils";

const strengths = [
  {
    icon: <Code2 className="w-6 h-6 text-primary" />,
    title: "Clean Architecture",
    description: "Building scalable, maintainable architectures using modern design patterns and modular components."
  },
  {
    icon: <Zap className="w-6 h-6 text-primary" />,
    title: "Performance First",
    description: "Optimizing load times, reducing bundle sizes, and ensuring smooth 60fps animations."
  },
  {
    icon: <Target className="w-6 h-6 text-primary" />,
    title: "Problem Solving",
    description: "Translating complex business requirements into elegant and intuitive technical solutions."
  },
  {
    icon: <Laptop className="w-6 h-6 text-primary" />,
    title: "Pixel Perfect UI",
    description: "Extreme attention to detail, matching Figma designs closely with accessible HTML/CSS."
  }
];

export function About() {
  return (
    <section id="about" className="py-24 relative bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:w-1/2"
          >
            <div className="inline-block px-3 py-1 mb-4 border border-border rounded-full bg-background">
              <span className="text-sm font-medium text-primary tracking-wide uppercase">About Me</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black font-display mb-6 tracking-tight">
              3 Years of Shaping Digital Experiences
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                I am a passionate software engineer specializing in frontend development. Since starting my journey 3 years ago, my focus has been on building scalable Next.js and React applications that not only look beautiful but perform flawlessly.
              </p>
              <p>
                Currently, I help startups and businesses transform their ideas into SaaS-level user interfaces, delivering modular, well-architected frontends that developers love to maintain and users love to interact with.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="border-l-2 border-primary pl-4">
                <p className="text-4xl font-black font-display text-foreground">3+</p>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mt-1">Years Exp</p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <p className="text-4xl font-black font-display text-foreground">50+</p>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mt-1">Projects Done</p>
              </div>
            </div>
          </motion.div>

          {/* Strengths Grid */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {strengths.map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-card border border-border p-6 rounded-2xl shadow-sm hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4  group-hover:text-primary-foreground transition-colors">
                  <div className="group-hover:text-white transition-colors">{item.icon}</div>
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
