import Link from "next/link";

const footerLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/70">
      <div className="section-padding py-20 grid grid-cols-1 md:grid-cols-3 gap-14">
        {/* Brand */}
        <div>
          <Link href="/" className="font-serif text-2xl text-cream tracking-wider">
            ASAID
            <span className="text-sm ml-1 font-sans font-light text-cream/50 tracking-widest">
              ARCHITECTS
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed max-w-xs">
            Crafting spaces that honour the land, culture, and climate of Kerala — with precision, restraint, and enduring beauty.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <p className="text-xs tracking-widest uppercase text-cream/40 mb-6">Navigation</p>
          <ul className="space-y-3">
            {footerLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm hover:text-cream transition-colors duration-200"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-xs tracking-widest uppercase text-cream/40 mb-6">Contact</p>
          <address className="not-italic text-sm space-y-3">
            <p>
              Advaith Sreedev Architects &amp;<br />
              Infrastructure Developers<br />
              Evoor South, Alappuzha<br />
              Kerala 690 507
            </p>
            <p>
              <a
                href="tel:+918281185479"
                className="hover:text-cream transition-colors duration-200"
              >
                +91 82811 85479
              </a>
            </p>
            <p>
              <a
                href="tel:+919496980479"
                className="hover:text-cream transition-colors duration-200"
              >
                +91 94969 80479
              </a>
            </p>
            <p>
              <a
                href="mailto:contactus@asaid.com"
                className="hover:text-cream transition-colors duration-200"
              >
                contactus@asaid.com
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="section-padding py-6 border-t border-cream/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-cream/30">
        <p>© {new Date().getFullYear()} ASAID Architects. All rights reserved.</p>
        <p>Alappuzha · Kerala · India</p>
      </div>
    </footer>
  );
}
