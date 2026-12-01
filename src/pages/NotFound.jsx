import { Link } from 'react-router-dom';
import { ArrowLeft, Terminal } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';

export default function NotFound() {
  useDocumentTitle('Page Not Found', 'The requested portfolio route could not be found.');

  return (
    <PageTransition>
      <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#263449] bg-[#151F30] text-[#22D3EE]">
          <Terminal className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
          HTTP 404 · Route Not Found
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#94A3B8]">
          The URL you requested does not match an active page on this portfolio.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#22D3EE] px-5 py-2.5 text-sm font-semibold text-[#0B1120] hover:bg-[#22D3EE]/90 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-[#263449] bg-[#151F30] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] hover:border-[#22D3EE]/60 transition-colors"
          >
            View Projects
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
