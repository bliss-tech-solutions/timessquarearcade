import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { projects } from '../data/projects';
import { company, telHref } from '../data/company';

/**
 * Where submissions are POSTed. On BigRock (Apache + PHP) this is the bundled
 * public/api/enquiry.php, which emails info@ and sales@.
 * Override with VITE_ENQUIRY_ENDPOINT in .env if you use another service.
 */
const ENDPOINT = (import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined) || '/api/enquiry.php';

export type FormKind = 'enquiry' | 'site-visit' | 'nri' | 'career' | 'callback';

interface EnquiryFormProps {
  kind?: FormKind;
  defaultProject?: string;
  defaultIntent?: string;
  /** light = for dark backgrounds */
  tone?: 'light' | 'dark';
  submitLabel?: string;
  showProject?: boolean;
  showIntent?: boolean;
  extraFields?: 'nri' | 'career';
  onSuccess?: () => void;
}

const INTENTS = ['Book a Site Visit', 'Price & Availability', 'Download Brochure', 'General Enquiry'];

type Status = { state: 'idle' | 'sending' | 'sent' | 'error'; message?: string };

export function EnquiryForm({
  kind = 'enquiry',
  defaultProject = '',
  defaultIntent = 'Book a Site Visit',
  tone = 'dark',
  submitLabel = 'Submit Enquiry',
  showProject = true,
  showIntent = true,
  extraFields,
  onSuccess,
}: EnquiryFormProps) {
  const startedAt = useRef(Date.now());
  const [values, setValues] = useState({
    name: '',
    phone: '',
    email: '',
    project: defaultProject,
    intent: defaultIntent,
    country: '',
    position: '',
    experience: '',
    message: '',
    website: '', // honeypot — must stay empty
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ state: 'idle' });

  useEffect(() => {
    setValues((v) => ({ ...v, project: defaultProject }));
  }, [defaultProject]);

  const set = (k: keyof typeof values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: '' }));
  };

  function validate() {
    const er: Record<string, string> = {};
    if (values.name.trim().length < 2) er.name = 'Please enter your name';
    const digits = values.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) er.phone = 'Enter a valid phone number';
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) er.email = 'Enter a valid email';
    if ((kind === 'nri' || kind === 'career') && !values.email) er.email = 'Email is required';
    if (extraFields === 'nri' && !values.country.trim()) er.country = 'Country of residence';
    if (extraFields === 'career' && !values.position.trim()) er.position = 'Position you are applying for';
    setErrors(er);
    return Object.keys(er).length === 0;
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (status.state === 'sending' || !validate()) return;
    setStatus({ state: 'sending' });

    const payload = {
      ...values,
      kind,
      page: window.location.href,
      elapsed: Date.now() - startedAt.current,
    };

    try {
      if (import.meta.env.DEV && !import.meta.env.VITE_ENQUIRY_ENDPOINT) {
        // Local dev server cannot run PHP — simulate a successful send.
        console.info('[dev] enquiry payload (not sent):', payload);
        await new Promise((r) => setTimeout(r, 900));
      } else {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({ ok: false }));
        if (!res.ok || !data.ok) throw new Error(data.error || 'Unable to send');
      }
      setStatus({ state: 'sent' });
      onSuccess?.();
    } catch (err) {
      setStatus({
        state: 'error',
        message: err instanceof Error && err.message !== 'Failed to fetch' ? err.message : 'Network error',
      });
    }
  }

  if (status.state === 'sent') {
    return (
      <div className={`form-success tone-${tone}`} role="status">
        <div className="form-success-icon">
          <Check size={30} />
        </div>
        <h3>Thank you, {values.name.split(' ')[0]}.</h3>
        <p>
          {kind === 'career'
            ? 'We have received your details. Our HR team will get in touch if your profile matches an opening.'
            : 'Your enquiry has reached our team. A relationship manager will call you shortly.'}
        </p>
        <button
          type="button"
          className="link-arrow"
          onClick={() => {
            setValues((v) => ({ ...v, message: '' }));
            startedAt.current = Date.now();
            setStatus({ state: 'idle' });
          }}
        >
          Send another <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  return (
    <form className={`enquiry-form tone-${tone}`} onSubmit={submit} noValidate>
      <div className="field-row">
        <Field label="Full Name" error={errors.name}>
          <input placeholder=" " value={values.name} onChange={set('name')} autoComplete="name" required />
        </Field>
        <Field label="Phone Number" error={errors.phone}>
          <input placeholder=" " value={values.phone} onChange={set('phone')} type="tel" autoComplete="tel" inputMode="tel" required />
        </Field>
      </div>

      <Field label={kind === 'nri' || kind === 'career' ? 'Email Address' : 'Email Address (optional)'} error={errors.email}>
        <input placeholder=" " value={values.email} onChange={set('email')} type="email" autoComplete="email" />
      </Field>

      {extraFields === 'nri' && (
        <Field label="Country of Residence" error={errors.country}>
          <input placeholder=" " value={values.country} onChange={set('country')} autoComplete="country-name" />
        </Field>
      )}

      {extraFields === 'career' && (
        <div className="field-row">
          <Field label="Position Applying For" error={errors.position}>
            <input placeholder=" " value={values.position} onChange={set('position')} />
          </Field>
          <Field label="Experience (years)">
            <input placeholder=" " value={values.experience} onChange={set('experience')} inputMode="numeric" />
          </Field>
        </div>
      )}

      {(showProject || showIntent) && (
        <div className="field-row">
          {showProject && (
            <Field label="Interested In" filled>
              <select value={values.project} onChange={set('project')}>
                <option value="">Any project</option>
                <optgroup label="Ongoing">
                  {projects.filter((p) => p.status === 'ongoing').map((p) => (
                    <option key={p.slug} value={p.name}>{p.name}</option>
                  ))}
                </optgroup>
                <optgroup label="Completed">
                  {projects.filter((p) => p.status === 'completed').map((p) => (
                    <option key={p.slug} value={p.name}>{p.name}</option>
                  ))}
                </optgroup>
              </select>
            </Field>
          )}
          {showIntent && (
            <Field label="I’d like to" filled>
              <select value={values.intent} onChange={set('intent')}>
                {INTENTS.map((i) => (
                  <option key={i}>{i}</option>
                ))}
              </select>
            </Field>
          )}
        </div>
      )}

      <Field label={kind === 'career' ? 'About you / LinkedIn profile' : 'Message (optional)'}>
        <textarea placeholder=" " value={values.message} onChange={set('message')} rows={3} />
      </Field>

      {/* Honeypot: hidden from humans, bots fill it in */}
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
        </label>
      </div>

      {kind === 'career' && (
        <p className="form-note">
          Please email your resume to <a href={`mailto:${company.emails.info}`}>{company.emails.info}</a> with the
          position in the subject line.
        </p>
      )}

      {status.state === 'error' && (
        <p className="form-error" role="alert">
          Sorry, we couldn’t send that ({status.message}). Please try again or call{' '}
          <a href={telHref(company.phones[0])}>{company.phones[0]}</a>.
        </p>
      )}

      <button type="submit" className="btn btn-gold btn-block" disabled={status.state === 'sending'}>
        {status.state === 'sending' ? (
          <>
            <Loader2 size={18} className="spin" /> Sending…
          </>
        ) : (
          <>
            {submitLabel} <ArrowRight size={18} />
          </>
        )}
      </button>
      <p className="form-consent">
        By submitting, you agree to be contacted by {company.shortName} via call, SMS, WhatsApp or email.
      </p>
    </form>
  );
}

function Field({
  label,
  error,
  filled,
  children,
}: {
  label: string;
  error?: string;
  filled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className={`field ${error ? 'has-error' : ''} ${filled ? 'is-filled' : ''}`}>
      {children}
      <span className="field-label">{label}</span>
      <span className="field-line" />
      {error && <span className="field-error">{error}</span>}
    </label>
  );
}
