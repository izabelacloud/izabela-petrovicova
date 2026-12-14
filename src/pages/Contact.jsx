import RouteIcon from '../components/RouteIcon';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

import ContourDivider from '../components/ContourDivider';
import CalendlyEmbed from '../components/CalendlyEmbed';
import { validateEmail } from '../utils/helpers';

const initialState = { name: '', email: '', subject: '', message: '' };
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
const SHOW_ATTACHMENTS = false;
const SHOW_CALENDLY = false;
const CALENDLY_URL = 'https://calendly.com/izabelapetrovicova';

export default function Contact({ embedded = false }) {
  const { t } = useTranslation();
  const [formState, setFormState] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  function validate(state) {
    const nextErrors = {};
    if (!state.name.trim()) nextErrors.name = 'contact.nameRequired';
    if (!state.email.trim()) {
      nextErrors.email = 'contact.emailRequired';
    } else if (!validateEmail(state.email)) {
      nextErrors.email = 'contact.emailInvalid';
    }
    if (!state.subject.trim()) nextErrors.subject = 'contact.subjectRequired';
    if (!state.message.trim()) nextErrors.message = 'contact.messageRequired';
    return nextErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  }

  function addFiles(newFiles) {
    setFiles((prev) => [...prev, ...Array.from(newFiles)]);
  }

  function removeFile(index) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  function handleFileInputChange(e) {
    if (e.target.files.length) addFiles(e.target.files);
    e.target.value = '';
  }

  function handleDragOver(e) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave() {
    setIsDragging(false);
  }

  function handleDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validate(formState);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus('preview');
      return;
    }
    setStatus('sending');
    try {
      const data = new FormData();
      data.append('access_key', WEB3FORMS_ACCESS_KEY);
      data.append('subject', formState.subject);
      data.append('name', formState.name);
      data.append('email', formState.email);
      data.append('message', formState.message);
      files.forEach((file) => data.append('attachment', file));

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      const result = await response.json();
      if (response.ok && result.success) {
        setStatus('success');
        setFormState(initialState);
        setFiles([]);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  const fields = [
    { name: 'name', labelKey: 'nameLabel', type: 'text' },
    { name: 'email', labelKey: 'emailLabel', type: 'email' },
    { name: 'subject', labelKey: 'subjectLabel', type: 'text' },
  ];

  return (
    <section>
      {!embedded && <p className="lead">{t('contact.subtitle')}</p>}

      <form onSubmit={handleSubmit} noValidate className="max-w-lg space-y-5">
        {fields.map((field) => (
          <div key={field.name}>
            <label
              htmlFor={field.name}
              className="mb-1.5 block text-sm font-semibold"
            >
              {t(`contact.${field.labelKey}`)}
            </label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              value={formState[field.name]}
              onChange={handleChange}
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={
                errors[field.name] ? `${field.name}-error` : undefined
              }
              className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 outline-none transition-shadow focus:border-accent focus:ring-2 focus:ring-accent/30 dark:border-white/10 dark:bg-white/5"
            />
            {errors[field.name] && (
              <p
                id={`${field.name}-error`}
                className="mt-1 text-sm text-red-500"
              >
                {t(errors[field.name])}
              </p>
            )}
          </div>
        ))}

        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block text-sm font-semibold"
          >
            {t('contact.messageLabel')}
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={formState.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 outline-none transition-shadow focus:border-accent focus:ring-2 focus:ring-accent/30 dark:border-white/10 dark:bg-white/5"
          />
          {errors.message && (
            <p id="message-error" className="mt-1 text-sm text-red-500">
              {t(errors.message)}
            </p>
          )}
        </div>

        {SHOW_ATTACHMENTS && (
          <div>
            <label className="mb-1.5 block text-sm font-semibold">
              {t('contact.attachmentsLabel')}
            </label>
            <label
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-8 text-center transition-colors ${
                isDragging
                  ? 'border-accent bg-accent/5'
                  : 'border-black/10 dark:border-white/10'
              }`}
            >
              <input
                type="file"
                multiple
                onChange={handleFileInputChange}
                className="hidden"
              />
              <p className="text-sm text-ink/60 dark:text-stone">
                {t('contact.dragDropText')}
              </p>
            </label>

            {files.length > 0 && (
              <ul className="mt-3 space-y-2">
                {files.map((file, index) => (
                  <li
                    key={`${file.name}-${index}`}
                    className="flex items-center justify-between rounded-lg border border-black/10 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5"
                  >
                    <span className="truncate">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="ml-3 shrink-0 font-semibold text-red-500 hover:text-red-600"
                    >
                      {t('contact.removeButton')}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="trailSubmit rounded-full bg-accent px-6 py-2.5 font-bold text-ink shadow-sm transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RouteIcon />{' '}
          {status === 'sending'
            ? t('contact.sendingButton')
            : t('contact.sendButton')}
        </button>

        <div role="status">
          {status === 'preview' && <p>{t('site.preview')}</p>}
        </div>
        <AnimatePresence>
          {status === 'success' && (
            <motion.p
              role="status"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-sm font-semibold text-accent"
            >
              {t('contact.successMessage')}
            </motion.p>
          )}
          {status === 'error' && (
            <motion.p
              role="status"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-sm font-semibold text-red-500"
            >
              {t('contact.errorMessage')}
            </motion.p>
          )}
        </AnimatePresence>
      </form>

      {SHOW_CALENDLY && (
        <>
          <ContourDivider className="my-14 text-accent" />

          <div>
            <h2 className="font-display text-2xl font-medium">
              {t('contact.scheduleHeading')}
            </h2>
            <p className="mt-2 max-w-lg text-ink/60 dark:text-stone">
              {t('contact.scheduleSubtitle')}
            </p>
            <div className="mt-6">
              <CalendlyEmbed url={CALENDLY_URL} />
            </div>
          </div>
        </>
      )}
    </section>
  );
}
