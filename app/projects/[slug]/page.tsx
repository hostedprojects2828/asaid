import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { projects } from "@/data/projects";
import AnimatedSection from "@/components/AnimatedSection";
import ProjectCard from "@/components/ProjectCard";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = projects
    .filter((p) => p.id !== project.id && p.category === project.category)
    .slice(0, 2);

  const moreProjects = related.length < 2
    ? [...related, ...projects.filter((p) => p.id !== project.id && !related.includes(p)).slice(0, 2 - related.length)]
    : related;

  return (
    <article className="pt-22 md:pt-28">
      {/* Hero image */}
      <div className="relative h-[55vh] md:h-[75vh] overflow-hidden">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 section-padding pb-12">
          <AnimatedSection direction="up" delay={0.2}>
            <p className="text-xs tracking-widest uppercase text-cream/60 mb-3">
              {project.category} · {project.location}
            </p>
            <h1 className="font-serif text-4xl md:text-6xl text-cream font-light">
              {project.title}
            </h1>
          </AnimatedSection>
        </div>
      </div>

      {/* Meta strip */}
      <div className="bg-sand section-padding py-8 grid grid-cols-2 md:grid-cols-4 gap-6 border-b border-cream">
        {[
          { label: "Category", value: project.category },
          { label: "Location", value: project.location },
          { label: "Year", value: project.year },
          { label: "Area", value: project.area },
        ].map(({ label, value }) => (
          <div key={label}>
            <p className="text-xs tracking-widest uppercase text-warmgray mb-1">{label}</p>
            <p className="text-sm text-charcoal">{value}</p>
          </div>
        ))}
      </div>

      {/* Description */}
      <div className="section-padding py-20 md:py-32 grid md:grid-cols-[1fr_2fr] gap-16 max-w-6xl">
        <AnimatedSection direction="left">
          <p className="heading-sm text-clay">Project Overview</p>
          <div className="divider" />
          <div className="flex flex-wrap gap-2 mt-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs tracking-widest uppercase border border-sand px-3 py-1 text-warmgray"
              >
                {tag}
              </span>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection direction="right" delay={0.1}>
          {project.fullDescription.split("\n\n").map((para, i) => (
            <p key={i} className="body-lg mb-6 last:mb-0">
              {para}
            </p>
          ))}
        </AnimatedSection>
      </div>

      {/* Image gallery */}
      <div className="section-padding pb-20 md:pb-32">
        <AnimatedSection>
          <p className="heading-sm text-clay mb-10">Project Gallery</p>
        </AnimatedSection>

        {/* First large image */}
        <AnimatedSection delay={0.1}>
          <div className="relative aspect-video overflow-hidden mb-4">
            <Image
              src={project.images[0]}
              alt={`${project.title} - view 1`}
              fill
              sizes="(max-width: 768px) 100vw, 80vw"
              className="object-cover"
            />
          </div>
        </AnimatedSection>

        {/* Remaining images grid */}
        {project.images.length > 1 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
            {project.images.slice(1).map((img, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={img}
                    alt={`${project.title} - view ${i + 2}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </AnimatedSection>
            ))}
          </div>
        )}
      </div>

      {/* Related projects */}
      {moreProjects.length > 0 && (
        <section className="bg-sand section-padding py-20 md:py-28">
          <AnimatedSection>
            <p className="heading-sm text-clay mb-10">More Projects</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {moreProjects.map((p, i) => (
              <AnimatedSection key={p.id} delay={i * 0.12}>
                <ProjectCard project={p} />
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection delay={0.2} className="mt-14">
            <Link href="/projects" className="btn-primary">
              All Projects
            </Link>
          </AnimatedSection>
        </section>
      )}
    </article>
  );
}
