'use client';

import { type FormEvent, useState } from 'react';
import { serviceOptions } from '../content/carpentryContent';
import {
  allowedPhotoTypes,
  maxPhotoCount,
  maxPhotosTotalBytes,
} from '../content/estimateLimits';
import {
  businessEmail,
  businessPhoneDisplay,
  businessPhoneHref,
} from '../siteConfig';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const fieldClass =
  'w-full rounded-lg border border-white/20 bg-white px-4 py-3 text-[#0c0d0e] placeholder:text-[#6b6b6b] transition focus:border-[#e4ad42] focus:ring-2 focus:ring-[#e4ad42]/40 focus:outline-none';
const labelClass = 'text-sm font-bold text-[#dddddd]';

function validatePhotos(files: File[]) {
  if (files.length > maxPhotoCount) {
    return `Please attach up to ${maxPhotoCount} photos.`;
  }
  if (files.some((file) => !allowedPhotoTypes.includes(file.type))) {
    return 'Photos must be JPG, PNG, WEBP or HEIC images.';
  }
  const total = files.reduce((sum, file) => sum + file.size, 0);
  if (total > maxPhotosTotalBytes) {
    return 'Photos are too large. Keep them under 4 MB in total, or email them to us.';
  }
  return '';
}

export default function EstimateRequestForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const photos = formData
      .getAll('photos')
      .filter(
        (value): value is File => value instanceof File && value.size > 0
      );

    const photoError = validatePhotos(photos);
    if (photoError) {
      setErrorMessage(photoError);
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/estimate', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Unable to send estimate request.');
      }

      form.reset();
      setStatus('success');
    } catch {
      setErrorMessage(
        `We could not send the form. Please call ${businessPhoneDisplay} or email ${businessEmail}.`
      );
      setStatus('error');
    }
  }

  return (
    <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
      <Field id="estimate-name" label="Full Name">
        <input
          id="estimate-name"
          name="name"
          type="text"
          autoComplete="name"
          className={fieldClass}
          required
          minLength={2}
        />
      </Field>
      <Field id="estimate-phone" label="Phone">
        <input
          id="estimate-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className={fieldClass}
          required
          minLength={7}
        />
      </Field>
      <Field id="estimate-email" label="Email">
        <input
          id="estimate-email"
          name="email"
          type="email"
          autoComplete="email"
          className={fieldClass}
          required
        />
      </Field>
      <Field id="estimate-zip" label="ZIP Code">
        <input
          id="estimate-zip"
          name="zip"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          pattern="[0-9]{5}"
          title="Five-digit ZIP code"
          className={fieldClass}
          required
        />
      </Field>
      <Field id="estimate-address" label="Property Address" wide>
        <input
          id="estimate-address"
          name="address"
          type="text"
          autoComplete="street-address"
          className={fieldClass}
          required
        />
      </Field>
      <Field id="estimate-service" label="Select Service" wide>
        <select
          id="estimate-service"
          name="service"
          className={fieldClass}
          required
          defaultValue=""
        >
          <option value="" disabled>
            Choose a carpentry service
          </option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </Field>
      <Field id="estimate-description" label="Project Description" wide>
        <textarea
          id="estimate-description"
          name="description"
          rows={5}
          placeholder="Room, approximate size, style you like and any timing details"
          className={`${fieldClass} min-h-32 resize-y`}
          required
          minLength={5}
        />
      </Field>
      <Field id="estimate-photos" label="Upload Photos (optional)" wide>
        <input
          id="estimate-photos"
          name="photos"
          type="file"
          accept={allowedPhotoTypes.join(',')}
          multiple
          aria-describedby="estimate-photos-help"
          className="w-full rounded-lg border border-dashed border-white/30 bg-[#1f2124] px-4 py-3 text-sm text-[#dddddd] file:mr-4 file:rounded-md file:border-0 file:bg-[#e4ad42] file:px-3 file:py-2 file:font-bold file:text-[#0c0d0e]"
        />
        <p id="estimate-photos-help" className="text-xs text-[#dddddd]/75">
          Up to {maxPhotoCount} photos, 4 MB in total.
        </p>
      </Field>

      {/* Honeypot: hidden from people, filled by most bots. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="estimate-company">Company</label>
        <input
          id="estimate-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-3 sm:col-span-2">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full rounded-lg bg-[#d90000] px-5 py-4 text-lg font-black text-white shadow-[0_12px_22px_rgba(0,0,0,0.28)] transition hover:bg-[#e4ad42] hover:text-[#0c0d0e] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === 'submitting' ? 'Sending...' : 'Request My Free Estimate'}
        </button>
        <p aria-live="polite" className="text-sm leading-6 font-semibold">
          {status === 'success' ? (
            <span className="text-[#7ee2a0]">
              Thank you. Your estimate request was sent. We will contact you
              soon.
            </span>
          ) : null}
          {status === 'error' ? (
            <span className="text-[#ffb4b4]">{errorMessage}</span>
          ) : null}
        </p>
        <p className="text-sm text-[#dddddd]/85">
          Prefer to talk? Call{' '}
          <a
            href={businessPhoneHref}
            className="font-semibold text-[#e4ad42] underline underline-offset-4"
          >
            {businessPhoneDisplay}
          </a>
          .
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  wide = false,
  children,
}: {
  id: string;
  label: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`grid gap-2 ${wide ? 'sm:col-span-2' : ''}`}>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
    </div>
  );
}
