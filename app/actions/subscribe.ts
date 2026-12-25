'use server'

import { query } from '@/lib/db';
import { isIpRateLimited, RATE_LIMIT_MESSAGE } from '@/lib/rate-limit';
import { getText, HONEYPOT_FIELD, isValidEmail } from '@/lib/validation';

export type SubscribeState = {
  success: boolean;
  message: string;
} | null;

const SUCCESS = { success: true, message: 'Thanks for subscribing!' };

export async function subscribe(
  prevState: SubscribeState,
  formData: FormData
): Promise<SubscribeState> {
  if (getText(formData, HONEYPOT_FIELD)) {
    return SUCCESS;
  }

  const email = getText(formData, 'email');

  if (!isValidEmail(email)) {
    return { success: false, message: 'Please enter a valid email address.' };
  }

  try {
    if (await isIpRateLimited()) {
      return { success: false, message: RATE_LIMIT_MESSAGE };
    }

    // At most one subscribe row per email. The response is the same either way,
    // so it doesn't reveal who is already subscribed.
    await query(
      `INSERT INTO submissions (email, subscribed)
       SELECT $1::text, true
       WHERE NOT EXISTS (
         SELECT 1 FROM submissions WHERE lower(email) = lower($1::text) AND subscribed
       )`,
      [email]
    );
    return SUCCESS;
  } catch (error) {
    console.error('Subscribe error:', error);
    return { success: false, message: 'Something went wrong. Please try again.' };
  }
}
