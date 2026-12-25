// Shared by the forms and their server actions, so keep it free of server-only imports.
export const MAX_EMAIL_LENGTH = 254;
export const MAX_MESSAGE_LENGTH = 5000;

// Hidden field that people never see, so only bots fill it in
export const HONEYPOT_FIELD = 'topic';

// Entries can be missing or File objects. Browsers submit newlines as CRLF, which
// would otherwise make a message longer than the textarea's maxLength allowed.
export function getText(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === 'string' ? value.replace(/\r\n/g, '\n').trim() : '';
}

export function isValidEmail(email: string): boolean {
  return email.length <= MAX_EMAIL_LENGTH && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
