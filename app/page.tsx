"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import AnimatedSection from "@/components/AnimatedSection";

const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

const stats = [
  { value: "12+", label: "Years of practice" },
  { value: "80+", label: "Projects completed" },
  { value: "6", label: "Design awards" },
  { value: "100%", label: "Client satisfaction" },
];

export default function HomePage() {
  return (
    <>
      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="relative h-screen min-h-[600px] flex items-end overflow-hidden">
        {/* Background image */}
        <Image
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=90"
          alt="ASAID Architects featured project"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />

        {/* Hero content */}
        <div className="relative z-10 section-padding pb-20 md:pb-28 w-full">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <p className="text-xs tracking-widest uppercase text-cream/60 mb-4">
              Est. 2012 · Thrissur, Kerala
            </p>
            <h1 className="heading-xl text-cream max-w-4xl text-balance">
              Architecture that honours the land
            </h1>
            <p className="mt-6 text-lg text-cream/70 max-w-xl leading-relaxed">
              We design spaces rooted in Kerala's climate, culture, and craft — where tradition and contemporary sensibility meet with quiet confidence.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/projects" className="btn-secondary">
                View Projects
              </Link>
              <Link href="/about" className="text-cream/70 text-sm tracking-widest uppercase flex items-center gap-3 hover:text-cream transition-colors duration-300 pt-4">
                Our Story
                <span className="block h-px w-6 bg-current" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 right-8 md:right-20 flex flex-col items-center gap-3"
        >
          <span className="text-xs tracking-widest uppercase text-cream/50 rotate-90 origin-center -translate-x-3">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-px h-10 bg-cream/30"
          />
        </motion.div>
      </section>

      {/* ─── Intro / Philosophy ───────────────────────────────── */}
      <section className="section-padding py-28 md:py-40">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <p className="heading-sm text-clay mb-6">Philosophy</p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="heading-lg text-charcoal leading-tight max-w-3xl">
              We believe a building is successful when it belongs — to its place, its people, and its time.
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div className="divider mt-8" />
            <p className="body-lg mt-6 max-w-2xl">
              ASAID Architects brings together a deep respect for Kerala's architectural heritage and an openness to contemporary ideas. Each project begins with careful listening — to the site, the client, and the community — before pen is ever set to paper.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── Stats ────────────────────────────────────────────── */}
      <section className="bg-sand">
        <div className="section-padding py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map(({ value, label }, i) => (
            <AnimatedSection key={label} delay={i * 0.1}>
              <p className="font-serif text-4xl md:text-5xl font-light text-charcoal">{value}</p>
              <p className="text-xs tracking-widest uppercase text-warmgray mt-2">{label}</p>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ─── Featured Projects ────────────────────────────────── */}
      <section className="section-padding py-28 md:py-40">
        <AnimatedSection className="flex items-end justify-between mb-14 gap-6 flex-wrap">
          <div>
            <p className="heading-sm text-clay mb-3">Selected Work</p>
            <h2 className="heading-lg text-charcoal">Featured Projects</h2>
          </div>
          <Link href="/projects" className="btn-primary shrink-0">
            All Projects
          </Link>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {featuredProjects.map((project, i) => (
            <AnimatedSection key={project.id} delay={i * 0.12}>
              <ProjectCard project={project} priority={i === 0} />
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ─── Image break ──────────────────────────────────────── */}
      <section className="relative h-[50vh] min-h-[320px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1920&q=80"
          alt="Backwater resort at sunset"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/40" />
        <AnimatedSection
          direction="none"
          className="absolute inset-0 flex items-center justify-center text-center"
        >
          <div className="section-padding">
            <p className="text-cream/70 text-sm tracking-widest uppercase mb-4">
              Built with Kerala
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-cream font-light max-w-2xl mx-auto">
              "Every stone, every beam, every shadow — chosen with intention."
            </h2>
          </div>
        </AnimatedSection>
      </section>

      {/* ─── Services teaser ──────────────────────────────────── */}
      <section className="section-padding py-28 md:py-40">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <AnimatedSection direction="left">
            <p className="heading-sm text-clay mb-4">What We Do</p>
            <h2 className="heading-lg text-charcoal mb-6">
              Full-service architectural practice
            </h2>
            <p className="body-md mb-8">
              From initial concept to final construction oversight, our studio manages every aspect of the design process — ensuring coherence, craft, and quality at every stage.
            </p>
            <ul className="space-y-4">
              {[
                "Architectural Design",
                "Interior Architecture",
                "Heritage Conservation",
                "Landscape & Site Planning",
                "Sustainable Design Consulting",
              ].map((service) => (
                <li
                  key={service}
                  className="flex items-center gap-4 text-sm text-charcoal"
                >
                  <span className="block w-6 h-px bg-clay shrink-0" />
                  {service}
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn-primary mt-10 inline-block">
              About the Studio
            </Link>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=900&q=80"
                alt="Studio workspace"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────────── */}
      <section className="bg-charcoal section-padding py-24 text-center">
        <AnimatedSection direction="none">
          <p className="heading-sm text-cream/40 mb-6">Start a Conversation</p>
          <h2 className="font-serif text-4xl md:text-5xl text-cream font-light max-w-2xl mx-auto">
            Have a project in mind?
          </h2>
          <p className="mt-6 text-cream/60 max-w-md mx-auto text-base leading-relaxed">
            We'd love to hear about your vision. Reach out and let's explore what's possible together.
          </p>
          <Link href="/contact" className="btn-secondary mt-10 inline-block">
            Get in Touch
          </Link>
        </AnimatedSection>
      </section>
    </>
  );
}
