import { NextResponse } from 'next/server';
import { z } from 'zod';
import { sendEstimateEmail } from '~/server/email';
import { serviceOptions } from '../../content/carpentryContent';
import {
  allowedPhotoTypes,
  maxPhotoCount,
  maxPhotosTotalBytes,
} from '../../content/estimateLimits';

export const maxDuration = 30;

const estimateRequestSchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(40),
  email: z.email().max(200),
  address: z.string().trim().min(3).max(200),
  zip: z
    .string()
    .trim()
    .regex(/^\d{5}$/),
  service: z.enum(serviceOptions),
  description: z.string().trim().min(5).max(4000),
});

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === 'string' ? value : '';
}

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'REQUEST_ERROR' },
      { status: 400 }
    );
  }

  // Honeypot filled: answer as if it worked and send nothing.
  if (text(formData, 'company').length > 0) {
    return NextResponse.json({ ok: true });
  }

  const parsed = estimateRequestSchema.safeParse({
    name: text(formData, 'name'),
    phone: text(formData, 'phone'),
    email: text(formData, 'email'),
    address: text(formData, 'address'),
    zip: text(formData, 'zip'),
    service: text(formData, 'service'),
    description: text(formData, 'description'),
  });

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'VALIDATION_ERROR' },
      { status: 400 }
    );
  }

  const photos = formData
    .getAll('photos')
    .filter((value): value is File => value instanceof File && value.size > 0);
  const totalBytes = photos.reduce((sum, file) => sum + file.size, 0);

  if (
    photos.length > maxPhotoCount ||
    totalBytes > maxPhotosTotalBytes ||
    photos.some((file) => !allowedPhotoTypes.includes(file.type))
  ) {
    return NextResponse.json(
      { ok: false, error: 'INVALID_PHOTOS' },
      { status: 400 }
    );
  }

  const attachments = await Promise.all(
    photos.map(async (file, index) => ({
      filename: `project-photo-${index + 1}.${file.type.split('/')[1] ?? 'jpg'}`,
      content: Buffer.from(await file.arrayBuffer()),
      contentType: file.type,
    }))
  );

  const result = await sendEstimateEmail(parsed.data, attachments);

  if (!result.success) {
    const status = result.errorCode === 'MISSING_SMTP_CONFIG' ? 503 : 500;
    return NextResponse.json(
      { ok: false, error: result.errorCode },
      { status }
    );
  }

  return NextResponse.json({ ok: true });
}
