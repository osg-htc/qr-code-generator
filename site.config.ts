/**
 * What this site is.
 *
 * `app/layout.tsx`, `app/manifest.ts` and `app/not-found.tsx` read from this
 * module, so changing the name, description or contact is a one-place edit.
 */
export const siteConfig = {
  name: 'QR Code Generator',
  shortName: 'QR Code',
  description: 'Generate QR codes privately, entirely in your browser',
  locale: 'en_US',
  /** Contact address for the 404 page. */
  email: 'chtc@wisc.edu',
} as const;
