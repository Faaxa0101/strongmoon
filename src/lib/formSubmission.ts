const endpoints = {
  contact: 'https://script.google.com/macros/s/AKfycbzr4zJaYT2rfpFWygJ_vo6TBDSN_HHFd7nWGHgaKIWeLsVJmNfDpLw6XXOqPMizg9rGMA/exec',
  pilot: 'https://script.google.com/macros/s/AKfycbwVhTK6EBTC0xbeTuyvpZfRZqDMA-_pHDDyaZEvCdFcWUrhgZCLVrsI_4vmI8L5d0d0fA/exec',
};

export type FormDestination = keyof typeof endpoints;
export type FormPayload = Record<string, string | readonly string[]>;

// Apps Script can serve an HTML sign-in or error page with HTTP 200.
// Only accept an explicit acknowledgment, including the plain-text variant.
function acknowledged(body: string): boolean {
  const positive = (value: unknown) =>
    value === true || (typeof value === 'string' && /^(ok|success)$/i.test(value.trim()));

  if (positive(body)) return true;
  let reply;
  try {
    reply = JSON.parse(body);
  } catch {
    return false;
  }
  if (!reply || typeof reply !== 'object') return positive(reply);
  if (reply.error || reply.success === false || reply.ok === false) return false;
  const flags = [reply.success, reply.ok, reply.status, reply.result].filter(value => value !== undefined);
  return flags.length > 0 && flags.every(positive);
}

export async function sendForm(
  destination: FormDestination,
  payload: FormPayload,
  signal: AbortSignal,
): Promise<boolean> {
  const response = await fetch(endpoints[destination], {
    method: 'POST',
    // A simple cross-origin POST avoids preflight while keeping the reply readable.
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify(payload),
    signal,
  });
  return response.ok && response.type !== 'opaque' && acknowledged(await response.text());
}
