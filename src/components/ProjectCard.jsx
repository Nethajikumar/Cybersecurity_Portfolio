import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

const statusStyles = {
  Completed: 'border-[#22C55E]/40 bg-[#22C55E]/10 text-[#22C55E]',
  'In Progress': 'border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#22D3EE]',
  Planned: 'border-[#263449] bg-[#111827] text-[#94A3B8]',
};

export default function ProjectCard({ project }) {
  const badgeStyle = statusStyles[project.status] || statusStyles.Planned;

  return (
    <article className="min-w-0 flex h-full flex-col rounded-xl border border-[#263449] bg-[#151F30] p-5 transition-colors hover:border-[#22D3EE]/50">
      <ProjectVisual visualType={project.visualType} category={project.category} />

      <div className="mt-4 flex items-center justify-between gap-2">
        <span className="font-mono text-xs text-[#22D3EE]">{project.category}</span>
        <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${badgeStyle}`}>
          {project.status}
        </span>
      </div>

      <h3 className="mt-2.5 text-lg font-semibold text-[#F8FAFC]">
        <Link
          to={`/projects/${project.slug}`}
          className="hover:text-[#22D3EE] transition-colors"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-1 font-mono text-xs text-[#94A3B8]">{project.subtitle}</p>

      <p className="mt-3 text-sm text-[#94A3B8] leading-relaxed flex-1">
        {project.shortDescription}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-[#263449] bg-[#0B1120] px-2 py-0.5 font-mono text-[11px] text-[#94A3B8]"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#263449] pt-4">
        {project.status === 'Completed' ? (
          <>
            <div className="flex items-center gap-3">
              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} ${project.liveLabel || 'Live Demo'}`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-3 py-1.5 text-xs font-medium text-[#22D3EE] transition-colors hover:bg-[#22D3EE] hover:text-[#0B1120]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  {project.liveLabel || 'Live Demo'}
                </a>
              ) : (
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-3 py-1.5 text-xs font-medium text-[#22D3EE] transition-colors hover:bg-[#22D3EE] hover:text-[#0B1120]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  {project.liveLabel || 'View Project'}
                </Link>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                </a>
              )}
            </div>

            {project.liveDemoUrl && (
              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:underline"
              >
                View details
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
          </>
        ) : (
          <>
            <span className="font-mono text-[11px] text-[#94A3B8]">
              {project.status}
            </span>
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#22D3EE] hover:underline"
            >
              View details
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </>
        )}
      </div>
    </article>
  );
}
