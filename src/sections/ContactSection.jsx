import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CheckCircle2,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
  AlertCircle,
} from 'lucide-react';
import { IDENTITY } from '../data/portfolioData';
import { GlassCard } from '../components/GlassCard';
import { HudFrame } from '../components/HudFrame';
import { GlowButton } from '../components/GlowButton';
import { SectionHeading } from '../components/SectionHeading';
import { ContactOrbFallback } from '../components/ContactOrbFallback';
import { useVisibilityPause } from '../utils/visibilityPause';
import { useReducedMotion } from '../utils/reducedMotion';

gsap.registerPlugin(ScrollTrigger);

const ContactOrbCanvas = lazy(() => import('../three/ContactOrbCanvas'));

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ deviceTier, webglSupported }) {
  const sectionRef = useRef(null);
  const isVisible = useVisibilityPause(sectionRef);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: root,
          start: 'top 78%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const formspreeId = (import.meta.env.VITE_FORMSPREE_ID || '').trim();
  const hasFormspree = Boolean(formspreeId);

  const [values, setValues] = useState({ name: '', email: '', message: '', company: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');

  const useWebGLOrb = webglSupported && !reducedMotion;

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_RE.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${values.name.trim() || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    return `mailto:${IDENTITY.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback('');

    // Honeypot check
    if (values.company) {
      setStatus('success');
      setFeedback('Message received. Thank you!');
      return;
    }

    if (!validate()) return;

    if (!hasFormspree) {
      window.location.href = buildMailtoHref();
      setStatus('success');
      setFeedback('Opened your default email client to send the message directly.');
      return;
    }

    setStatus('submitting');
    try {
      const formData = new FormData();
      formData.append('name', values.name.trim());
      formData.append('email', values.email.trim());
      formData.append('message', values.message.trim());

      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        const msg =
          data?.errors?.map((err) => err.message).join(', ') ||
          'Submission failed';
        throw new Error(msg);
      }

      setStatus('success');
      setFeedback('Transmission sent successfully! Thank you for reaching out.');
      setValues({ name: '', email: '', message: '', company: '' });
      setErrors({});
    } catch (err) {
      setStatus('error');
      setFeedback(
        err?.message && err.message !== 'Failed to fetch'
          ? `Could not send message (${err.message}). Please try again or email directly.`
          : 'Could not reach the form endpoint. Please try again or email directly.'
      );
    }
  };

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-label="Contact"
      className="relative overflow-hidden py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          index="06"
          eyebrow="TRANSMIT"
          title="Get In Touch"
          subtitle="Open to IT internships and entry-level full-stack software development roles."
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Interactive Glowing Orb + Direct Links */}
          <GlassCard className="contact-reveal lg:col-span-5 flex flex-col justify-between p-6 sm:p-7">
            <div>
              <HudFrame label="SIGNAL // BEACON">
                <div
                  aria-hidden="true"
                  className="mx-auto h-56 w-full max-w-[280px] sm:h-64"
                >
                  {useWebGLOrb ? (
                    <Suspense fallback={<ContactOrbFallback />}>
                      <ContactOrbCanvas
                        dprCap={deviceTier?.dprCap || 1.5}
                        isActive={isVisible}
                        reducedMotion={reducedMotion}
                      />
                    </Suspense>
                  ) : (
                    <ContactOrbFallback />
                  )}
                </div>
              </HudFrame>

              <p className="mt-2 text-center font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                Drag or click the orb • Direct transmission channels below
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <a
                href={`mailto:${IDENTITY.email}`}
                className="flex items-center gap-3 rounded-xl border border-cyan-400/25 bg-[#050B1F]/75 px-4 py-3 text-xs sm:text-sm text-slate-200 transition-colors hover:border-cyan-300 hover:text-cyan-100"
              >
                <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-cyan-400" />
                <span className="truncate font-mono">{IDENTITY.email}</span>
              </a>

              <div className="grid grid-cols-3 gap-2.5">
                <a
                  href={IDENTITY.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex items-center justify-center gap-2 rounded-xl border border-cyan-400/25 bg-[#050B1F]/75 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-cyan-300 hover:text-cyan-200"
                >
                  <Github aria-hidden="true" className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={IDENTITY.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex items-center justify-center gap-2 rounded-xl border border-cyan-400/25 bg-[#050B1F]/75 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-cyan-300 hover:text-cyan-200"
                >
                  <Linkedin aria-hidden="true" className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={IDENTITY.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode profile"
                  className="flex items-center justify-center gap-2 rounded-xl border border-cyan-400/25 bg-[#050B1F]/75 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-cyan-300 hover:text-cyan-200"
                >
                  <Code2 aria-hidden="true" className="h-4 w-4" />
                  <span>LeetCode</span>
                </a>
              </div>

              {IDENTITY.hasResume ? (
                <GlowButton
                  variant="secondary"
                  href={IDENTITY.resumePath}
                  download="Shakti_Patel_Resume.pdf"
                  className="w-full"
                >
                  <Download aria-hidden="true" className="h-4 w-4" />
                  <span>Download Resume</span>
                </GlowButton>
              ) : (
                <GlowButton
                  variant="secondary"
                  disabled
                  disabledReason="Resume PDF not added to /public/resume.pdf yet"
                  className="w-full"
                >
                  <Download aria-hidden="true" className="h-4 w-4" />
                  <span>Download Resume</span>
                </GlowButton>
              )}
            </div>
          </GlassCard>

          {/* Right: Accessible Contact Form (Formspree + mailto fallback) */}
          <GlassCard className="contact-reveal lg:col-span-7 p-6 sm:p-8">
            <HudFrame label="DIRECT MESSAGE // PROTOCOL">
              {!hasFormspree ? (
                <p className="mt-2 mb-4 rounded-lg border border-blue-400/30 bg-blue-500/10 px-3.5 py-2 font-mono text-[11px] text-blue-200">
                  Formspree ID (VITE_FORMSPREE_ID) is not configured — submitting opens a pre-filled email draft to {IDENTITY.email}.
                </p>
              ) : null}

              <form onSubmit={handleSubmit} noValidate className="mt-3 space-y-4">
                {/* Honeypot anti-spam field */}
                <div aria-hidden="true" className="hidden">
                  <label htmlFor="contact-company">Company</label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.company}
                    onChange={handleChange('company')}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs tracking-[0.12em] text-slate-300 uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={values.name}
                      onChange={handleChange('name')}
                      aria-invalid={errors.name ? 'true' : undefined}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-cyan-400/25 bg-[#050B1F]/85 px-4 py-2.5 text-sm text-[#E6F1FF] placeholder:text-slate-500 transition-colors focus:border-cyan-300 focus:outline-none"
                    />
                    {errors.name ? (
                      <p id="contact-name-error" role="alert" className="mt-1 font-mono text-[11px] text-rose-300">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs tracking-[0.12em] text-slate-300 uppercase"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={values.email}
                      onChange={handleChange('email')}
                      aria-invalid={errors.email ? 'true' : undefined}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-cyan-400/25 bg-[#050B1F]/85 px-4 py-2.5 text-sm text-[#E6F1FF] placeholder:text-slate-500 transition-colors focus:border-cyan-300 focus:outline-none"
                    />
                    {errors.email ? (
                      <p id="contact-email-error" role="alert" className="mt-1 font-mono text-[11px] text-rose-300">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs tracking-[0.12em] text-slate-300 uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={handleChange('message')}
                    aria-invalid={errors.message ? 'true' : undefined}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share internship details, role information, or project inquiry..."
                    className="mt-1.5 w-full rounded-xl border border-cyan-400/25 bg-[#050B1F]/85 px-4 py-2.5 text-sm text-[#E6F1FF] placeholder:text-slate-500 transition-colors focus:border-cyan-300 focus:outline-none"
                  />
                  {errors.message ? (
                    <p id="contact-message-error" role="alert" className="mt-1 font-mono text-[11px] text-rose-300">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                {status === 'success' && feedback ? (
                  <div
                    role="status"
                    className="flex items-center gap-2.5 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-3 text-xs sm:text-sm text-emerald-200"
                  >
                    <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-300" />
                    <span>{feedback}</span>
                  </div>
                ) : null}

                {status === 'error' && feedback ? (
                  <div
                    role="alert"
                    className="flex items-center gap-2.5 rounded-xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-xs sm:text-sm text-rose-200"
                  >
                    <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0 text-rose-300" />
                    <span>{feedback}</span>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <GlowButton
                    type="submit"
                    variant="primary"
                    disabled={status === 'submitting'}
                  >
                    <Send aria-hidden="true" className="h-4 w-4" />
                    <span>
                      {status === 'submitting'
                        ? 'Sending...'
                        : hasFormspree
                          ? 'Send Message'
                          : 'Send via Email Client'}
                    </span>
                  </GlowButton>

                  {!hasFormspree ? (
                    <a
                      href={`mailto:${IDENTITY.email}`}
                      className="font-mono text-xs text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 hover:text-cyan-200"
                    >
                      Or copy / click {IDENTITY.email}
                    </a>
                  ) : null}
                </div>
              </form>
            </HudFrame>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
