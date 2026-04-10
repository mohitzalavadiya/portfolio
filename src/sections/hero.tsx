"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function Hero() {

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] -z-10 mix-blend-multiply dark:mix-blend-screen opacity-50"></div>
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-blue-400/20 rounded-full blur-[96px] -z-10 mix-blend-multiply dark:mix-blend-screen opacity-50"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 xl:gap-16">
        
        {/* Left Text Content */}
        <div className="flex flex-col items-start w-full lg:w-1/2 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-3 py-1 mb-6 border border-border rounded-full bg-muted/50 backdrop-blur-sm"
          >
            <span className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Available for Freelance & Full-time Roles
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight font-display mb-4 leading-tight"
          >
            Frontend Developer specializing in high-performance <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">React & Next.js</span> applications.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl"
          >
            I build lightning-fast, highly scalable web solutions that blend premium UI/UX design with robust technical architecture to drive actual business value.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 mb-10"
          >
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-primary text-primary-foreground font-medium transition-transform hover:scale-105 hover:shadow-lg hover:shadow-primary/25"
            >
              Hire Me
            </a>
            <a 
              href="mailto:hello@mohit-dev.com" 
              className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-secondary text-secondary-foreground font-medium transition-all hover:bg-secondary/80 border border-border hover:border-muted-foreground/30"
            >
              Book a Call
            </a>
            <a 
              href="#projects" 
              className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-background border border-border font-medium transition-all hover:bg-muted"
            >
              View Projects
              <ArrowRight size={18} />
            </a>
          </motion.div>

          {/* Trust Signals Stripe */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="w-full flex-wrap flex items-center justify-between gap-6 py-6 border-y border-border/50 text-sm md:text-base font-semibold text-muted-foreground mb-8"
          >
            <div className="flex flex-col items-start gap-1">
              <span className="text-2xl font-black text-foreground">3+</span>
              <span className="text-xs uppercase tracking-wider">Years Experience</span>
            </div>
            <div className="w-px h-10 bg-border hidden sm:block"></div>
            <div className="flex flex-col items-start gap-1">
              <span className="text-2xl font-black text-foreground">15+</span>
              <span className="text-xs uppercase tracking-wider">Projects Completed</span>
            </div>
            <div className="w-px h-10 bg-border hidden sm:block"></div>
            <div className="flex flex-col items-start gap-1">
              <span className="text-2xl font-black text-foreground">100%</span>
              <span className="text-xs uppercase tracking-wider">Client Satisfaction</span>
            </div>
          </motion.div>

          {/* Socials */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex items-center gap-4"
          >
            <p className="text-sm font-medium text-muted-foreground mr-2 uppercase tracking-wider">Connect</p>
            <div className="w-12 h-px bg-border"></div>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
              <Icons.Github className="w-[18px] h-[18px]" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
              <Icons.Linkedin className="w-[18px] h-[18px]" />
            </a>
            <a href="mailto:hello@mohit-dev.com" className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
              <Mail size={18} />
            </a>
          </motion.div>
        </div>

        {/* Right Graphic/Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden lg:flex w-full lg:w-1/2 relative justify-center items-center"
        >
          <div className="relative w-full max-w-[600px] aspect-square">
            {/* Soft decorative glow behind the image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-purple-400/30 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] blur-3xl animate-[spin_8s_linear_infinite]" />
            
            {/* The Image */}
            <Image 
              src="/hero-image.png" 
              alt="Developer Portfolio Illustration"
              fill
              priority
              className="object-contain drop-shadow-2xl z-10"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
