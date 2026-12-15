import {useRef, useState, type FormEvent} from 'react';
import {send} from '@emailjs/browser';

/** Uses the same ranch inbox service as the existing contact page. */
export function OfferQuestion() {
  const sending = useRef(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    if (fields.get('website')) return;
    const email = String(fields.get('email') || '').trim();
    const question = String(fields.get('question') || '').trim();
    if (!email || !question) return;
    sending.current = true;
    setStatus('sending');
    try {
      await send('service_m4c8dsf', 'template_50o5top', {
        name: String(fields.get('name') || '').trim() || 'Sampler shopper',
        email,
        reply_to: email,
        subject: 'Farm Fresh Sampler question',
        message: `Farm Fresh Sampler question\nReply to: ${email}\n\n${question}\n\nOffer: https://stisidoreranch.com/offers/farm-fresh-sampler`,
      }, {publicKey: 'TGRpFqeZKFbGA6xs6'});
      form.reset();
      setStatus('sent');
    } catch {
      // Keep the message in place so a failed send can be retried.
      setStatus('error');
    } finally {
      sending.current = false;
    }
  }

  const inputClass = 'mt-1 block w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-base text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-700';

  return (
    <div className="border-t border-stone-200 pt-5">
      <h2 className="text-lg font-semibold">Questions before you order?</h2>
      <p className="mt-1 text-sm text-stone-600">Ask Chris about the cuts or delivery to your area.</p>
      <a href="tel:5197036780" className="mt-3 inline-block font-semibold underline underline-offset-4">Call Chris to customize your bundle: 519-703-6780</a>
      <details className="mt-3">
        <summary className="w-fit cursor-pointer rounded-lg border border-stone-400 px-4 py-2 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Email Chris</summary>
        <form onSubmit={submit} className="mt-4 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">Name (optional)
              <input name="name" autoComplete="name" maxLength={100} className={inputClass} />
            </label>
            <label className="block text-sm font-medium">Your email
              <input name="email" type="email" autoComplete="email" required maxLength={254} className={inputClass} />
            </label>
          </div>
          <label className="block text-sm font-medium">What would you like to know?
            <textarea name="question" required maxLength={3000} rows={3} placeholder="For delivery questions, include your town or postal code." className={inputClass} />
          </label>
          <div hidden aria-hidden="true">
            <label>Leave this blank<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <p className="text-xs text-stone-600">Your question goes straight to Chris by email. He’ll reply to the address you enter.</p>
          <button type="submit" disabled={status === 'sending'} className="rounded-lg bg-stone-800 px-5 py-3 font-semibold text-white hover:bg-stone-700 disabled:opacity-60">
            {status === 'sending' ? 'Sending…' : 'Send my question'}
          </button>
          <div role="status" aria-live="polite">
            {status === 'sent' && <p className="text-sm text-green-800">Thanks! Your question has been sent to Chris.</p>}
            {status === 'error' && <p className="text-sm text-red-800">Your question couldn’t be sent. Please try again, or call <a className="underline" href="tel:5197036780">519-703-6780</a>.</p>}
          </div>
        </form>
      </details>
    </div>
  );
}
