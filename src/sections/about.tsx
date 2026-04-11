"use client";

import { motion } from "framer-motion";
import { Code2, Zap, Target, Laptop } from "lucide-react";
import { strengthsData } from "@/lib/data";

const IconMap = {
  Code2: <Code2 className="w-6 h-6 text-primary" />,
  Zap: <Zap className="w-6 h-6 text-primary" />,
  Target: <Target className="w-6 h-6 text-primary" />,
  Laptop: <Laptop className="w-6 h-6 text-primary" />,
};

export function About() {
  return (
    <section id="about" className="py-24 relative bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2"
          >
            <div className="inline-block px-4 py-1.5 mb-6 border border-primary/20 rounded-full bg-primary/5 backdrop-blur-sm">
              <span className="text-sm font-bold text-primary tracking-widest uppercase">About Me</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-display mb-8 tracking-tight leading-tight">
              3 Years of Shaping Digital Experiences
            </h2>
            <div className="space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
              <p>
                I am a passionate software engineer specializing in frontend development. Since starting my journey 3 years ago, my focus has been on building scalable Next.js and React applications that not only look beautiful but perform flawlessly.
              </p>
              <p>
                Currently, I help startups and businesses transform their ideas into SaaS-level user interfaces, delivering modular, well-architected frontends that developers love to maintain and users love to interact with.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-8">
              <div className="border-l-4 border-primary pl-6">
                <p className="text-5xl font-black font-display text-foreground tracking-tighter">3+</p>
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-2">Years Exp</p>
              </div>
              <div className="border-l-4 border-primary pl-6">
                <p className="text-5xl font-black font-display text-foreground tracking-tighter">50+</p>
                <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-2">Projects Done</p>
              </div>
            </div>
          </motion.div>

          {/* Strengths Grid */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {strengthsData.map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-card border border-border p-8 rounded-3xl shadow-sm hover:shadow-xl hover:border-primary/30 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -z-10 group-hover:bg-primary/10 transition-colors"></div>
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {IconMap[item.iconName]}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-foreground font-display">{item.title}</h3>
                <p className="text-base text-muted-foreground leading-relaxed font-medium">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
