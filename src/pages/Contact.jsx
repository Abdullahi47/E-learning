import { useState } from 'react';
import { FiFacebook, FiInstagram, FiLinkedin, FiMail, FiMapPin, FiPhone, FiTwitter } from 'react-icons/fi';
import Button from '../components/Button.jsx';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const update = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Valid email is required.';
    if (!form.subject.trim()) nextErrors.subject = 'Subject is required.';
    if (form.message.trim().length < 10) nextErrors.message = 'Message must be at least 10 characters.';
    return nextErrors;
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSuccess('Your message has been sent successfully.');
      setForm(initialForm);
    }
  };

  return (
    <section className="section-padding">
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="eyebrow">Contact us</p>
          <h1 className="section-title">We would love to hear from you.</h1>
          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">Send a question about courses, certificates, partnerships, or student support.</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
          <form onSubmit={submit} className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" error={errors.name}>
                <input className="input-field" value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="Your name" />
              </Field>
              <Field label="Email" error={errors.email}>
                <input className="input-field" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="you@example.com" />
              </Field>
            </div>
            <div className="mt-5">
              <Field label="Subject" error={errors.subject}>
                <input className="input-field" value={form.subject} onChange={(event) => update('subject', event.target.value)} placeholder="How can we help?" />
              </Field>
            </div>
            <div className="mt-5">
              <Field label="Message" error={errors.message}>
                <textarea className="input-field min-h-40 resize-y" value={form.message} onChange={(event) => update('message', event.target.value)} placeholder="Write your message..." />
              </Field>
            </div>
            {success && <p className="mt-4 rounded-lg bg-teal-50 p-3 text-sm font-bold text-teal-700 dark:bg-teal-950 dark:text-teal-200">{success}</p>}
            <Button type="submit" className="mt-6">Send Message</Button>
          </form>

          <div className="grid gap-6">
            <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
              <div className="grid h-64 place-items-center rounded-lg bg-slate-100 text-center text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                Google Map Placeholder
              </div>
            </div>
            <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
              <div className="grid gap-4 text-slate-600 dark:text-slate-300">
                <p className="flex gap-3"><FiMapPin className="mt-1 text-primary" /> 214 Innovation Avenue, Nairobi, Kenya</p>
                <p className="flex gap-3"><FiPhone className="mt-1 text-primary" /> +254 700 123 456</p>
                <p className="flex gap-3"><FiMail className="mt-1 text-primary" /> hello@learnsphere.edu</p>
              </div>
              <div className="mt-6 flex gap-3">
                {[FiFacebook, FiTwitter, FiInstagram, FiLinkedin].map((Icon, index) => (
                  <a key={index} href="#" className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-primary transition hover:bg-primary hover:text-white dark:bg-slate-800" aria-label="Social media link">
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">{label}</span>
      {children}
      {error && <span className="mt-2 block text-sm font-semibold text-red-600">{error}</span>}
    </label>
  );
}
