import { useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons';
import { CONTACT } from 'config/site';
import { SECTION_IDS } from 'config/sections';
import { sendContact } from 'services/contact';
import { whatsappLink } from 'utils/whatsappLink';
import type { ContactForm } from 'services/contact';
import Section from 'components/ui/Section';
import ButtonLink from 'components/ui/ButtonLink';
import { Reveal } from 'components/ui/Reveal';
import styles from './Contact.module.scss';

const INTERESTS = ['automation', 'web', 'shop', 'app', 'other'] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Errors = Partial<Record<keyof ContactForm, string>>;

const FIELD_ORDER: (keyof ContactForm)[] = ['name', 'email', 'message'];

interface ContactProps {
  defaultInterest?: (typeof INTERESTS)[number];
}

export default function Contact({ defaultInterest = 'automation' }: ContactProps) {
  const { t } = useTranslation();
  const emptyForm: ContactForm = { name: '', company: '', email: '', interest: defaultInterest, message: '' };
  const [form, setForm] = useState<ContactForm>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const validate = () => {
    const next: Errors = {};
    if (!form.name.trim()) next.name = t('contact.form.errors.name');
    if (!EMAIL_PATTERN.test(form.email)) next.email = t('contact.form.errors.email');
    if (form.message.trim().length < 10) next.message = t('contact.form.errors.message');
    setErrors(next);
    const firstInvalid = FIELD_ORDER.find((field) => next[field]);
    if (firstInvalid) formRef.current?.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
    return !firstInvalid;
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    try {
      await sendContact({ ...form, interest: t(`contact.form.interests.${form.interest}`) });
      setForm(emptyForm);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <Section id={SECTION_IDS.contact} eyebrow={t('contact.eyebrow')} title={t('contact.title')} subtitle={t('contact.subtitle')}>
      <div className={styles.layout}>
        <Reveal as="aside" className={styles.direct}>
          <h3 className={styles.directTitle}>{t('contact.direct.title')}</h3>
          <p className={styles.directText}>{t('contact.direct.description')}</p>
          <ButtonLink href={whatsappLink(t('contact.whatsappDefault'))} external block>
            <FontAwesomeIcon icon={faWhatsapp} /> {t('contact.direct.whatsapp')}
          </ButtonLink>
          <ButtonLink href={`mailto:${CONTACT.email}`} variant="secondary" block>
            <FontAwesomeIcon icon={faEnvelope} /> {t('contact.direct.email')}
          </ButtonLink>
          <ButtonLink href={`tel:${CONTACT.phone}`} variant="secondary" block>
            <FontAwesomeIcon icon={faPhone} /> {CONTACT.phoneDisplay}
          </ButtonLink>
          <p className={styles.directEmail}>{CONTACT.email}</p>
          <p className={styles.directLocation}>
            <FontAwesomeIcon icon={faLocationDot} /> {t('contact.location')}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
        {status === 'sent' ? (
          <div className={styles.sent} role="status">
            <h3>{t('contact.sent.title')}</h3>
            <p>{t('contact.sent.message')}</p>
            <button type="button" className={styles.submit} onClick={() => setStatus('idle')}>
              {t('contact.sent.again')}
            </button>
          </div>
        ) : (
          <form ref={formRef} className={styles.form} onSubmit={onSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="name">{t('contact.form.name')}</label>
              <input id="name" name="name" value={form.name} onChange={onChange} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} required />
              {errors.name && <span id="name-error" className={styles.error}>{errors.name}</span>}
            </div>
            <div className={styles.field}>
              <label htmlFor="company">{t('contact.form.company')}</label>
              <input id="company" name="company" value={form.company} onChange={onChange} autoComplete="organization" />
            </div>
            <div className={styles.field}>
              <label htmlFor="email">{t('contact.form.email')}</label>
              <input id="email" name="email" type="email" value={form.email} onChange={onChange} autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} required />
              {errors.email && <span id="email-error" className={styles.error}>{errors.email}</span>}
            </div>
            <div className={styles.field}>
              <label htmlFor="interest">{t('contact.form.interest')}</label>
              <select id="interest" name="interest" value={form.interest} onChange={onChange}>
                {INTERESTS.map((interest) => (
                  <option key={interest} value={interest}>
                    {t(`contact.form.interests.${interest}`)}
                  </option>
                ))}
              </select>
            </div>
            <div className={`${styles.field} ${styles.full}`}>
              <label htmlFor="message">{t('contact.form.message')}</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={onChange}
                placeholder={t(defaultInterest === 'automation' ? 'contact.form.messagePlaceholder' : 'contact.form.messagePlaceholderWeb')}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
                required
              />
              {errors.message && <span id="message-error" className={styles.error}>{errors.message}</span>}
            </div>
            <div className={`${styles.full} ${styles.actions}`}>
              <button type="submit" className={styles.submit} disabled={status === 'sending'}>
                {status === 'sending' ? t('contact.form.sending') : t('contact.form.send')}
              </button>
              {status === 'error' && (
                <p className={styles.error} role="alert">
                  {t('contact.form.errors.send')}
                </p>
              )}
            </div>
          </form>
        )}
        </Reveal>
      </div>
    </Section>
  );
}
