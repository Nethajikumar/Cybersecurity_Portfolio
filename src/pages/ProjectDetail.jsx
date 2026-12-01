import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronRight,
  ExternalLink,
  Github,
  ShieldCheck,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
} from 'lucide-react';
import { projects } from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';
import ProjectVisual from '../components/ProjectVisual';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  useDocumentTitle(
    project ? project.title : 'Project Not Found',
    project ? project.shortDescription : 'Requested project case study was not found.'
  );

  if (!project) {
    return (
      <PageTransition>
        <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-[#22D3EE]">404 · Not Found</p>
          <h1 className="mt-3 text-3xl font-bold text-[#F8FAFC]">Project not found</h1>
          <p className="mt-3 text-sm text-[#94A3B8]">
            The requested project slug does not exist in the portfolio catalog.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#22D3EE] px-5 py-2.5 text-sm font-semibold text-[#0B1120]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Projects
          </Link>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="border-b border-[#263449] bg-[#111827] py-12 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb (Blueprint Section 9) */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#94A3B8]">
            <Link to="/" className="hover:text-[#22D3EE] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link to="/projects" className="hover:text-[#22D3EE] transition-colors">
              Projects
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-[#F8FAFC]">{project.title}</span>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span className="rounded-md border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-2.5 py-1 font-mono text-xs text-[#22D3EE]">
              {project.category}
            </span>
            <span className="rounded-md border border-[#263449] bg-[#151F30] px-2.5 py-1 font-mono text-xs text-[#F8FAFC]">
              {project.status}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#22C55E]/30 bg-[#22C55E]/10 px-2.5 py-1 font-mono text-xs text-[#22C55E]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {project.environmentNotice}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-2 font-mono text-sm text-[#94A3B8]">{project.subtitle}</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#94A3B8]">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.status === 'Completed' && project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#22D3EE] px-4 py-2.5 text-sm font-semibold text-[#0B1120] hover:bg-[#22D3EE]/90 transition-colors"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                {project.liveLabel || 'Live Demo'}
              </a>
            )}
            {project.status === 'Completed' && project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#263449] bg-[#151F30] px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] hover:border-[#22D3EE]/60 hover:text-[#22D3EE] transition-colors"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub Repository
              </a>
            )}
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg border border-[#263449] bg-[#0B1120] px-4 py-2.5 text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All Projects
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#0B1120] py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Preview & Technologies */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7 rounded-xl border border-[#263449] bg-[#151F30] p-4 sm:p-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#22D3EE]">
                Visual &amp; Output Preview
              </h2>
              <div className="mt-4">
                <ProjectVisual visualType={project.visualType} category={project.category} />
              </div>
              {project.previewCode && (
                <div className="mt-4">
                  <p className="text-xs text-[#94A3B8]">{project.previewCaption}</p>
                  <pre className="mt-2 overflow-x-auto rounded-lg border border-[#263449] bg-[#0B1120] p-4 font-mono text-xs leading-relaxed text-[#F8FAFC]">
                    <code>{project.previewCode}</code>
                  </pre>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-[#263449] bg-[#151F30] p-6">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#22D3EE]">
                  Technologies Used
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#263449] bg-[#0B1120] px-3 py-1 font-mono text-xs text-[#F8FAFC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#263449] bg-[#151F30] p-6">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#22D3EE]">
                  Lab / Build Environment
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {project.labEnvironment}
                </p>
              </div>
            </div>
          </div>

          {/* Problem & Objective */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#263449] bg-[#151F30] p-6">
              <h2 className="text-lg font-semibold text-[#F8FAFC]">Problem Statement</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {project.problemStatement}
              </p>
            </div>
            <div className="rounded-xl border border-[#263449] bg-[#151F30] p-6">
              <h2 className="text-lg font-semibold text-[#F8FAFC]">Objective</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {project.objective}
              </p>
            </div>
          </div>

          {/* Architecture / Workflow & Implementation */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#263449] bg-[#151F30] p-6">
              <h2 className="text-lg font-semibold text-[#F8FAFC]">Architecture &amp; Workflow</h2>
              <ol className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
                {project.architectureWorkflow.map((step, index) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#0B1120] font-mono text-xs text-[#22D3EE]">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-[#263449] bg-[#151F30] p-6">
              <h2 className="text-lg font-semibold text-[#F8FAFC]">Implementation Steps</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
                {project.implementationSteps.map((step) => (
                  <li key={step} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Results, Limitations, What I Learned */}
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-[#263449] bg-[#151F30] p-6">
              <div className="flex items-center gap-2 text-[#22C55E]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <h2 className="text-base font-semibold text-[#F8FAFC]">Results</h2>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-[#94A3B8]">
                {project.results.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#263449] bg-[#151F30] p-6">
              <div className="flex items-center gap-2 text-amber-400">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                <h2 className="text-base font-semibold text-[#F8FAFC]">Limitations</h2>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-[#94A3B8]">
                {project.limitations.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#263449] bg-[#151F30] p-6">
              <div className="flex items-center gap-2 text-[#22D3EE]">
                <Lightbulb className="h-4 w-4" aria-hidden="true" />
                <h2 className="text-base font-semibold text-[#F8FAFC]">What I Learned</h2>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-[#94A3B8]">
                {project.whatILearned.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
