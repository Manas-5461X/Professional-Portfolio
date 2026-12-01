import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from '@phosphor-icons/react';
import { useGSAP } from '@gsap/react';
import { PROFILE } from '../content/profile';
import { gsap, ScrollTrigger, isReducedMotion } from '../lib/smooth';
import { BuyMeACoffee } from './BuyMeACoffee';

gsap.registerPlugin(useGSAP, ScrollTrigger);

type FormStatus = 'idle' | 'submitting' | 'success' | 'fallback' | 'error';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot spam trap
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [statusText, setStatusText] = useState('');

  useGSAP(
    () => {
      if (isReducedMotion()) return;

      gsap.from('[data-footer-heading]', {
        y: 36,
        autoAlpha: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: '[data-footer-heading]',
          start: 'top 88%',
          once: true
        }
      });

      gsap.from('[data-footer-form]', {
        y: 32,
        autoAlpha: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: '[data-footer-form]',
          start: 'top 88%',
          once: true
        }
      });

      gsap.from('[data-footer-aside]', {
        y: 32,
        autoAlpha: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: '[data-footer-aside]',
          start: 'top 88%',
          once: true
        }
      });
    },
    { scope: footerRef }
  );

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (subject.trim().length < 3) next.subject = 'Please add a clear subject (at least 3 characters).';
    if (message.trim().length < 10) next.message = 'Please write a message of at least 10 characters.';
    return next;
  };

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(subject.trim() || 'Portfolio inquiry');
    const mailBody = encodeURIComponent(
      `Hi Manas,\n\n${message.trim()}\n\nBest,\n${name.trim()}\n${email.trim()}`
    );
    return `${PROFILE.mailto}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setStatusText('Please fix the highlighted fields before sending.');
      return;
    }

    setStatus('submitting');
    setStatusText('Sending your message...');

    const web3Key = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim();

    try {
      if (web3Key && web3Key.trim().length > 0) {
        try {
          const web3Response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify({
              access_key: web3Key.trim(),
              name: name.trim(),
              email: email.trim(),
              subject: subject.trim() || 'New Portfolio Contact Message',
              message: message.trim(),
              from_name: `${name.trim()} via Portfolio`,
              botcheck: website
            })
          });

          const web3Data = (await web3Response.json()) as { success?: boolean; message?: string };
          if (web3Response.ok && web3Data.success) {
            setStatus('success');
            setStatusText('Message delivered. Thank you for reaching out.');
            setName('');
            setEmail('');
            setSubject('');
            setMessage('');
            return;
          }
        } catch {
          // Web3Forms endpoint blocked (e.g. CORS on localhost) or unavailable; fallback to server/mailto
        }
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website
        })
      });

      const contentType = response.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? ((await response.json()) as { ok?: boolean; error?: string; fallbackMailto?: boolean })
        : {};

      if (response.ok && data.ok) {
        setStatus('success');
        setStatusText('Message delivered. Thank you for reaching out.');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        return;
      }

      // If direct delivery fails, provide graceful mailto fallback
      setStatus('fallback');
      setStatusText(
        `Direct email transport is not configured on this host. Use the pre-filled email action below to send directly to ${PROFILE.email}.`
      );
    } catch {
      setStatus('fallback');
      setStatusText('Network transport unavailable. Please use the direct mailto link below.');
    }
  };

  return (
    <footer ref={footerRef} id="contact" className="contact" aria-labelledby="contact-heading">
      <div data-footer-heading>
        <p className="mono muted" style={{ marginBottom: '1.8rem' }}>
          Hiring, collaborating, or just curious about one of the builds
        </p>

        <h2 id="contact-heading" className="contact-mail">
          Say <span className="italic">hello.</span>
        </h2>
      </div>

      <div className="contact-grid">
        {/* Left Column: Minimal Underline Contact Form (Image 3 Parity) */}
        <div data-footer-form>
          {status === 'success' ? (
            <div className="rounded-xl border border-white/20 bg-white/5 p-8" role="status">
              <span className="display h-md block text-[var(--paper)]">
                Got it. <span className="italic text-[var(--signal)]">Thanks.</span>
              </span>
              <p className="mt-3 text-base text-[var(--paper)] opacity-80">
                It&apos;s in my inbox now. I usually reply within a day or two.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="pill light mt-6"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="cform">
              <div className="cform-row">
                <label htmlFor="contact-name">
                  <span className="mono">Your Name</span>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    required
                    maxLength={80}
                    autoComplete="name"
                    placeholder="Ada Lovelace"
                  />
                  {errors.name && (
                    <span id="error-name" className="font-mono text-xs text-[#FF8A6B]">
                      {errors.name}
                    </span>
                  )}
                </label>

                <label htmlFor="contact-email">
                  <span className="mono">Email</span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    required
                    maxLength={120}
                    autoComplete="email"
                    placeholder="ada@example.com"
                  />
                  {errors.email && (
                    <span id="error-email" className="font-mono text-xs text-[#FF8A6B]">
                      {errors.email}
                    </span>
                  )}
                </label>
              </div>

              <label htmlFor="contact-subject">
                <span className="mono">Subject or Company (Optional)</span>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  maxLength={120}
                  placeholder="Full-Stack Engineering / System Design"
                />
                {errors.subject && (
                  <span id="error-subject" className="font-mono text-xs text-[#FF8A6B]">
                    {errors.subject}
                  </span>
                )}
              </label>

              <label htmlFor="contact-message">
                <span className="mono">What are you working on?</span>
                <textarea
                  id="contact-message"
                  name="message"
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  required
                  minLength={10}
                  maxLength={4000}
                  rows={4}
                  placeholder="Tell me about what you are building or exploring..."
                />
                {errors.message && (
                  <span id="error-message" className="font-mono text-xs text-[#FF8A6B]">
                    {errors.message}
                  </span>
                )}
              </label>

              {/* Bot honeypot */}
              <input
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hp"
              />

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-2">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="pill solid light w-full sm:w-auto justify-center"
                >
                  <span className="dot" />
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>

                <span
                  className="mono muted text-xs sm:text-sm"
                  role="status"
                  aria-live="polite"
                  style={{ color: status === 'error' ? '#FF8A6B' : undefined }}
                >
                  {status === 'error' ? statusText : 'Goes straight to my inbox.'}
                </span>
              </div>

              {status === 'fallback' && (
                <div className="mt-4 rounded-lg border border-[var(--signal)]/40 bg-[var(--signal)]/10 p-4">
                  <p className="text-sm text-[var(--paper)]">{statusText}</p>
                  <a
                    href={buildMailtoHref()}
                    className="pill light mt-3 inline-flex text-xs font-semibold"
                  >
                    <span>Open Pre-filled Email</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              )}
            </form>
          )}
        </div>

        {/* Right Column: Connect Cards & Quick Actions (Image 3 Parity) */}
        <div data-footer-aside className="contact-side">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="li-card"
            data-cursor="Connect"
          >
            <span className="mono muted">LinkedIn</span>
            <span className="serif text-xl sm:text-2xl md:text-3xl text-[var(--paper)] leading-tight">
              Connect with me on LinkedIn
            </span>
            <span className="mono flex items-center gap-1.5 text-xs text-[var(--paper)] opacity-85">
              <span className="truncate">{PROFILE.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com/, '')}</span>
              <span className="arrow flex-shrink-0">&#8599;</span>
            </span>
          </a>

          <Link
            to="/exploring"
            className="pill light w-full sm:w-auto justify-center"
          >
            <span className="dot" />
            <span>See what I am currently exploring</span>
            <span className="arrow">&#8599;</span>
          </Link>

          <a
            href={`mailto:${PROFILE.email}`}
            className="pill light w-full sm:w-auto justify-center"
          >
            {PROFILE.email}
          </a>

          <BuyMeACoffee variant="footer" />
        </div>
      </div>

      {/* Bottom Copyright & Social Navigation (Image 3 Parity) */}
      <div className="foot">
        <span className="mono muted">
          &copy; 2026 {PROFILE.name}. Built in {PROFILE.location}.
        </span>

        <nav aria-label="Social navigation" className="flex flex-wrap items-center gap-6">
          <a
            className="ulink text-[var(--paper)] opacity-80 hover:opacity-100"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="ulink text-[var(--paper)] opacity-80 hover:opacity-100"
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className="ulink text-[var(--paper)] opacity-80 hover:opacity-100"
            href={PROFILE.buyMeACoffee}
            target="_blank"
            rel="noopener noreferrer"
          >
            Buy Me a Coffee
          </a>
        </nav>
      </div>
    </footer>
  );
}
