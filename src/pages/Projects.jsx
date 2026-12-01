import { useMemo, useState } from 'react';
import { Search, ShieldAlert } from 'lucide-react';
import { projects } from '../data/projects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';
import ProjectCard from '../components/ProjectCard';

const categories = ['All', 'Cybersecurity', 'Development'];

export default function Projects() {
  useDocumentTitle(
    'Projects',
    'Cybersecurity labs and software development projects by Nethaji K. — Splunk SIEM, phishing triage, Wireshark, React, and Python.'
  );

  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const counts = useMemo(() => {
    return {
      All: projects.length,
      Cybersecurity: projects.filter((p) => p.category === 'Cybersecurity').length,
      Development: projects.filter((p) => p.category === 'Development').length,
    };
  }, []);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === 'All' || project.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        project.title.toLowerCase().includes(query) ||
        project.shortDescription.toLowerCase().includes(query) ||
        project.subtitle.toLowerCase().includes(query) ||
        project.techStack.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <PageTransition>
      <section className="border-b border-[#263449] bg-[#111827] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
            03 · Technical Work
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Projects
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#94A3B8]">
            Cybersecurity investigation labs alongside full-stack and frontend software development work. Select any card for a full technical breakdown.
          </p>

          {/* Privacy / Lab Data Notice */}
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#22D3EE]/30 bg-[#151F30] p-4 text-xs sm:text-sm text-[#94A3B8]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
            <p>
              All cybersecurity projects and labs use simulated or publicly available datasets in isolated environments. No confidential workplace, IP, or client records are included.
            </p>
          </div>

          {/* Filters and Search */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
              {categories.map((cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                      isSelected
                        ? 'border-[#22D3EE] bg-[#22D3EE]/15 text-[#22D3EE]'
                        : 'border-[#263449] bg-[#151F30] text-[#94A3B8] hover:border-[#22D3EE]/40 hover:text-[#F8FAFC]'
                    }`}
                  >
                    {cat}
                    <span className="ml-2 font-mono text-xs opacity-80">
                      ({counts[cat]})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or tools..."
                aria-label="Search projects or tools"
                className="w-full rounded-lg border border-[#263449] bg-[#0B1120] py-2 pl-9 pr-3 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#22D3EE] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0B1120] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {filteredProjects.length === 0 ? (
            <div className="rounded-xl border border-[#263449] bg-[#151F30] p-10 text-center">
              <p className="text-base font-medium text-[#F8FAFC]">No matching projects found.</p>
              <p className="mt-2 text-sm text-[#94A3B8]">
                Try clearing your search query or switching back to the &ldquo;All&rdquo; category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="mt-5 rounded-lg border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-4 py-2 text-sm font-medium text-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#0B1120] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
