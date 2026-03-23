"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import AnimatedSection from "@/components/AnimatedSection";

const categories = ["All", "Residential", "Cultural", "Hospitality", "Commercial", "Heritage"];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-22 md:pt-28">
      {/* Page header */}
      <section className="section-padding py-20 border-b border-sand">
        <AnimatedSection>
          <p className="heading-sm text-clay mb-4">Our Work</p>
          <h1 className="heading-lg text-charcoal max-w-xl">
            Projects
          </h1>
          <p className="body-lg mt-4 max-w-2xl">
            A curated selection of residential, cultural, hospitality, and commercial projects across Kerala — each one a unique response to place and programme.
          </p>
        </AnimatedSection>
      </section>

      {/* Filter bar */}
      <section className="section-padding py-8 border-b border-sand sticky top-[4.5rem] md:top-22 bg-cream/95 backdrop-blur-sm z-40">
        <div className="flex gap-6 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs tracking-widest uppercase whitespace-nowrap transition-colors duration-200 pb-1 border-b ${
                activeCategory === cat
                  ? "text-charcoal border-clay"
                  : "text-warmgray border-transparent hover:text-charcoal"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="section-padding py-16 md:py-24">
        {filtered.length === 0 ? (
          <p className="text-warmgray text-sm">No projects in this category yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filtered.map((project, i) => (
              <AnimatedSection key={project.id} delay={(i % 3) * 0.1}>
                <ProjectCard project={project} priority={i < 3} />
              </AnimatedSection>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
