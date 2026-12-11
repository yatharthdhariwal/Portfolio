"use client";

import {
  MapPin,
  Phone,
  Mail,
  FileDown,
  Award,
  GraduationCap,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { MotionSection } from "./MotionSection";

function GithubIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function SectionHeader({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-2">
        <span className="w-2 h-2 rounded-full bg-[#D72600]" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
          {label}
        </span>
      </div>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
        {title}
      </h2>
    </div>
  );
}

export function PortfolioSections() {
  const { about, skills, education, certifications, contact, personal } =
    portfolioData;

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-8 divide-y divide-white/10">
      {/* ABOUT */}
      <MotionSection id="about" className="py-12 sm:py-16 md:py-20">
        <SectionHeader label="01 / Profile" title="About" />
        <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl">
          {about.bio}
        </p>

        <div className="mt-8">
          <h3 className="font-mono text-xs uppercase tracking-widest text-neutral-400 mb-4">
            Core Competencies
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {about.competencies.map((item) => (
              <span
                key={item}
                className="px-3.5 py-1.5 rounded-full border border-white/20 bg-black text-xs sm:text-sm text-neutral-200 hover:border-white/50 transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </MotionSection>

      {/* SKILLS */}
      <MotionSection id="skills" className="py-12 sm:py-16 md:py-20">
        <SectionHeader label="02 / Stack" title="Skills" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-white/15 bg-neutral-950/60 p-5"
            >
              <h3 className="font-mono text-xs uppercase tracking-widest text-neutral-400 mb-3.5">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md border border-white/15 bg-black font-mono text-xs text-neutral-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </MotionSection>

      {/* EDUCATION & CERTIFICATIONS */}
      <MotionSection id="education" className="py-12 sm:py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-14">
          {/* Education */}
          <div>
            <SectionHeader label="03 / Academics" title="Education" />
            <div className="space-y-4">
              {education.map((edu, index) => (
                <article
                  key={`${edu.institution}-${edu.degree}-${index}`}
                  className="rounded-xl border border-white/15 bg-neutral-950/60 p-4 sm:p-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-3">
                    <div className="flex items-center gap-2 text-white font-semibold text-sm sm:text-base">
                      <GraduationCap
                        className="w-4 h-4 text-[#D72600] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{edu.degree}</span>
                    </div>
                    <span className="font-mono text-xs text-neutral-400 shrink-0 pl-6 sm:pl-0">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-neutral-300">
                    {edu.institution}
                    {edu.location ? `, ${edu.location}` : ""}
                  </p>
                  {edu.coursework && (
                    <p className="mt-2 font-mono text-xs text-neutral-400">
                      Coursework: {edu.coursework}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <SectionHeader label="04 / Credentials" title="Certifications" />
            <div className="space-y-4">
              {certifications.map((cert) => (
                <article
                  key={cert.title}
                  className="rounded-xl border border-white/15 bg-neutral-950/60 p-4 sm:p-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 sm:gap-3">
                    <div className="flex items-start gap-2.5">
                      <Award
                        className="w-4 h-4 text-[#D72600] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="text-sm sm:text-base font-semibold text-white leading-snug">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-neutral-400">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-neutral-400 shrink-0 pl-6 sm:pl-0">
                      {cert.date}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </MotionSection>

      {/* CONTACT FOOTER */}
      <MotionSection id="contact" className="py-12 sm:py-16 md:py-20">
        <footer aria-label="Contact information">
          <SectionHeader label="05 / Connect" title="Contact" />

          <div className="rounded-2xl border border-white/15 bg-neutral-950/70 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="space-y-3 text-sm text-neutral-300">
              <div className="flex items-center gap-3">
                <MapPin
                  className="w-4 h-4 text-[#D72600] shrink-0"
                  aria-hidden="true"
                />
                <span>{contact.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone
                  className="w-4 h-4 text-[#D72600] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={contact.phoneHref}
                  className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D72600] rounded-sm"
                >
                  {contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail
                  className="w-4 h-4 text-[#D72600] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={contact.emailHref}
                  className="hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D72600] rounded-sm"
                >
                  {contact.email}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Icon buttons: GitHub, LinkedIn, Email */}
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in new tab)"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/30 bg-black text-white hover:border-[#D72600] hover:text-[#D72600] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D72600]"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in new tab)"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/30 bg-black text-white hover:border-[#D72600] hover:text-[#D72600] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D72600]"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href={contact.emailHref}
                aria-label="Send email"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/30 bg-black text-white hover:border-[#D72600] hover:text-[#D72600] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D72600]"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>

              {/* Download Resume button */}
              <a
                href={personal.resumeUrl}
                download
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 h-11 rounded-xl border border-white bg-white text-black font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#D72600] hover:border-[#D72600] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D72600]"
              >
                <FileDown className="w-4 h-4" aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-neutral-500">
            <span>© 2026 {personal.name}</span>
            <span>Built with Next.js &amp; Framer Motion</span>
          </div>
        </footer>
      </MotionSection>
    </div>
  );
}
