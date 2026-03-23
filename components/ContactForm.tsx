"use client";

import { useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
}

const projectTypes = [
  "Residential",
  "Commercial",
  "Cultural / Institutional",
  "Hospitality",
  "Heritage / Restoration",
  "Interior Design",
  "Other",
];

export default function ContactForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [data, setData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");

    // Simulate async submission (replace with real API call)
    await new Promise((res) => setTimeout(res, 1200));

    try {
      // Placeholder: In production, POST to /api/contact or a form service
      console.log("Form submitted:", data);
      setFormState("success");
      setData({ name: "", email: "", phone: "", projectType: "", message: "" });
    } catch {
      setFormState("error");
    }
  };

  const inputClass =
    "w-full bg-transparent border-b border-sand focus:border-clay outline-none py-3 text-charcoal text-sm placeholder:text-warmgray/60 transition-colors duration-200";
  const labelClass = "block text-xs tracking-widest uppercase text-warmgray mb-2";

  return (
    <div>
      <p className="heading-sm text-charcoal mb-8">Send a Message</p>

      {formState === "success" ? (
        <div className="border border-moss/30 bg-moss/5 p-8 text-center">
          <svg
            className="w-10 h-10 text-moss mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              d="M4.5 12.75l6 6 9-13.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p className="font-serif text-xl text-charcoal mb-2">Message Received</p>
          <p className="text-sm text-warmgray">
            Thank you for reaching out. We'll be in touch within 2 business days.
          </p>
          <button
            onClick={() => setFormState("idle")}
            className="mt-6 text-xs tracking-widest uppercase text-charcoal hover:text-earth transition-colors duration-200"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-8">
          {/* Name & Email */}
          <div className="grid sm:grid-cols-2 gap-8">
            <div>
              <label htmlFor="name" className={labelClass}>
                Full Name <span className="text-clay">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={data.name}
                onChange={handleChange}
                placeholder="Your name"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>
                Email <span className="text-clay">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={data.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className={inputClass}
              />
            </div>
          </div>

          {/* Phone & Project type */}
          <div className="grid sm:grid-cols-2 gap-8">
            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={data.phone}
                onChange={handleChange}
                placeholder="+91 00000 00000"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="projectType" className={labelClass}>
                Project Type
              </label>
              <select
                id="projectType"
                name="projectType"
                value={data.projectType}
                onChange={handleChange}
                className={`${inputClass} cursor-pointer`}
              >
                <option value="" disabled>
                  Select type
                </option>
                {projectTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className={labelClass}>
              Tell us about your project <span className="text-clay">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={data.message}
              onChange={handleChange}
              placeholder="Describe your project, site location, timeline, and any other relevant details..."
              className={`${inputClass} resize-none`}
            />
          </div>

          {formState === "error" && (
            <p className="text-sm text-red-600">
              Something went wrong. Please try again or email us directly.
            </p>
          )}

          <button
            type="submit"
            disabled={formState === "loading"}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {formState === "loading" ? "Sending…" : "Send Message"}
          </button>
        </form>
      )}
    </div>
  );
}
