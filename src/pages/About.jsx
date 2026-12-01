import { Briefcase, Download, GraduationCap, Linkedin, MapPin, CheckCircle2, BookOpen } from 'lucide-react';
import { profile } from '../data/profile';
import { experiences, education } from '../data/experience';
import { skillCategories, socTerminology } from '../data/skills';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';
import SectionTitle from '../components/SectionTitle';

export default function About() {
  useDocumentTitle(
    'About & Resume',
    'Professional background, SOC monitoring experience at PFSI Solutions (Positka), MSc Computer Science education, and categorized technical skills.'
  );

  return (
    <PageTransition>
      {/* Header & Resume Action */}
      <section className="border-b border-[#263449] bg-[#111827] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
                02 · Professional Profile
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
                About &amp; Resume
              </h1>
              <p className="mt-3 max-w-2xl text-base text-[#94A3B8]">
                {profile.fullHeadline} · Based in {profile.location}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#22D3EE] px-5 py-2.5 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-[#22D3EE]/90"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                View / Download Resume (PDF)
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#263449] bg-[#151F30] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* 5.1 About Me */}
          <div className="mt-10 rounded-xl border border-[#263449] bg-[#151F30] p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-[#F8FAFC]">About Me</h2>
            <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-[#94A3B8]">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5.2 Professional Experience Timeline */}
      <section className="border-b border-[#263449] bg-[#0B1120] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Career History"
            title="Professional Experience"
            description="Practical exposure in SOC alert monitoring, initial triage, IOC validation, and escalation workflows."
          />

          <div className="mt-10 space-y-6">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                className="relative rounded-xl border border-[#263449] bg-[#151F30] p-6 sm:p-8"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#F8FAFC]">{exp.role}</h3>
                      <p className="text-sm font-medium text-[#22D3EE]">{exp.company}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#94A3B8]">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {exp.location}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex self-start rounded-full border border-[#263449] bg-[#0B1120] px-3 py-1 font-mono text-xs text-[#F8FAFC]">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-4 text-sm text-[#94A3B8] leading-relaxed">{exp.summary}</p>

                <div className="mt-6 space-y-6">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#F8FAFC]">
                    Key Responsibilities
                  </h4>
                  {exp.responsibilities.map((group) => (
                    <div key={group.category} className="space-y-3">
                      <h5 className="font-mono text-xs font-medium text-[#22D3EE]">
                        {group.category}
                      </h5>
                      <ul className="grid gap-2.5 sm:grid-cols-2">
                        {group.items.map((resp) => (
                          <li key={resp} className="flex items-start gap-2 text-sm text-[#94A3B8]">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]"
                              aria-hidden="true"
                            />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#263449] pt-4">
                  {exp.toolsUsed.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-[#263449] bg-[#0B1120] px-2.5 py-1 font-mono text-xs text-[#22D3EE]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5.3 Education */}
      <section className="border-b border-[#263449] bg-[#111827] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Academic Background"
            title="Education"
          />

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="flex h-full flex-col rounded-xl border border-[#263449] bg-[#151F30] p-5 sm:p-6"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#22C55E]/30 bg-[#22C55E]/10 text-[#22C55E]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
                      <h3 className="text-lg font-semibold text-[#F8FAFC]">{edu.degree}</h3>
                      <span className="inline-flex self-start shrink-0 whitespace-nowrap rounded-md border border-[#263449] bg-[#0B1120] px-2.5 py-1 font-mono text-xs text-[#22D3EE]">
                        {edu.graduation}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="inline-flex items-center gap-2 rounded-md border border-[#22C55E]/30 bg-[#22C55E]/10 px-3 py-1 font-mono text-xs text-[#22C55E]">
                    <span>{edu.scoreLabel}:</span>
                    <span className="font-semibold">{edu.scoreValue}</span>
                  </div>
                </div>

                <ul className="mt-4 space-y-1.5 text-sm text-[#94A3B8]">
                  {edu.highlights.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5.4 Categorized Technical Skills */}
      <section id="skills" className="border-b border-[#263449] bg-[#0B1120] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Skill Matrix"
            title="Technical Skills"
            description="Categorized clearly to distinguish hands-on operational exposure from foundational knowledge."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-[#263449] bg-[#151F30] p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                  <h3 className="text-base font-semibold text-[#F8FAFC]">{group.category}</h3>
                  <span className="shrink-0 whitespace-nowrap font-mono text-[11px] text-[#94A3B8]">
                    {group.level}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#263449] bg-[#0B1120] px-2.5 py-1 font-mono text-xs text-[#22D3EE]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOC Terminology Reference */}
      <section className="bg-[#111827] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[#22D3EE]">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <h2 className="font-mono text-xs uppercase tracking-wider">
              SOC Operations Terminology Reference
            </h2>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {socTerminology.map((item) => (
              <div
                key={item.term}
                className="rounded-lg border border-[#263449] bg-[#151F30] p-4"
              >
                <p className="font-mono text-xs font-semibold text-[#F8FAFC]">{item.term}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">{item.meaning}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
