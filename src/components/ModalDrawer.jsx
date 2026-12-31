import React, { useEffect, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { ACADEMY, ALL_FACULTY } from '../data/academyData';

export function ModalDrawer({ content, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
  }, [content]);

  useEffect(() => {
    if (!content) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [content, onClose]);

  if (!content) return null;

  const isForm =
    content.kind === 'enrol' ||
    content.kind === 'scholarship' ||
    content.kind === 'counselling';
  const isFacultyList = content.kind === 'faculty';

  const formMeta = {
    enrol: {
      eyebrow: `${ACADEMY.fullTitle} · Est. ${ACADEMY.established}`,
      title: 'Enquire & Begin Admissions',
      desc: `Fees: ${ACADEMY.feeNote} Reach us 24/7 on ${ACADEMY.phones.join(' / ')} or submit your details below.`,
      cta: 'Submit Enquiry',
    },
    scholarship: {
      eyebrow: 'Fee Structure & Guidance',
      title: 'Request Fee Details',
      desc: `${ACADEMY.feeNote} Operating hours: ${ACADEMY.hours.weekdays} · ${ACADEMY.hours.sunday}.`,
      cta: 'Request Details',
    },
    counselling: {
      eyebrow: ACADEMY.helpline,
      title: 'Attend Counselling',
      desc: `Connect with our mentors at ${ACADEMY.locationShort} or online. Write to ${ACADEMY.email} or request a callback.`,
      cta: 'Request Counselling Call',
    },
  };

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={
        isForm
          ? formMeta[content.kind].title
          : isFacultyList
            ? 'Faculty and Mentors'
            : content.title
      }
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-panel">
        <div>
          <div className="drawer-head">
            <span className="micro-label" style={{ color: 'var(--burgundy)' }}>
              {isForm
                ? formMeta[content.kind].eyebrow
                : isFacultyList
                  ? 'Faculty & Mentors'
                  : content.eyebrow}
            </span>
            <button
              type="button"
              className="drawer-close"
              onClick={onClose}
              aria-label="Close panel"
            >
              <X size={18} />
            </button>
          </div>

          {isFacultyList ? (
            <>
              <h2 className="drawer-title">Our 7 Faculty &amp; Mentors</h2>
              <p className="drawer-text">
                Led by {ACADEMY.founder.name} ({ACADEMY.founder.title}) across General Studies and six optional subjects.
              </p>
              <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {ALL_FACULTY.map((member) => (
                  <div
                    key={member.name}
                    style={{
                      paddingBottom: '0.95rem',
                      borderBottom: '1px solid var(--ivory-line)',
                    }}
                  >
                    <strong
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.08rem',
                        fontWeight: 600,
                        color: 'var(--ink)',
                      }}
                    >
                      {member.name}
                    </strong>
                    <span
                      style={{
                        display: 'block',
                        fontSize: '12px',
                        fontWeight: 600,
                        color: 'var(--burgundy)',
                        marginTop: '2px',
                      }}
                    >
                      {member.role}
                    </span>
                    <p
                      style={{
                        fontSize: '13px',
                        lineHeight: 1.5,
                        color: 'var(--ink-muted)',
                        marginTop: '4px',
                      }}
                    >
                      {member.credentials}
                    </p>
                  </div>
                ))}
              </div>
            </>
          ) : isForm ? (
            submitted ? (
              <div style={{ marginTop: '3rem' }}>
                <CheckCircle2 size={38} color="#0F3843" strokeWidth={1.6} />
                <h2 className="drawer-title">Request Recorded</h2>
                <p className="drawer-text">
                  Thank you for contacting {ACADEMY.fullTitle}. For immediate assistance, call our 24/7 helpline at{' '}
                  <strong>{ACADEMY.phones[0]}</strong> or <strong>{ACADEMY.phones[1]}</strong>.
                </p>
                <button
                  type="button"
                  className="drawer-submit"
                  style={{ marginTop: '2rem', width: '100%' }}
                  onClick={onClose}
                >
                  Return to Academy
                </button>
              </div>
            ) : (
              <>
                <h2 className="drawer-title">{formMeta[content.kind].title}</h2>
                <p className="drawer-text">{formMeta[content.kind].desc}</p>
                <form
                  className="drawer-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <div className="drawer-field">
                    <label htmlFor="applicant-name">Full Name</label>
                    <input id="applicant-name" type="text" required placeholder="Your full name" />
                  </div>
                  <div className="drawer-field">
                    <label htmlFor="applicant-phone">Phone / Email</label>
                    <input id="applicant-phone" type="text" required placeholder="+91 or email address" />
                  </div>
                  <div className="drawer-field">
                    <label htmlFor="applicant-track">Target Programme / Track</label>
                    <select id="applicant-track" defaultValue="foundation">
                      <option value="foundation">UPSC Foundation Course for Beginners</option>
                      <option value="mains-aw">UPSC Mains Answer Writing Practice</option>
                      <option value="optional">UPSC Optional Subject Coaching</option>
                      <option value="test-series">UPSC Test Series and Mock Exams</option>
                      <option value="mains-2027">Mains Momentum 2027</option>
                      <option value="conquer-27">Conquer &apos;27 (Prelims Conquer 2027)</option>
                      <option value="pcm-2028">PCM UPSC Batch 2028</option>
                      <option value="tnpsc">TNPSC Group 1, 2 &amp; 4</option>
                    </select>
                  </div>
                  <div className="drawer-field">
                    <label htmlFor="applicant-note">Preferred Mode / Note</label>
                    <textarea
                      id="applicant-note"
                      rows={3}
                      placeholder="Offline (Anna Nagar) or Live Online · optional subject interest"
                    />
                  </div>
                  <button type="submit" className="drawer-submit">
                    {formMeta[content.kind].cta}
                  </button>
                </form>
              </>
            )
          ) : (
            <>
              <h2 className="drawer-title">{content.title}</h2>
              {content.meta && (
                <p
                  style={{
                    marginTop: '0.65rem',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'var(--teal)',
                  }}
                >
                  {content.meta}
                </p>
              )}
              <p className="drawer-text">{content.summary}</p>
              {content.bullets && content.bullets.length > 0 && (
                <ul className="drawer-list">
                  {content.bullets.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>

        {!isForm && !isFacultyList && (
          <div style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--ivory-line)' }}>
            <button
              type="button"
              className="drawer-submit"
              style={{ width: '100%' }}
              onClick={content.onPrimaryAction || onClose}
            >
              {content.primaryLabel || 'Contact Academy'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
