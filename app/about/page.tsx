import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "ASAID Architects — our philosophy, our team, and our commitment to sustainable, contextual design in Kerala.",
};

const team = [
  {
    name: "Ar. Advaith Sreedev",
    role: "Founder, CEO",
    bio: "Advaith founded ASAID in 2012 after a decade in practice in Mumbai and Singapore. He holds a Master's in Architecture from the Academy of Architecture, Mumbai, and is deeply committed to the revival of Kerala's vernacular building traditions.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    name: "Sreelakshmi Menon",
    role: "Design Director",
    bio: "Sreelakshmi leads the design studio with a focus on materiality and craft. Her work has been recognized by the Indian Institute of Architects and featured in leading architectural publications.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
  },
  {
    name: "Kiran Pillai",
    role: "Associate — Heritage & Conservation",
    bio: "A conservation architect with a passion for Kerala's temple architecture and traditional building systems, Kiran leads our heritage and restoration projects.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
  },
  {
    name: "Meera Thomas",
    role: "Associate — Sustainability",
    bio: "Meera brings a rigorous, data-informed approach to sustainable design. She holds a certification in LEED and GRIHA and guides our studio's environmental strategy.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  },
];

const values = [
  {
    title: "Rooted in Place",
    body:
      "We believe architecture must emerge from its context — the climate, the land, the culture, and the community. We work closely with local craftspeople and source materials responsibly.",
  },
  {
    title: "Economy of Means",
    body:
      "We seek the simplest, most elegant solution to every design problem. Restraint and precision, not complexity and spectacle, are the qualities we strive for.",
  },
  {
    title: "Enduring Over Fashionable",
    body:
      "We design for the long term. Buildings should age beautifully and serve their occupants for generations. Trend-chasing is the enemy of good architecture.",
  },
  {
    title: "Sustainability as Practice",
    body:
      "Environmental responsibility is not a feature we add — it is woven into every decision, from site orientation and passive cooling strategies to material sourcing and waste management.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-22 md:pt-28">
      {/* Header */}
      <section className="section-padding py-20 border-b border-sand grid md:grid-cols-2 gap-16 items-end">
        <AnimatedSection direction="left">
          <p className="heading-sm text-clay mb-4">The Studio</p>
          <h1 className="heading-lg text-charcoal">
            Architecture as a form of care
          </h1>
        </AnimatedSection>
        <AnimatedSection direction="right" delay={0.15}>
          <p className="body-lg">
            Founded in Thrissur in 2012, ASAID Architects is an eleven-person practice working across residential, cultural, heritage, and hospitality typologies. Our work is shaped by a deep love of Kerala — its landscapes, its crafts, and its way of life.
          </p>
        </AnimatedSection>
      </section>

      {/* Hero image */}
      <AnimatedSection direction="none">
        <div className="relative h-[50vh] md:h-[65vh] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1920&q=80"
            alt="ASAID Architects studio"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </AnimatedSection>

      {/* Philosophy */}
      <section className="section-padding py-28 md:py-40">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <p className="heading-sm text-clay mb-6">Our Philosophy</p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <p className="font-serif text-3xl md:text-4xl font-light text-charcoal leading-relaxed max-w-3xl">
              "We do not design for photographs. We design for the lived experience of the people who inhabit our buildings, day after day, year after year."
            </p>
            <div className="divider mt-10" />
            <p className="heading-sm text-warmgray mt-6">Ar. Advaith Sreedev, Founder & CEO</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Values */}
      <section className="bg-sand section-padding py-20 md:py-32">
        <AnimatedSection>
          <p className="heading-sm text-clay mb-12">What We Stand For</p>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl">
          {values.map(({ title, body }, i) => (
            <AnimatedSection key={title} delay={i * 0.1}>
              <div className="border-t border-clay/30 pt-8">
                <h3 className="font-serif text-xl text-charcoal mb-4">{title}</h3>
                <p className="body-md">{body}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Kerala context */}
      <section className="section-padding py-28 md:py-40 grid md:grid-cols-2 gap-16 items-center">
        <AnimatedSection direction="left">
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1548013146-72479768bada?w=900&q=80"
              alt="Kerala architectural heritage"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </AnimatedSection>
        <AnimatedSection direction="right" delay={0.15}>
          <p className="heading-sm text-clay mb-5">Kerala Context</p>
          <h2 className="heading-md text-charcoal mb-6">
            Shaped by monsoon, backwaters, and spice routes
          </h2>
          <p className="body-md mb-4">
            Kerala's architectural heritage — the nalukettu, the tharavadu, the colonial bungalow — reflects thousands of years of human adaptation to a demanding and generous landscape. We study these traditions not to copy them, but to understand the principles they embody.
          </p>
          <p className="body-md mb-4">
            The deep overhanging eave that sheds monsoon rain. The central courtyard that pulls breeze through the house. The teak that weathers to silver in the humidity. These are not stylistic choices — they are solutions, tested over generations, that we carry forward into new contexts.
          </p>
          <p className="body-md">
            Our practice is based in Thrissur, the cultural heart of Kerala, giving us daily access to the craftspeople, materials, and landscapes that inform our work.
          </p>
        </AnimatedSection>
      </section>

      {/* Team */}
      <section className="bg-sand section-padding py-20 md:py-32">
        <AnimatedSection>
          <p className="heading-sm text-clay mb-12">The Team</p>
        </AnimatedSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {team.map(({ name, role, bio, image }, i) => (
            <AnimatedSection key={name} delay={i * 0.1}>
              <div>
                <div className="relative aspect-[3/4] overflow-hidden mb-5 bg-cream">
                  <Image
                    src={image}
                    alt={name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                <h3 className="font-serif text-lg text-charcoal">{name}</h3>
                <p className="text-xs tracking-widest uppercase text-clay mt-1 mb-3">{role}</p>
                <p className="text-sm text-warmgray leading-relaxed">{bio}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Recognition */}
      <section className="section-padding py-20 md:py-28">
        <AnimatedSection>
          <p className="heading-sm text-clay mb-10">Recognition</p>
        </AnimatedSection>
        <div className="space-y-4 max-w-3xl">
          {[
            { year: "2024", award: "Kerala Tourism Sustainable Design Award — Wayanad Forest Lodge" },
            { year: "2023", award: "Indian Institute of Architects Award — Residential Category" },
            { year: "2022", award: "GRIHA 5-Star Rating — Backwater Resort, Alleppey" },
            { year: "2021", award: "JK Cement Architecture Award — Cultural Architecture" },
            { year: "2019", award: "Architect & Interiors India Award — Best Heritage Project" },
            { year: "2017", award: "Asia Pacific Heritage Award — Commendation" },
          ].map(({ year, award }, i) => (
            <AnimatedSection key={award} delay={i * 0.06}>
              <div className="flex gap-6 py-5 border-b border-sand items-baseline">
                <span className="text-xs tracking-widest text-warmgray shrink-0 w-10">{year}</span>
                <p className="text-sm text-charcoal">{award}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-charcoal section-padding py-24 text-center">
        <AnimatedSection direction="none">
          <h2 className="font-serif text-4xl text-cream font-light max-w-xl mx-auto">
            Let's create something meaningful together
          </h2>
          <Link href="/contact" className="btn-secondary mt-10 inline-block">
            Start a Conversation
          </Link>
        </AnimatedSection>
      </section>
    </div>
  );
}
