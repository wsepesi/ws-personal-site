'use server'

import { query } from '@/lib/db';
import { isIpRateLimited, RATE_LIMIT_MESSAGE } from '@/lib/rate-limit';
import { getText, HONEYPOT_FIELD, isValidEmail, MAX_MESSAGE_LENGTH } from '@/lib/validation';

export type ContactState = {
  success: boolean;
  message: string;
} | null;

const MAX_MESSAGES_PER_DAY = 5;
const SUCCESS = { success: true, message: "Message sent! I'll get back to you soon." };

export async function contact(
  prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  if (getText(formData, HONEYPOT_FIELD)) {
    return SUCCESS;
  }

  const email = getText(formData, 'email');
  const message = getText(formData, 'message');
  const subscribed = formData.get('subscribed') === 'on';

  if (!isValidEmail(email)) {
    return { success: false, message: 'Please enter a valid email address.' };
  }
  if (!message) {
    return { success: false, message: 'Please enter a message.' };
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return { success: false, message: `Please keep your message under ${MAX_MESSAGE_LENGTH} characters.` };
  }

  try {
    if (await isIpRateLimited()) {
      return { success: false, message: RATE_LIMIT_MESSAGE };
    }

    // Inserts nothing once this email has reached its daily limit
    const inserted = await query(
      `INSERT INTO submissions (email, message, subscribed)
       SELECT $1::text, $2::text, $3::boolean
       WHERE (
         SELECT count(*) FROM submissions
         WHERE lower(email) = lower($1::text)
           AND message IS NOT NULL
           AND created_at > now() - interval '1 day'
       ) < $4::int
       RETURNING id`,
      [email, message, subscribed, MAX_MESSAGES_PER_DAY]
    );
    return inserted.length > 0 ? SUCCESS : { success: false, message: RATE_LIMIT_MESSAGE };
  } catch (error) {
    console.error('Contact error:', error);
    return { success: false, message: 'Something went wrong. Please try again.' };
  }
}
