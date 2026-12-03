import { useState, type FormEvent } from 'react';
import { profile } from '../content/profile';
import { useLang } from '../i18n';

const endpoint: string | undefined = import.meta.env.VITE_FORMSPREE_ENDPOINT;
const field = 'mt-1 w-full rounded-xl border border-muted bg-bg p-3';

export default function ContactForm() {
  const { t } = useLang();
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!endpoint) {
      const subject = t('form.subject', { name: data.get('name') });
      const body = `${data.get('message')}\n\n${data.get('name')} <${data.get('email')}>`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }
    setStatus('sending');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <label>
        {t('form.name')}
        <input className={field} name="name" autoComplete="name" required />
      </label>
      <label>
        {t('form.email')}
        <input className={field} name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        {t('form.message')}
        <textarea className={field} name="message" rows={5} required />
      </label>
      <button type="submit" className="btn btn-solid self-start" disabled={status === 'sending'}>
        {status === 'sending' ? t('form.sending') : t('form.send')}
      </button>
      {!endpoint && <p className="text-sm text-muted">{t('form.mailtoNote')}</p>}
      <p role="status">
        {status === 'sent' && t('form.sent')}
        {status === 'error' && t('form.error')}
      </p>
    </form>
  );
}
