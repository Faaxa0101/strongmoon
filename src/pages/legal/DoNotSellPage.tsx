import { useState } from 'react';
import LegalLayout from './LegalLayout';
import HubSpotTracking from '../../components/HubSpotTracking';

const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzr4zJaYT2rfpFWygJ_vo6TBDSN_HHFd7nWGHgaKIWeLsVJmNfDpLw6XXOqPMizg9rGMA/exec';

export default function DoNotSellPage() {
  const [form, setForm] = useState({ name: '', email: '', state: '', request: 'opt-out' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ ...form, source: 'CCPA Do Not Sell or Share Request' }),
    }).catch(() => {});
    setSubmitted(true);
  };

  return (
    <>
      <HubSpotTracking />
    <LegalLayout
      title="Do Not Sell or Share My Personal Information"
      metaTitle="Do Not Sell or Share My Personal Information"
      metaDescription="Submit a CCPA / CPRA opt-out request to FAAXA Digital Marketing."
      lastUpdated="May 26, 2026"
    >
      <h2>Your Right to Opt Out</h2>
      <p>
        Under the California Consumer Privacy Act, as amended by the California Privacy Rights Act (CCPA/CPRA), and
        comparable state laws in Virginia (VCDPA), Colorado (CPA), Connecticut (CTDPA), Utah (UCPA), Texas (TDPSA),
        Oregon (OCPA), and Montana (MCDPA), you have the right to opt out of the "sale" or "sharing" of your
        personal information.
      </p>

      <h2>What We Share</h2>
      <p>
        FAAXA Digital Marketing does not sell personal information for money. We may "share" certain identifiers
        (such as IP address, cookie IDs, and device IDs) with advertising partners — including Google and Meta — for
        cross-context behavioral advertising as defined under the CPRA. Submitting this form opts you out.
      </p>

      <h2>Honoring Global Privacy Control (GPC)</h2>
      <p>
        If your browser sends a Global Privacy Control (GPC) signal, we treat that as a valid opt-out request for the
        device making the request. You do not need to submit this form to be opted out on that device, but submitting
        the form opts out across devices linked to the identity you provide.
      </p>

      <h2>Submit Your Request</h2>
      {submitted ? (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 my-6">
          <p className="text-green-900 font-semibold mb-1">Request received.</p>
          <p className="text-green-800 text-sm">
            We will process your opt-out within 15 business days as required by law and confirm by email. You may
            need to clear cookies on this device for the opt-out to take effect immediately.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="not-prose space-y-4 my-6 max-w-lg">
          <div>
            <label htmlFor="privacy-name" className="block text-sm font-semibold text-zinc-700 mb-1">Full Name</label>
            <input id="privacy-name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="privacy-email" className="block text-sm font-semibold text-zinc-700 mb-1">Email</label>
            <input id="privacy-email"
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="privacy-state" className="block text-sm font-semibold text-zinc-700 mb-1">State of Residence</label>
            <input id="privacy-state"
              required
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
              placeholder="e.g., California, Virginia"
              className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="privacy-request" className="block text-sm font-semibold text-zinc-700 mb-1">Request Type</label>
            <select id="privacy-request"
              value={form.request}
              onChange={(e) => setForm({ ...form, request: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="opt-out">Opt out of sale/sharing of my personal information</option>
              <option value="limit-sensitive">Limit use of sensitive personal information</option>
              <option value="know">Right to know what personal information you have about me</option>
              <option value="delete">Delete my personal information</option>
              <option value="correct">Correct my personal information</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-zinc-950 hover:bg-zinc-800 text-white font-bold py-4 rounded-lg transition-colors"
          >
            Submit Request
          </button>
          <p className="text-xs text-zinc-500">
            We will verify your identity before processing your request. Authorized agents may submit on your behalf
            with written authorization.
          </p>
        </form>
      )}

      <h2>Alternative Ways to Submit</h2>
      <ul>
        <li>Email: <a href="mailto:hello@faaxa.com">hello@faaxa.com</a> with subject line "CCPA Request"</li>
        <li>Phone: <a href="tel:+15165503139">(516) 550-3139</a></li>
        <li>Mail: Neurosia Limited, Unit B, 11/F, Yam Tze Commercial Building, 23 Thomson Road, Wan Chai, Hong Kong</li>
      </ul>

      <h2>Response Timeline</h2>
      <p>
        We will acknowledge your request within 10 business days and respond substantively within 45 days (extendable
        once by 45 days where reasonably necessary), as required by the CCPA/CPRA and comparable state laws.
      </p>

      <h2>Non-Discrimination</h2>
      <p>
        We will not discriminate against you for exercising your privacy rights. We will not deny you services, charge
        you a different price, or provide a different level of quality because you submitted a request.
      </p>
    </LegalLayout>
    </>
  );
}
