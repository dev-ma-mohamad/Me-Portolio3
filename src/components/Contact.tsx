import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { usePreferences } from '../context/PreferencesContext';
import { PROFILE } from '../data/profile';
import type { ContactFormErrors, ContactFormValues } from '../types';
import {
  buildMailtoUrl,
  formatMessageForClipboard,
  validateContactForm,
} from '../utils/portfolioLogic';
import { RevealText } from './AnimatedText';

export function Contact() {
  const { t } = usePreferences();
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [copied, setCopied] = useState(false);

  const errorMessageFor = (field: keyof ContactFormErrors): string | undefined => {
    const code = errors[field];
    if (!code) return undefined;
    if (field === 'name') return t.contact.validationName;
    if (field === 'email') return t.contact.validationEmail;
    if (field === 'subject') return t.contact.validationSubject;
    return t.contact.validationMessage;
  };

  const handleSubmitMailto = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    window.location.href = buildMailtoUrl(PROFILE.email, values);
  };

  const handleCopyMessage = async () => {
    const validation = validateContactForm(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    const formatted = formatMessageForClipboard(values);
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      // Clipboard API may be blocked in restricted frames
      setCopied(false);
    }
  };

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (copied) setCopied(false);
  };

  return (
    <section
      id="contact"
      className="bg-[#F8F8F8] py-20 lg:py-24 dark:bg-[#080808]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Direct Channels Column */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              <span className="tabular-nums text-emerald-600 dark:text-emerald-400">{t.contact.index}</span>{' '}
              <RevealText text={t.contact.title} />
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              {t.contact.subtitle}
            </p>

            <div className="mt-10 space-y-6 border-t border-neutral-200 pt-8 dark:border-white/10">
              <h3 className="font-display text-sm font-semibold text-neutral-950 dark:text-white">
                {t.contact.directTitle}
              </h3>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">{t.contact.emailLabel}</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-medium text-neutral-900 transition-colors hover:text-emerald-600 dark:text-neutral-100 dark:hover:text-emerald-400"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Github className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">{t.contact.githubLabel}</p>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-neutral-900 transition-colors hover:text-emerald-600 dark:text-neutral-100 dark:hover:text-emerald-400"
                  >
                    github.com/{PROFILE.githubUsername}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Linkedin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">{t.contact.linkedinLabel}</p>
                  {PROFILE.linkedinUrl ? (
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-neutral-900 transition-colors hover:text-emerald-600 dark:text-neutral-100 dark:hover:text-emerald-400"
                    >
                      {PROFILE.linkedinLabel}
                    </a>
                  ) : (
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      {t.contact.linkedinPendingNote}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Honest Contact Composer Column */}
          <div className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmitMailto}
              className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-[#121212]"
            >
              <p className="mb-6 rounded-lg border border-neutral-200 bg-[#F8F8F8] p-3.5 text-xs leading-relaxed text-neutral-600 dark:border-white/10 dark:bg-[#080808] dark:text-neutral-400">
                {t.contact.honestyNote}
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-neutral-700 dark:text-neutral-200"
                  >
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder={t.contact.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-neutral-200 bg-[#F8F8F8] px-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-emerald-500 focus:outline-none dark:border-white/10 dark:bg-[#080808] dark:text-white dark:placeholder:text-neutral-500"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errorMessageFor('name')}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-neutral-700 dark:text-neutral-200"
                  >
                    {t.contact.emailInputLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder={t.contact.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-neutral-200 bg-[#F8F8F8] px-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-emerald-500 focus:outline-none dark:border-white/10 dark:bg-[#080808] dark:text-white dark:placeholder:text-neutral-500"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errorMessageFor('email')}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-neutral-700 dark:text-neutral-200"
                >
                  {t.contact.subjectLabel}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  placeholder={t.contact.subjectPlaceholder}
                  aria-invalid={Boolean(errors.subject)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-neutral-200 bg-[#F8F8F8] px-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-emerald-500 focus:outline-none dark:border-white/10 dark:bg-[#080808] dark:text-white dark:placeholder:text-neutral-500"
                />
                {errors.subject && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errorMessageFor('subject')}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-neutral-700 dark:text-neutral-200"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full rounded-lg border border-neutral-200 bg-[#F8F8F8] p-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-emerald-500 focus:outline-none dark:border-white/10 dark:bg-[#080808] dark:text-white dark:placeholder:text-neutral-500"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errorMessageFor('message')}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-emerald-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.openEmailApp}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-neutral-300 bg-transparent px-5 text-sm font-semibold text-neutral-800 transition-colors hover:bg-neutral-100 dark:border-white/15 dark:text-neutral-100 dark:hover:bg-white/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                      <span>{t.contact.copiedSuccess}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>{t.contact.copyMessage}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
