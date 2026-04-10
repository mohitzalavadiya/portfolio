"use client";

import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Icons } from "@/components/icons";
import Image from "next/image";
import Link from "next/link";
import { projectsData } from "@/lib/data";

export function Projects() {
  return (
    <section id="projects" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 mb-4 border border-border rounded-full bg-muted/50">
            <span className="text-sm font-medium text-primary tracking-wide uppercase">Portfolio & Case Studies</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black font-display mb-4 tracking-tight">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground">
            A selection of my recent work, showcasing complex problem-solving, UI/UX architecture, and measurable results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Image Container */}
              <Link href={`/projects/${project.slug}`} className="relative h-64 overflow-hidden bg-muted block">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                <Image 
                  src={project.image} 
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>
              
              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                <Link href={`/projects/${project.slug}`}>
                  <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                </Link>
                <p className="text-muted-foreground mb-6 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.techStack.map(tech => (
                    <span key={tech} className="text-xs font-medium px-2 py-1 bg-muted rounded-md text-muted-foreground">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between pt-4 mt-auto border-t border-border/50">
                  <div className="flex items-center gap-4">
                    <a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Icons.Github className="w-4 h-4" />
                      Code
                    </a>
                  </div>
                  <Link 
                    href={`/projects/${project.slug}`}
                    className="flex items-center gap-1 text-sm font-bold text-primary group-hover:translate-x-1 transition-transform"
                  >
                    Case Study <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
