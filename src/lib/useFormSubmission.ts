import { useEffect, useRef, useState } from 'react';
import { sendForm, type FormDestination, type FormPayload } from './formSubmission';

type Status = 'idle' | 'pending' | 'submitted' | 'error';

export function useFormSubmission(destination: FormDestination = 'contact') {
  const [status, setStatus] = useState<Status>('idle');
  const pending = useRef<AbortController | null>(null);

  useEffect(() => () => {
    pending.current?.abort();
    pending.current = null;
  }, []);

  async function submit(payload: FormPayload): Promise<boolean> {
    // A second submit event can fire before React disables the button.
    if (pending.current || status === 'submitted') return false;
    const controller = new AbortController();
    pending.current = controller;
    setStatus('pending');
    const timer = window.setTimeout(() => controller.abort(), 20_000);
    let received = false;
    try {
      received = await sendForm(destination, payload, controller.signal);
    } catch {
      // A timeout or network error leaves the original fields available for retry.
    } finally {
      window.clearTimeout(timer);
    }
    if (pending.current !== controller) return false;
    pending.current = null;
    setStatus(received ? 'submitted' : 'error');
    return received;
  }

  function reset() {
    if (!pending.current) setStatus('idle');
  }

  return {
    submit,
    reset,
    submitting: status === 'pending',
    submitted: status === 'submitted',
    submitError: status === 'error' ? 'Something went wrong. Please email us directly at hello@faaxa.com' : '',
  };
}
