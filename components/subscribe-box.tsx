'use client'

import { useState } from 'react';
import { subscribe, type SubscribeState } from '@/app/actions/subscribe';
import { HONEYPOT_FIELD, MAX_EMAIL_LENGTH } from '@/lib/validation';

export function SubscribeBox() {
  const [state, setState] = useState<SubscribeState>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setPending(true);
    setState(null);
    try {
      setState(await subscribe(null, formData));
    } catch {
      setState({ success: false, message: 'Something went wrong. Please try again.' });
    } finally {
      setPending(false);
    }
  }

  return (
    <div data-subscribe-box className="mt-8 pt-6 border-t border-black">
      {/* Always mounted so screen readers announce the message when it appears */}
      <div role="status">
        {state?.success && <p className="text-sm text-stone-600">{state.message}</p>}
      </div>

      {!state?.success && (
        <>
          <h3 className="text-lg font-text font-semibold mb-2">Subscribe</h3>
          <p className="text-sm text-stone-600 mb-3">Get notified when I publish new posts.</p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              name="email"
              aria-label="Email address"
              autoComplete="email"
              placeholder="your@email.com"
              maxLength={MAX_EMAIL_LENGTH}
              required
              className="flex-1 px-3 py-2 border border-black bg-transparent font-text text-sm focus:outline-hidden focus:ring-1 focus:ring-black"
            />
            <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <button
              type="submit"
              disabled={pending}
              className="px-4 py-2 border border-black bg-transparent text-black font-text text-sm hover:bg-black hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {pending ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
          {state?.success === false && (
            <p role="alert" className="mt-2 text-sm text-red-700">{state.message}</p>
          )}
        </>
      )}
    </div>
  );
}
