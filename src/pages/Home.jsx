import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Linkedin,
  Mail,
  Shield,
  Terminal,
  CheckCircle2,
} from 'lucide-react';
import { profile } from '../data/profile';
import { featuredSkills } from '../data/skills';
import { projects } from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';
import SectionTitle from '../components/SectionTitle';
import SkillCard from '../components/SkillCard';
import ProjectCard from '../components/ProjectCard';

export default function Home() {
  useDocumentTitle(
    'SOC Analyst & Cybersecurity Portfolio',
    'Portfolio of Nethaji K. — SOC Analyst, Cybersecurity Enthusiast, and Software Developer.'
  );

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <PageTransition>
      {/* Section B — Hero */}
      <section className="relative overflow-hidden border-b border-[#263449] bg-[#0B1120] bg-soc-grid">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#22D3EE]">
                HELLO, I&apos;M
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
                {profile.name}
              </h1>
              <p className="mt-4 text-lg font-medium text-[#22D3EE] sm:text-xl">
                {profile.headline}
              </p>
              <p className="mt-2 font-mono text-sm text-[#F8FAFC]/90">
                {profile.tagline}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8]">
                {profile.heroSummary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {profile.heroBadges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-md border border-[#263449] bg-[#151F30] px-3 py-1 font-mono text-xs text-[#F8FAFC]"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#22D3EE] px-5 py-3 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-[#22D3EE]/90"
                >
                  View Projects
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={profile.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#263449] bg-[#151F30] px-5 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
                >
                  View Resume
                  <Download className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Simulated SOC Triage Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#263449] bg-[#151F30] shadow-xl">
                <div className="flex items-center justify-between border-b border-[#263449] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Terminal className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                    <span className="font-mono text-xs font-medium text-[#F8FAFC]">
                      soc-triage-workflow.log
                    </span>
                  </div>
                  <span className="rounded border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#22D3EE]">
                    Simulated Lab
                  </span>
                </div>

                <div className="p-5 font-mono text-xs space-y-3">
                  <div className="rounded-lg border border-[#263449] bg-[#0B1120] p-3">
                    <p className="text-[#94A3B8]"># SIEM Auth Triage Query (Splunk)</p>
                    <p className="mt-1 text-[#22D3EE]">
                      index=win_lab EventCode IN (4624, 4625)
                    </p>
                    <p className="text-[#F8FAFC]">
                      | stats count by src_ip, TargetUserName, EventCode
                    </p>
                  </div>

                  <div className="space-y-2 text-[#94A3B8]">
                    <div className="flex items-center justify-between border-b border-[#263449]/60 pb-1.5">
                      <span>Sample Test IP (RFC 5737)</span>
                      <span className="text-[#F8FAFC]">192.0.2.45</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#263449]/60 pb-1.5">
                      <span>EDR Process Review</span>
                      <span className="text-[#F8FAFC]">CrowdStrike Falcon</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Triage Outcome</span>
                      <span className="inline-flex items-center gap-1 text-[#22C55E]">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Documented &amp; Escalated
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section C — Professional Highlights */}
      <section className="border-b border-[#263449] bg-[#111827] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profile.highlights.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#263449] bg-[#151F30] p-5"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-[#22D3EE]">
                  {item.label}
                </p>
                <p className="mt-2 text-base font-semibold text-[#F8FAFC]">{item.value}</p>
                <p className="mt-1.5 text-xs text-[#94A3B8]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section D — Featured Skills */}
      <section className="border-b border-[#263449] bg-[#0B1120] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionTitle
              eyebrow="Core Capabilities"
              title="Featured Skills"
              description="Combining hands-on SOC monitoring exposure with foundational networking and software development."
            />
            <Link
              to="/about#skills"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#22D3EE] hover:underline"
            >
              View full skill matrix
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredSkills.map((skill) => (
              <SkillCard key={skill.name} {...skill} />
            ))}
          </div>
        </div>
      </section>

      {/* Section E — Featured Projects */}
      <section className="border-b border-[#263449] bg-[#111827] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionTitle
              eyebrow="Technical Showcase"
              title="Featured Projects"
              description="Selected cybersecurity labs and software development applications with detailed architecture notes."
            />
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#22D3EE] hover:underline"
            >
              Explore all projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Section F — Contact Invitation */}
      <section className="bg-[#0B1120] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#263449] bg-[#151F30] p-8 text-center sm:p-12">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]">
              <Shield className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Interested in cybersecurity, security operations or technology collaboration?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#94A3B8]">
              Let&apos;s connect. I&apos;m open to L1 SOC Analyst, IT Security Monitoring, and entry-level cybersecurity opportunities.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#22D3EE] px-5 py-3 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-[#22D3EE]/90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </Link>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#263449] bg-[#0B1120] px-5 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
