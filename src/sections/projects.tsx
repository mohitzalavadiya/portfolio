"use client";

import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Icons } from "@/components/icons";
import Image from "next/image";
import Link from "next/link";
import { projectsData } from "@/lib/data";
import { SectionHeader } from "@/components/section-header";

export function Projects() {
  return (
    <section id="projects" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 md:px-6">
        
        <SectionHeader 
          badge="Portfolio & Case Studies"
          title="Featured Projects"
          description="A selection of my recent work, showcasing complex problem-solving, UI/UX architecture, and measurable results."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projectsData.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-card border border-border rounded-[2.5rem] overflow-hidden hover:shadow-2xl hover:border-primary/20 transition-all duration-500 flex flex-col h-full"
            >
              {/* Image Container */}
              <Link href={`/projects/${project.slug}`} className="relative h-72 overflow-hidden bg-muted block">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors z-10" />
                <Image 
                  src={project.image} 
                  alt={project.title}
                  fill
                  priority={idx < 2}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Tech Badges on Image */}
                <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-500">
                  {project.techStack.slice(0, 3).map(tech => (
                    <span key={tech} className="text-xs font-bold px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white">
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
              
              {/* Content */}
              <div className="p-10 flex flex-col flex-grow">
                <Link href={`/projects/${project.slug}`}>
                  <h3 className="text-3xl font-black mb-4 text-foreground group-hover:text-primary transition-colors font-display tracking-tight">
                    {project.title}
                  </h3>
                </Link>
                <p className="text-muted-foreground mb-8 line-clamp-2 text-lg leading-relaxed font-medium">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between pt-6 mt-auto border-t border-border/50">
                  <div className="flex items-center gap-6">
                    <a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm font-bold text-foreground hover:text-primary transition-colors uppercase tracking-widest"
                    >
                      <ExternalLink size={18} />
                      Live
                    </a>
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors uppercase tracking-widest"
                    >
                      <Icons.Github className="w-[18px] h-[18px]" />
                      Code
                    </a>
                  </div>
                  <Link 
                    href={`/projects/${project.slug}`}
                    className="flex items-center gap-2 text-primary font-black group-hover:translate-x-1 transition-transform uppercase tracking-widest text-sm"
                  >
                    Details <ArrowRight size={20} />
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
