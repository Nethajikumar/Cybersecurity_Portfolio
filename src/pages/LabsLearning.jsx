import { useSearchParams } from 'react-router-dom';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  ExternalLink,
  FlaskConical,
  Terminal,
} from 'lucide-react';
import { labs, labTerminology } from '../data/labs';
import { learningTopics } from '../data/learning';
import { certificationGroups, additionalQualifications } from '../data/certifications';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';

const tabs = [
  { id: 'labs', label: '01 · Labs', icon: FlaskConical },
  { id: 'learning', label: '02 · Learning', icon: Compass },
  { id: 'certifications', label: '03 · Certifications', icon: Award },
];

export default function LabsLearning() {
  useDocumentTitle(
    'Labs & Learning',
    'Hands-on cybersecurity labs (Splunk, Windows Event Logs, Wireshark, MITRE ATT&CK), continuous learning topics, and credentials.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const activeTab = tabs.some((t) => t.id === rawTab) ? rawTab : 'labs';

  const setActiveTab = (tabId) => {
    setSearchParams({ tab: tabId });
  };

  return (
    <PageTransition>
      <section className="border-b border-[#263449] bg-[#111827] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
            04 · Practice &amp; Credentials
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Labs &amp; Learning
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#94A3B8]">
            Practical experience, continuous learning and professional development. All lab exercises are executed in isolated environments using simulated or public datasets.
          </p>

          {/* Toggleable Tabs */}
          <div
            role="tablist"
            aria-label="Labs and learning sections"
            className="mt-8 flex w-full flex-wrap gap-1.5 rounded-xl border border-[#263449] bg-[#0B1120] p-1.5 sm:inline-flex sm:w-auto sm:gap-2"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 sm:gap-2 rounded-lg px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-[#151F30] text-[#22D3EE] shadow-sm ring-1 ring-[#22D3EE]/40'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#0B1120] py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Tab A — Labs */}
          {activeTab === 'labs' && (
            <div
              id="panel-labs"
              role="tabpanel"
              aria-labelledby="tab-labs"
              className="space-y-6 sm:space-y-8"
            >
              {labs.map((lab) => (
                <article
                  key={lab.id}
                  className="min-w-0 overflow-hidden rounded-xl border border-[#263449] bg-[#151F30] p-4 sm:p-6 lg:p-8"
                >
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="min-w-0 text-lg sm:text-xl font-semibold text-[#F8FAFC] break-words">
                      {lab.labName}
                    </h2>
                    <span
                      className={`inline-flex shrink-0 self-start whitespace-nowrap rounded-full border px-3 py-0.5 font-mono text-xs ${
                        lab.status.includes('Completed')
                          ? 'border-[#22C55E]/40 bg-[#22C55E]/10 text-[#22C55E]'
                          : 'border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#22D3EE]'
                      }`}
                    >
                      {lab.status}
                    </span>
                  </div>

                  <div className="mt-5 grid gap-6 lg:grid-cols-2">
                    <div className="min-w-0 space-y-4">
                      <div>
                        <h3 className="font-mono text-xs uppercase tracking-wider text-[#22D3EE]">
                          Objective
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                          {lab.objective}
                        </p>
                      </div>

                      <div>
                        <h3 className="font-mono text-xs uppercase tracking-wider text-[#22D3EE]">
                          Environment
                        </h3>
                        <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#F8FAFC] break-words">
                          {lab.environment}
                        </p>
                      </div>

                      <div>
                        <h3 className="font-mono text-xs uppercase tracking-wider text-[#22D3EE]">
                          Procedure
                        </h3>
                        <ol className="mt-2 space-y-2 text-sm text-[#94A3B8]">
                          {lab.procedure.map((step, i) => (
                            <li key={step} className="flex items-start gap-2">
                              <span className="shrink-0 font-mono text-xs text-[#22D3EE] mt-0.5">
                                {i + 1}.
                              </span>
                              <span className="min-w-0 break-words">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    <div className="min-w-0 space-y-4">
                      {lab.evidence && (
                        <div className="min-w-0">
                          <div className="flex items-start sm:items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#22D3EE]">
                            <Terminal className="mt-0.5 sm:mt-0 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <h3 className="min-w-0 break-words">Evidence · {lab.evidence.label}</h3>
                          </div>
                          <pre className="mt-2 max-w-full overflow-x-auto rounded-lg border border-[#263449] bg-[#0B1120] p-3 sm:p-4 font-mono text-[11px] sm:text-xs leading-relaxed text-[#F8FAFC]">
                            <code>{lab.evidence.snippet}</code>
                          </pre>
                        </div>
                      )}

                      <div className="rounded-lg border border-[#263449] bg-[#0B1120] p-4">
                        <h3 className="font-mono text-xs uppercase tracking-wider text-[#22C55E]">
                          Findings
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                          {lab.findings}
                        </p>
                        <h3 className="mt-4 font-mono text-xs uppercase tracking-wider text-[#22D3EE]">
                          Learning Outcome
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                          {lab.learningOutcome}
                        </p>
                      </div>
                    </div>
                  </div>

                  {lab.eventIds && (
                    <div className="mt-6 border-t border-[#263449] pt-5">
                      <h3 className="font-mono text-xs uppercase tracking-wider text-[#F8FAFC]">
                        Key Windows Security Event IDs Practiced
                      </h3>
                      <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                        {lab.eventIds.map((ev) => (
                          <div
                            key={ev.id}
                            className="min-w-0 rounded-lg border border-[#263449] bg-[#0B1120] p-3"
                          >
                            <span className="font-mono text-xs font-semibold text-[#22D3EE]">
                              Event ID {ev.id}
                            </span>
                            <p className="mt-1 text-xs leading-relaxed text-[#94A3B8] break-words">
                              {ev.meaning}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              ))}

              {/* Technical Terminology */}
              <div className="min-w-0 rounded-xl border border-[#263449] bg-[#111827] p-4 sm:p-6">
                <div className="flex items-center gap-2 text-[#22D3EE]">
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h2 className="font-mono text-xs uppercase tracking-wider">
                    Lab Technical Terminology
                  </h2>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {labTerminology.map((item) => (
                    <div
                      key={item.term}
                      className="min-w-0 rounded-lg border border-[#263449] bg-[#151F30] p-3.5"
                    >
                      <p className="font-mono text-xs font-semibold text-[#F8FAFC]">{item.term}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8] break-words">
                        {item.definition}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab B — Learning */}
          {activeTab === 'learning' && (
            <div
              id="panel-learning"
              role="tabpanel"
              aria-labelledby="tab-learning"
              className="grid gap-5 sm:gap-6 md:grid-cols-2"
            >
              {learningTopics.map((item) => (
                <article
                  key={item.id}
                  className="min-w-0 overflow-hidden rounded-xl border border-[#263449] bg-[#151F30] p-4 sm:p-6"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <h2 className="min-w-0 text-lg font-semibold text-[#F8FAFC] break-words">
                      {item.topic}
                    </h2>
                    <span className="self-start shrink-0 whitespace-nowrap rounded-full border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#22D3EE]">
                      {item.status}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
                      Current Understanding
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F8FAFC]/90">
                      {item.currentUnderstanding}
                    </p>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
                      Practical Exercises
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm text-[#94A3B8]">
                      {item.practicalExercises.map((ex) => (
                        <li key={ex} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22C55E]"
                            aria-hidden="true"
                          />
                          <span className="min-w-0 break-words">{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 border-t border-[#263449] pt-3 break-words">
                    <span className="font-mono text-[11px] text-[#94A3B8]">Resources: </span>
                    <span className="text-xs text-[#22D3EE]">{item.resources.join(' · ')}</span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Tab C — Certifications */}
          {activeTab === 'certifications' && (
            <div
              id="panel-certifications"
              role="tabpanel"
              aria-labelledby="tab-certifications"
              className="space-y-10"
            >
              {certificationGroups.map((group) => (
                <div key={group.id}>
                  <h2 className="text-xl font-semibold text-[#F8FAFC]">{group.title}</h2>
                  <p className="mt-1 text-sm text-[#94A3B8]">{group.description}</p>

                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    {group.items.map((cred) => (
                      <div
                        key={cred.name}
                        className="min-w-0 overflow-hidden rounded-xl border border-[#263449] bg-[#151F30] p-4 sm:p-5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <span className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                              {cred.category}
                            </span>
                            <h3 className="mt-1 text-base font-semibold text-[#F8FAFC] break-words">
                              {cred.name}
                            </h3>
                            <p className="text-xs text-[#94A3B8]">Issuer: {cred.issuer}</p>
                          </div>
                          <span
                            className={`shrink-0 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                              cred.status === 'Completed'
                                ? 'border-[#22C55E]/40 bg-[#22C55E]/10 text-[#22C55E]'
                                : cred.status === 'In Progress'
                                ? 'border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#22D3EE]'
                                : 'border-[#263449] bg-[#0B1120] text-[#94A3B8]'
                            }`}
                          >
                            {cred.status}
                          </span>
                        </div>

                        <p className="mt-3 text-sm text-[#94A3B8]">{cred.notes}</p>

                        {(cred.completionDate || cred.credentialId || cred.verificationUrl) && (
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#263449] pt-3 font-mono text-xs text-[#94A3B8]">
                            {cred.completionDate && <span>Date: {cred.completionDate}</span>}
                            {cred.credentialId && <span>ID: {cred.credentialId}</span>}
                            {cred.verificationUrl && (
                              <a
                                href={cred.verificationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[#22D3EE] hover:underline"
                              >
                                Verify
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Additional Qualifications — Subtle Non-Technical Subsection */}
              <div className="border-t border-[#263449] pt-6">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#94A3B8]">
                  Additional Qualifications
                </h2>
                <div className="mt-3 flex flex-wrap gap-3">
                  {additionalQualifications.map((qual) => (
                    <div
                      key={qual.title}
                      className="rounded-lg border border-[#263449]/80 bg-[#111827] px-3.5 py-2"
                    >
                      <p className="text-xs font-medium text-[#F8FAFC]">{qual.title}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#94A3B8]">
                        {qual.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
