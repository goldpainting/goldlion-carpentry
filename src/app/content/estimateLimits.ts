// Shared by the form and the API route. Vercel functions accept request
// bodies up to 4.5 MB, so the photos stay under 4 MB in total.
export const maxPhotoCount = 3;
export const maxPhotosTotalBytes = 4 * 1024 * 1024;
export const allowedPhotoTypes = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
];
