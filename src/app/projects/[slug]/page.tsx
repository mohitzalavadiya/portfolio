import { getProjectBySlug, projectsData } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Activity, Target, Lightbulb, Pickaxe } from "lucide-react";
import { Icons } from "@/components/icons";
import { Metadata } from "next";

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await params;
  const project = getProjectBySlug(p.slug);
  if (!project) return { title: "Project Not Found" };
  
  return {
    title: `${project.title} | Case Study | Mohit Frontend Developer`,
    description: project.overview,
  };
}

export default async function ProjectCaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const p = await params;
  const project = getProjectBySlug(p.slug);
  
  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        
        <Link href="/#projects" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 font-medium">
          <ArrowLeft size={18} />
          Back to Portfolio
        </Link>
        
        {/* Header Header */}
        <div className="mb-12">
          <div className="inline-block px-3 py-1 mb-4 border border-border rounded-full bg-primary/10 text-primary">
            <span className="text-sm font-semibold tracking-wide uppercase">Case Study</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black font-display tracking-tight mb-6">
            {project.title}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl">
            {project.overview}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 mb-16">
          <a target="_blank" rel="noreferrer" href={project.liveUrl} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors shadow-sm hover:shadow-md">
            View Live Site <ExternalLink size={18} />
          </a>
          <a target="_blank" rel="noreferrer" href={project.githubUrl} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary text-secondary-foreground font-medium border border-border hover:bg-muted transition-colors">
            <Icons.Github className="w-[18px] h-[18px]" /> View Source Code
          </a>
        </div>

        {/* Hero Image */}
        <div className="relative w-full aspect-video rounded-3xl overflow-hidden mb-20 border border-border shadow-2xl">
          <Image 
            src={project.image} 
            alt={project.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
        </div>

        {/* Content Structure */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Main Column */}
          <div className="md:col-span-2 space-y-16">
            
            <section>
              <h2 className="text-3xl font-bold flex items-center gap-3 mb-6 font-display">
                <Target className="text-red-500" /> The Problem
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {project.problem}
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold flex items-center gap-3 mb-6 font-display">
                <Lightbulb className="text-yellow-500" /> The Solution
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {project.solution}
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold flex items-center gap-3 mb-6 font-display">
                <Pickaxe className="text-blue-500" /> Key Features
              </h2>
              <ul className="space-y-4">
                {project.keyFeatures.map((feature, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-1 pb-0.5">
                      ✓
                    </div>
                    <span className="text-lg text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold flex items-center gap-3 mb-6 font-display">
                <Activity className="text-green-500" /> Measurable Results
              </h2>
              <div className="bg-card border border-border rounded-2xl p-8">
                <ul className="space-y-6">
                  {project.results.map((result, i) => (
                    <li key={i} className="flex items-start gap-4 border-b border-border/50 pb-6 last:border-0 last:pb-0">
                      <span className="text-2xl font-black text-primary">0{i+1}</span>
                      <span className="text-lg font-medium tracking-tight text-foreground">{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="space-y-10">
            <div className="bg-muted/30 rounded-2xl p-8 border border-border">
              <h3 className="text-xl font-bold mb-6 font-display">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map(tech => (
                  <span key={tech} className="text-sm font-medium px-3 py-1.5 bg-background border border-border rounded-lg text-foreground shadow-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-primary/10 to-blue-500/10 rounded-2xl p-8 border border-primary/20 text-center">
              <h3 className="text-xl font-bold mb-4">Want something similar?</h3>
              <p className="text-muted-foreground mb-6 text-sm">
                I'm currently available for freelance projects. Let's discuss how I can help bring your vision to life.
              </p>
              <Link href="/#contact" className="inline-block w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25">
                Start a Conversation
              </Link>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
