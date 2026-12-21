import React, { useState } from 'react';
import SectionHeader from './SectionHeader';
import { buildMailtoUrl, buildTelUrl, buildWhatsAppUrl } from '../utils/urlHelpers';

export default function Contact({
  contact,
  profile,
  socialLinks,
  showResumeButton,
  onDownloadResume,
  onCopyEmail,
  onShowToast,
}) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  if (!contact) return null;

  const waHref = buildWhatsAppUrl(profile.whatsapp, profile.whatsappDefaultMessage);
  const mailHref = buildMailtoUrl(profile.email, profile.emailDefaultSubject);
  const telHref = buildTelUrl(profile.phoneRaw || profile.phone);

  const githubLink = socialLinks.find((s) => s.id === 'github' && s.enabled);
  const linkedinLink = socialLinks.find((s) => s.id === 'linkedin' && s.enabled);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = form;

    if (!name.trim() || !email.trim() || !message.trim()) {
      onShowToast('Please fill in your name, email and message.', 'bi-exclamation-triangle');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      onShowToast('Please enter a valid email address.', 'bi-exclamation-triangle');
      return;
    }

    const finalSubject = subject.trim() || `Portfolio enquiry from ${name.trim()}`;
    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    const mailto = buildMailtoUrl(profile.email, finalSubject, body);

    if (!mailto) {
      onShowToast('Email address is not configured in portfolio.json.', 'bi-exclamation-triangle');
      return;
    }

    window.location.href = mailto;
    onShowToast('Opening your email application…', 'bi-envelope');
  };

  const handleMissingSocial = (e, label) => {
    e.preventDefault();
    onShowToast(`${label} URL is not configured yet. Add it in portfolio.json.`, `bi-${label.toLowerCase()}`);
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHeader
          eyebrow={contact.eyebrow}
          eyebrowIcon="bi-envelope-paper"
          heading={contact.heading}
          headingHighlight={contact.headingHighlight}
          subtitle={contact.subtitle}
        />

        <div className="row g-4">
          <div className="col-12 col-lg-5 reveal">
            {waHref && (
              <a
                className="contact-item"
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
              >
                <div className="ci-icon">
                  <i className="bi bi-whatsapp" aria-hidden="true" />
                </div>
                <div className="ci-body">
                  <div className="ci-label">WhatsApp</div>
                  <div className="ci-value">Chat on WhatsApp</div>
                </div>
              </a>
            )}

            {mailHref && profile.email && (
              <a className="contact-item" href={mailHref}>
                <div className="ci-icon">
                  <i className="bi bi-envelope" aria-hidden="true" />
                </div>
                <div className="ci-body">
                  <div className="ci-label">Email</div>
                  <div className="ci-value">{profile.email}</div>
                </div>
              </a>
            )}

            {telHref && (
              <a className="contact-item" href={telHref} aria-label="Call on phone">
                <div className="ci-icon">
                  <i className="bi bi-telephone" aria-hidden="true" />
                </div>
                <div className="ci-body">
                  <div className="ci-label">Phone</div>
                  <div className="ci-value">Call Now</div>
                </div>
              </a>
            )}

            {linkedinLink && (
              <a
                className="contact-item"
                href={linkedinLink.url || '#linkedin'}
                target={linkedinLink.url ? '_blank' : undefined}
                rel={linkedinLink.url ? 'noopener noreferrer' : undefined}
                onClick={!linkedinLink.url ? (e) => handleMissingSocial(e, 'LinkedIn') : undefined}
              >
                <div className="ci-icon">
                  <i className="bi bi-linkedin" aria-hidden="true" />
                </div>
                <div className="ci-body">
                  <div className="ci-label">LinkedIn</div>
                  <div className="ci-value">{linkedinLink.contactValue || 'View Profile'}</div>
                </div>
              </a>
            )}

            {githubLink && (
              <a
                className="contact-item"
                href={githubLink.url || '#github'}
                target={githubLink.url ? '_blank' : undefined}
                rel={githubLink.url ? 'noopener noreferrer' : undefined}
                onClick={!githubLink.url ? (e) => handleMissingSocial(e, 'GitHub') : undefined}
              >
                <div className="ci-icon">
                  <i className="bi bi-github" aria-hidden="true" />
                </div>
                <div className="ci-body">
                  <div className="ci-label">GitHub</div>
                  <div className="ci-value">{githubLink.contactValue || 'View Repositories'}</div>
                </div>
              </a>
            )}

            {profile.location && (
              <div className="contact-item" style={{ cursor: 'default' }}>
                <div className="ci-icon">
                  <i className="bi bi-geo-alt" aria-hidden="true" />
                </div>
                <div className="ci-body">
                  <div className="ci-label">Location</div>
                  <div className="ci-value">{profile.location}</div>
                </div>
              </div>
            )}

            <div className="d-flex flex-wrap gap-2 mt-3">
              {profile.email && (
                <button
                  className="btn btn-ghost btn-sm-custom"
                  type="button"
                  onClick={onCopyEmail}
                >
                  <i className="bi bi-clipboard" aria-hidden="true" /> Copy Email
                </button>
              )}
              {showResumeButton && (
                <button
                  className="btn btn-accent btn-sm-custom"
                  type="button"
                  onClick={onDownloadResume}
                >
                  <i className="bi bi-download" aria-hidden="true" /> Download Resume
                </button>
              )}
            </div>
          </div>

          <div className="col-12 col-lg-7 reveal">
            <div className="card-soft p-4">
              <h3 className="h5 mb-3" style={{ fontFamily: "'Sora',sans-serif" }}>
                {contact.formTitle}
              </h3>

              <form id="contactForm" onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label className="form-label" htmlFor="cfName">
                      Name
                    </label>
                    <input
                      className="form-control"
                      id="cfName"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label" htmlFor="cfEmail">
                      Email
                    </label>
                    <input
                      className="form-control"
                      id="cfEmail"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label" htmlFor="cfSubject">
                      Subject
                    </label>
                    <input
                      className="form-control"
                      id="cfSubject"
                      name="subject"
                      type="text"
                      placeholder="Job opportunity / Freelance project / Collaboration"
                      value={form.subject}
                      onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label" htmlFor="cfMessage">
                      Message
                    </label>
                    <textarea
                      className="form-control"
                      id="cfMessage"
                      name="message"
                      rows="5"
                      placeholder="Tell me about the opportunity or project..."
                      required
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    />
                  </div>

                  <div className="col-12">
                    <button className="btn btn-accent w-100" type="submit">
                      <i className="bi bi-send" aria-hidden="true" /> Send via Email
                    </button>
                  </div>

                  {contact.formNote && (
                    <div className="col-12">
                      <p className="form-note mb-0">
                        <i className="bi bi-info-circle me-1" aria-hidden="true" />
                        {contact.formNote}
                      </p>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
