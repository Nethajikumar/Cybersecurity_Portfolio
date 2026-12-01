import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="border-t border-[#263449] bg-[#111827]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#263449] bg-[#151F30] font-mono text-xs font-semibold text-[#22D3EE]">
                {profile.initials}
              </span>
              <span className="text-base font-semibold text-[#F8FAFC]">{profile.name}</span>
            </div>
            <p className="mt-3 text-sm text-[#94A3B8] leading-relaxed">
              {profile.fullHeadline}
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-[#94A3B8]">
              <MapPin className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              {profile.location}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#F8FAFC]">
              Navigation
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-[#94A3B8]">
              <li>
                <Link to="/" className="hover:text-[#22D3EE] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#22D3EE] transition-colors">
                  About / Resume
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[#22D3EE] transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/labs" className="hover:text-[#22D3EE] transition-colors">
                  Labs &amp; Learning
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#22D3EE] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href={profile.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#22D3EE] transition-colors"
                >
                  Resume PDF
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#F8FAFC]">
              Connect
            </h3>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#263449] bg-[#151F30] px-3 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#22D3EE]/60 hover:text-[#22D3EE] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Email
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#263449] bg-[#151F30] px-3 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#22D3EE]/60 hover:text-[#22D3EE] transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#263449] bg-[#151F30] px-3 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#22D3EE]/60 hover:text-[#22D3EE] transition-colors"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub
              </a>
            </div>
            <p className="mt-4 flex items-start gap-2 text-xs text-[#94A3B8]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
              All security lab examples use simulated or public datasets only. No client data is displayed.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-[#263449] pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#94A3B8]">
          <p>&copy; {new Date().getFullYear()} {profile.name} All rights reserved.</p>
          <p className="font-mono text-[11px] text-[#94A3B8]">
            Built with React · Tailwind CSS · Vite
          </p>
        </div>
      </div>
    </footer>
  );
}
