import nodemailer from 'nodemailer';
import { env } from '~/env';

const contactEmailTo = 'goldlionpainting@gmail.com';
const mailFromName = 'Gold Lion Carpentry Website';

export type EstimateEmailData = {
  name: string;
  phone: string;
  email: string;
  address: string;
  zip: string;
  service: string;
  description: string;
};

export type EstimateAttachment = {
  filename: string;
  content: Buffer;
  contentType: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function getTransporter() {
  if (!env.SMTP_USER || !env.PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    auth: {
      user: env.SMTP_USER,
      pass: env.PASS,
    },
  });
}

function row(label: string, value: string) {
  return `
    <tr>
      <td style="padding: 10px; font-weight: bold; background: #f7f2e8; width: 170px;">${label}</td>
      <td style="padding: 10px; background: #fbfaf7;">${escapeHtml(value)}</td>
    </tr>`;
}

export function getEstimateRequestEmail(
  data: EstimateEmailData,
  photoCount: number
) {
  const safeDescription = escapeHtml(data.description).replaceAll(
    '\n',
    '<br />'
  );

  return `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #1f2124;">
      <div style="background: #0c0d0e; padding: 24px; border-bottom: 5px solid #e4ad42;">
        <h1 style="margin: 0; color: #e4ad42; font-size: 26px;">New Custom Carpentry Estimate Request</h1>
        <p style="margin: 8px 0 0; color: #dddddd;">Gold Lion Painting Inc carpentry landing page</p>
      </div>
      <div style="padding: 24px; background: #ffffff; border: 1px solid #e6e0d5;">
        <h2 style="margin: 0 0 16px; color: #d90000; font-size: 22px;">Customer Details</h2>
        <table style="width: 100%; border-collapse: collapse;">
          ${row('Full Name', data.name)}
          ${row('Phone', data.phone)}
          ${row('Email', data.email)}
          ${row('Property Address', data.address)}
          ${row('ZIP Code', data.zip)}
          ${row('Service', data.service)}
          ${row('Photos Attached', String(photoCount))}
        </table>
        <h2 style="margin: 24px 0 12px; color: #d90000; font-size: 22px;">Project Description</h2>
        <div style="padding: 16px; background: #f7f2e8; border-left: 4px solid #e4ad42; line-height: 1.6;">
          ${safeDescription}
        </div>
      </div>
    </div>
  `;
}

export async function sendEstimateEmail(
  data: EstimateEmailData,
  attachments: EstimateAttachment[]
): Promise<{ success: true } | { success: false; errorCode: string }> {
  const transporter = getTransporter();

  if (!transporter || !env.SMTP_USER) {
    return { success: false, errorCode: 'MISSING_SMTP_CONFIG' };
  }

  try {
    await transporter.sendMail({
      from: `"${mailFromName}" <${env.SMTP_USER}>`,
      to: contactEmailTo,
      replyTo: data.email,
      subject: `Carpentry estimate request: ${data.service} - ${data.name}`,
      html: getEstimateRequestEmail(data, attachments.length),
      attachments,
    });
    return { success: true };
  } catch {
    return { success: false, errorCode: 'EMAIL_ERROR' };
  }
}
