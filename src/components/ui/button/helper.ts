export function extractEmail({ input }: { input: string | undefined }) {
  return input?.replace('mailto:', '').split('?')?.[0];
}

export function extractPhoneNumber({ input }: { input: string | undefined }) {
  return input?.replace('tel:', '');
}

// What an `href` points to. Only the scheme or the file ending decides, so a
// host or path that merely contains "tel" or "https" is not mistaken for one.
export function getLinkKind(href: string | undefined) {
  if (!href) return undefined;
  if (href.startsWith('mailto:')) return 'mail';
  if (href.startsWith('tel:')) return 'phone';
  if (/^https?:\/\/|\.pdf($|[?#])/.test(href)) return 'external';

  return 'internal';
}
