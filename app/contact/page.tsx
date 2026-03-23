import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import AnimatedSection from "@/components/AnimatedSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with ASAID Architects in Alappuzha, Kerala. We'd love to hear about your project.",
};

const contactDetails = [
  {
    label: "Studio Address",
    value: "Advaith Sreedev Architects & Infrastructure Developers\nEvoor South, Alappuzha\nKerala 690 507",
    isAddress: true,
  },
  {
    label: "Phone",
    value: "+91 82811 85479 / +91 94969 80479",
    href: "tel:+918281185479",
  },
  {
    label: "Email",
    value: "contactus@asaid.com",
    href: "mailto:contactus@asaid.com",
  },
  {
    label: "Studio Hours",
    value: "Monday – Saturday\n9:00 AM – 6:00 PM IST",
    isAddress: true,
  },
];

export default function ContactPage() {
  return (
    <div className="pt-22 md:pt-28">
      {/* Header */}
      <section className="section-padding py-20 border-b border-sand">
        <AnimatedSection>
          <p className="heading-sm text-clay mb-4">Reach Out</p>
          <h1 className="heading-lg text-charcoal max-w-xl">
            Let's talk about your project
          </h1>
          <p className="body-lg mt-4 max-w-2xl">
            Whether you have a site, a brief, or simply an idea — we'd love to hear from you. Every great project begins with a conversation.
          </p>
        </AnimatedSection>
      </section>

      {/* Main content */}
      <section className="section-padding py-20 md:py-32 grid md:grid-cols-2 gap-20">
        {/* Contact info */}
        <AnimatedSection direction="left">
          <div className="space-y-10">
            {contactDetails.map(({ label, value, href }) => (
              <div key={label}>
                <p className="text-xs tracking-widest uppercase text-warmgray mb-2">{label}</p>
                {href ? (
                  <a
                    href={href}
                    className="text-charcoal hover:text-earth transition-colors duration-200 text-base"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="text-charcoal text-base whitespace-pre-line">{value}</p>
                )}
              </div>
            ))}
          </div>

          {/* Map embed */}
          <div className="mt-14">
            <p className="text-xs tracking-widest uppercase text-warmgray mb-4">Location</p>
            <div className="relative overflow-hidden bg-sand aspect-video">
              <iframe
                title="ASAID Architects location"
                width="100%"
                height="100%"
                loading="lazy"
                style={{ border: 0 }}
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3920.123456789!2d76.2144!3d10.5276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDMxJzM5LjQiTiA3NsKwMTInNTEuOCJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              />
            </div>
            <p className="text-xs text-warmgray mt-2">Evoor South, Alappuzha, Kerala</p>
          </div>
        </AnimatedSection>

        {/* Contact form */}
        <AnimatedSection direction="right" delay={0.15}>
          <ContactForm />
        </AnimatedSection>
      </section>

      {/* Bottom strip */}
      <section className="bg-sand section-padding py-14">
        <AnimatedSection direction="none">
          <div className="grid sm:grid-cols-3 gap-10">
            {[
              { title: "New Projects", body: "We are accepting new residential and cultural commissions for 2025–26." },
              { title: "Collaborations", body: "We welcome collaboration with craftspeople, landscape designers, and artists." },
              { title: "Careers", body: "We occasionally take on talented graduates and young architects. Send your portfolio to careers@asaidarchitects.in" },
            ].map(({ title, body }) => (
              <div key={title} className="border-t border-clay/30 pt-6">
                <h3 className="font-serif text-lg text-charcoal mb-3">{title}</h3>
                <p className="text-sm text-warmgray leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
