"use client";

import Image from "next/image";
import Link from "next/link";
import { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

export default function ProjectCard({ project, priority = false }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <article>
        {/* Image container */}
        <div className="relative overflow-hidden bg-sand aspect-[4/3]">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={priority}
            className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors duration-500" />
          {/* Category badge */}
          <span className="absolute top-4 left-4 text-xs tracking-widest uppercase bg-cream/90 text-charcoal px-3 py-1">
            {project.category}
          </span>
        </div>

        {/* Content */}
        <div className="pt-5 pb-2">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-xl font-light text-charcoal group-hover:text-earth transition-colors duration-300">
              {project.title}
            </h3>
            <span className="text-xs text-warmgray shrink-0">{project.year}</span>
          </div>
          <p className="text-xs tracking-wider text-warmgray mt-1">{project.location}</p>
          <p className="mt-3 text-sm leading-relaxed text-warmgray line-clamp-2">
            {project.description}
          </p>
          <span className="inline-flex items-center gap-2 mt-4 text-xs tracking-widest uppercase text-charcoal group-hover:gap-3 transition-all duration-300">
            View Project
            <svg
              className="w-4 h-px bg-charcoal flex-shrink-0 transition-all duration-300 group-hover:w-6"
              aria-hidden="true"
            />
          </span>
        </div>
      </article>
    </Link>
  );
}
