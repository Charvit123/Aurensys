'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icon';
import { site } from '@/data/site';
import { services } from '@/data/services';
import styles from './ContactForm.module.css';

const budgets = ['Not sure yet', 'Under $5k', '$5k – $15k', '$15k – $50k', '$50k+'];
const initial = { name: '', email: '', company: '', budget: budgets[0], message: '', interests: [], botcheck: false };

// Messages are delivered by Web3Forms (https://web3forms.com) to the inbox that owns this access key.
// The key is meant to be public (Web3Forms requires the request to come from the browser).
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

export default function ContactForm() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const toggleInterest = (title) =>
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(title) ? f.interests.filter((i) => i !== title) : [...f.interests, title],
    }));

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = 'Please tell us your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = 'Please enter a valid email address.';
    if (form.message.trim().length < 10) er.message = 'A few more details help us reply properly (10+ characters).';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Honeypot: real visitors never see or tick this box; bots that fill every field do.
    if (form.botcheck) {
      setStatus('sent');
      return;
    }

    const fields = {
      Name: form.name.trim(),
      Email: form.email.trim(),
      Company: form.company.trim() || '—',
      Budget: form.budget,
      'Interested in': form.interests.join(', ') || '—',
      Message: form.message.trim(),
    };

    if (!WEB3FORMS_KEY) {
      // Not configured (e.g. local dev without .env.local): open the visitor's email app instead.
      const body = Object.entries(fields)
        .map(([k, v]) => (k === 'Message' ? `\n${v}` : `${k}: ${v}`))
        .join('\n');
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        `Project enquiry from ${fields.Name}`
      )}&body=${encodeURIComponent(body)}`;
      setStatus('sent');
      return;
    }

    try {
      setStatus('sending');
      const res = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New project enquiry from ${fields.Name}`,
          from_name: 'Aurensys website',
          replyto: fields.Email, // "Reply" in your inbox goes straight to the visitor
          botcheck: false,
          ...fields,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || `HTTP ${res.status}`);
      setStatus('sent');
      setForm(initial);
    } catch (err) {
      console.error('Contact form error:', err);
      setStatus('error');
    }
  };

  return (
    <div className={styles.wrap}>
      <AnimatePresence mode="wait">
        {status === 'sent' ? (
          <motion.div
            key="sent"
            className={styles.success}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <span className={styles.successIcon}>
              <Icon name="check" size={28} strokeWidth={2.2} />
            </span>
            <h3>Thanks — message on its way.</h3>
            <p className="muted">
              {WEB3FORMS_KEY
                ? 'We’ve received your enquiry and will reply within 24 hours.'
                : `Your email app should have opened with the message ready. If not, write to us at ${site.email}.`}
            </p>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStatus('idle')}>
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            className={styles.form}
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className={styles.row}>
              <Field label="Your name" error={errors.name}>
                <input name="name" value={form.name} onChange={update} autoComplete="name" placeholder="Jane Doe" />
              </Field>
              <Field label="Work email" error={errors.email}>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={update}
                  autoComplete="email"
                  placeholder="jane@company.com"
                />
              </Field>
            </div>

            <div className={styles.row}>
              <Field label="Company" optional>
                <input name="company" value={form.company} onChange={update} autoComplete="organization" placeholder="Company name" />
              </Field>
              <Field label="Estimated budget">
                <select name="budget" value={form.budget} onChange={update}>
                  {budgets.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </Field>
            </div>

            <fieldset className={styles.fieldset}>
              <legend className={styles.label}>What can we help with?</legend>
              <div className={styles.chips}>
                {services.map((s) => {
                  const on = form.interests.includes(s.title);
                  return (
                    <button
                      key={s.title}
                      type="button"
                      className={`${styles.chip} ${on ? styles.chipOn : ''}`}
                      aria-pressed={on}
                      onClick={() => toggleInterest(s.title)}
                    >
                      {on && <Icon name="check" size={14} strokeWidth={2.4} />}
                      {s.title}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <Field label="Tell us about your project" error={errors.message}>
              <textarea
                name="message"
                rows={5}
                value={form.message}
                onChange={update}
                placeholder="What are you building, who is it for, and what does success look like?"
              />
            </Field>

            {/* Honeypot (spam trap): hidden from people and screen readers */}
            <input
              type="checkbox"
              name="botcheck"
              checked={form.botcheck}
              onChange={(e) => setForm((f) => ({ ...f, botcheck: e.target.checked }))}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ display: 'none' }}
            />

            {status === 'error' && (
              <p className={styles.formError} role="alert">
                Something went wrong sending your message. Please try again or email {site.email}.
              </p>
            )}

            <button type="submit" className={`btn btn-primary ${styles.submit}`} disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
              <Icon name="arrow" size={16} />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, error, optional, children }) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>
        {label}
        {optional && <em>Optional</em>}
      </span>
      <span className={`${styles.control} ${error ? styles.invalid : ''}`}>{children}</span>
      {error && <span className={styles.error}>{error}</span>}
    </label>
  );
}
