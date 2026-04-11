"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Icons } from "@/components/icons";
import Image from "next/image";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[128px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-blue-400/20 rounded-full blur-[128px] -z-10 animate-pulse delay-1000"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 w-full flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-12">
        
        {/* Left Text Content */}
        <div className="flex flex-col items-start w-full lg:w-1/2 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 px-4 py-2 mb-8 border border-primary/20 rounded-full bg-primary/5 backdrop-blur-md"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-sm font-bold text-primary tracking-widest uppercase">
              Available for Freelance & Full-time Roles
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight font-display mb-8 leading-[1.1]"
          >
            Frontend Developer specializing in high-performance <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-500 to-indigo-600">React & Next.js</span> applications.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-xl font-medium"
          >
            I build lightning-fast, highly scalable web solutions that blend premium UI/UX design with robust technical architecture.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-6 mb-12"
          >
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center h-14 px-10 rounded-2xl bg-primary text-primary-foreground font-bold transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary/40 uppercase tracking-widest text-sm"
            >
              Hire Me
            </a>
            <a 
              href="#projects" 
              className="inline-flex items-center justify-center gap-2 h-14 px-10 rounded-2xl bg-background border-2 border-border font-bold transition-all hover:bg-muted uppercase tracking-widest text-sm"
            >
              View Projects
              <ArrowRight size={18} />
            </a>
          </motion.div>

          {/* Trust Signals Stripe */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="w-full flex-wrap flex items-center gap-x-12 gap-y-6 py-8 border-y border-border/50 font-display mb-12"
          >
            <div className="flex flex-col items-start">
              <span className="text-4xl font-black text-foreground tracking-tighter">3+</span>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-muted-foreground mt-1">Years Experience</span>
            </div>
            <div className="flex flex-col items-start">
              <span className="text-4xl font-black text-foreground tracking-tighter">15+</span>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-muted-foreground mt-1">Projects Done</span>
            </div>
            <div className="flex flex-col items-start">
              <span className="text-4xl font-black text-foreground tracking-tighter">100%</span>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-muted-foreground mt-1">Success Rate</span>
            </div>
          </motion.div>

          {/* Socials */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex items-center gap-6 mb-4"
          >
            <p className="text-xs font-black text-muted-foreground uppercase tracking-[0.3em]">Connect</p>
            <div className="w-12 h-px bg-border"></div>
            <div className="flex gap-4">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-muted/50 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-all hover:-translate-y-1 shadow-sm">
                <Icons.Github className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-muted/50 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-all hover:-translate-y-1 shadow-sm">
                <Icons.Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:hello@mohit-dev.com" className="w-12 h-12 rounded-2xl bg-muted/50 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-all hover:-translate-y-1 shadow-sm">
                <Mail size={20} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Graphic/Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hidden lg:flex w-full lg:w-1/2 relative justify-center items-center"
        >
          <div className="relative w-full max-w-[600px] aspect-square">
            {/* Soft decorative glow behind the image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-indigo-500/40 rounded-full blur-[100px] animate-pulse" />
            
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              <div className="w-full h-full relative rounded-[30%_70%_70%_30%/30%_30%_70%_70%] overflow-hidden border-2 border-primary/20 bg-muted/20 backdrop-blur-sm">
                <Image 
                  src="/hero-image.png" 
                  alt="Mohit Frontend Developer"
                  fill
                  priority
                  className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              
              {/* Floating element 1 */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 p-6 bg-card border border-border rounded-3xl shadow-2xl z-20"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-green-500/20 flex items-center justify-center">
                    <Icons.Github className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Git Commits</p>
                    <p className="text-xl font-black text-foreground">1,200+</p>
                  </div>
                </div>
              </motion.div>
              
              {/* Floating element 2 */}
              <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-10 -left-10 p-6 bg-card border border-border rounded-3xl shadow-2xl z-20"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
                    <Icons.Linkedin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Connections</p>
                    <p className="text-xl font-black text-foreground">500+</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
