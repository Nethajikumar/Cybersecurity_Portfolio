import { useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Download,
} from 'lucide-react';
import { profile } from '../data/profile';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PageTransition from '../components/PageTransition';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  useDocumentTitle(
    'Contact',
    'Get in touch with Nethaji K. for SOC Analyst, Cybersecurity, or Software Development opportunities.'
  );

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | preview | error
  const [feedback, setFeedback] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!profile.formspreeId) {
      setStatus('preview');
      setFeedback(
        'Formspree endpoint is not configured yet. You can send this message directly via email below.'
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus('success');
      setFeedback('Thank you! Your message has been sent successfully.');
      setForm(initialForm);
    } catch {
      setStatus('error');
      setFeedback(
        'Unable to send the message right now. Please try again or reach out directly via email or LinkedIn.'
      );
    }
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  return (
    <PageTransition>
      <section className="border-b border-[#263449] bg-[#111827] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE]">
            05 · Communication
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Contact
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#94A3B8]">
            Open to SOC Analyst L1 roles, security monitoring opportunities, and technology collaboration. Reach out using the form or direct links below.
          </p>
        </div>
      </section>

      <section className="bg-[#0B1120] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Contact Information */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-xl border border-[#263449] bg-[#151F30] p-6">
                <h2 className="text-lg font-semibold text-[#F8FAFC]">Contact Information</h2>
                <p className="mt-2 text-sm text-[#94A3B8]">
                  For recruiter inquiries, interviews, or technical discussions, email and LinkedIn are the fastest channels.
                </p>

                <div className="mt-6 space-y-4">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 rounded-lg border border-[#263449] bg-[#0B1120] p-3.5 hover:border-[#22D3EE]/50 transition-colors"
                  >
                    <Mail className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-xs text-[#94A3B8]">Email</p>
                      <p className="text-sm font-medium text-[#F8FAFC]">{profile.email}</p>
                    </div>
                  </a>

                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg border border-[#263449] bg-[#0B1120] p-3.5 hover:border-[#22D3EE]/50 transition-colors"
                  >
                    <Linkedin className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-xs text-[#94A3B8]">LinkedIn</p>
                      <p className="text-sm font-medium text-[#F8FAFC]">Connect on LinkedIn</p>
                    </div>
                  </a>

                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg border border-[#263449] bg-[#0B1120] p-3.5 hover:border-[#22D3EE]/50 transition-colors"
                  >
                    <Github className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-xs text-[#94A3B8]">GitHub</p>
                      <p className="text-sm font-medium text-[#F8FAFC]">View Repositories</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 rounded-lg border border-[#263449] bg-[#0B1120] p-3.5">
                    <MapPin className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-xs text-[#94A3B8]">Location</p>
                      <p className="text-sm font-medium text-[#F8FAFC]">{profile.location}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#263449] pt-5">
                  <a
                    href={profile.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-4 py-2.5 text-sm font-medium text-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#0B1120] transition-colors"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    View / Download Resume (PDF)
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-[#263449] bg-[#151F30] p-6 sm:p-8"
              >
                <h2 className="text-lg font-semibold text-[#F8FAFC]">Send a Message</h2>
                <p className="mt-1 text-sm text-[#94A3B8]">
                  Share role details, interview scheduling, or project questions.
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-[#F8FAFC]">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-lg border border-[#263449] bg-[#0B1120] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/60 focus:border-[#22D3EE] focus:outline-none"
                    />
                    {errors.name && (
                      <p id="error-name" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-[#F8FAFC]">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-lg border border-[#263449] bg-[#0B1120] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/60 focus:border-[#22D3EE] focus:outline-none"
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-[#F8FAFC]">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                    placeholder="SOC Analyst Opportunity / Technical Inquiry"
                    className="mt-1.5 w-full rounded-lg border border-[#263449] bg-[#0B1120] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/60 focus:border-[#22D3EE] focus:outline-none"
                  />
                  {errors.subject && (
                    <p id="error-subject" className="mt-1.5 text-xs text-rose-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <label htmlFor="contact-message" className="block text-sm font-medium text-[#F8FAFC]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    placeholder="Write your message..."
                    className="mt-1.5 w-full rounded-lg border border-[#263449] bg-[#0B1120] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8]/60 focus:border-[#22D3EE] focus:outline-none"
                  />
                  {errors.message && (
                    <p id="error-message" className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submission Feedback States */}
                {status === 'success' && (
                  <div
                    role="status"
                    className="mt-5 flex items-start gap-2.5 rounded-lg border border-[#22C55E]/40 bg-[#22C55E]/10 p-3.5 text-sm text-[#22C55E]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <p>{feedback}</p>
                  </div>
                )}

                {(status === 'error' || status === 'preview') && (
                  <div
                    role="alert"
                    className="mt-5 rounded-lg border border-[#22D3EE]/40 bg-[#0B1120] p-4 text-sm text-[#94A3B8]"
                  >
                    <div className="flex items-start gap-2.5 text-[#22D3EE]">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <p>{feedback}</p>
                    </div>
                    <a
                      href={mailtoHref}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE] hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Open pre-filled message in email client
                    </a>
                  </div>
                )}

                <div className="mt-6">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#22D3EE] px-5 py-3 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-[#22D3EE]/90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
