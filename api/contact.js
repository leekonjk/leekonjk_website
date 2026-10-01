// Vercel Function: POST /api/contact
// Sends contact-form enquiries through Resend (https://resend.com) so the API
// key stays on the server. Vercel deploys files in /api automatically; the
// Astro site itself stays fully static. Env vars: see .env.example.

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// ---------------------------------------------------------------------
// Spam filter. Bots post the same bait to thousands of contact forms; the
// checks below catch the common shapes without asking visitors to do anything.
// ---------------------------------------------------------------------
const LINK = /\b(?:https?:\/\/|www\.)\S+/gi;
// Link shorteners hide where a link goes; real enquiries link to the thing itself.
const SHORTENER =
  /\b(?:tinyurl\.com|bit\.ly|t\.co|goo\.gl|is\.gd|cutt\.ly|rb\.gy|ow\.ly|t\.ly|tiny\.cc|shorturl\.at|rebrand\.ly|v\.gd|s\.id|clck\.ru)\//i;
const BAIT = /\b(?:intimate|nude|naked|sexy|private)\s+(?:photos?|pics?|pictures?|videos?)\b/i;
const MAX_LINKS = 2;
/** Nobody fills in a name, an email and a message in under three seconds. */
const MIN_FILL_MS = 3000;

/**
 * Why a submission looks like spam, or null if it looks fine.
 * `silent` reasons get a fake "sent" reply so the bot learns nothing;
 * the others are things a real person could do, so they get told.
 */
function spamReason({ name, message, elapsed }) {
  const links = message.match(LINK) ?? [];
  if (BAIT.test(message)) return { reason: 'bait phrase', silent: true };
  if (LINK.test(name)) return { reason: 'link in name', silent: true };
  LINK.lastIndex = 0;
  if (elapsed !== null && elapsed < MIN_FILL_MS) return { reason: 'filled too fast', silent: true };
  // The form's script always sends `elapsed`; a post without it and with a link is a bot.
  if (elapsed === null && links.length > 0) return { reason: 'link without form timing', silent: true };
  if (SHORTENER.test(message)) {
    return { reason: 'link shortener', message: 'Please use full links instead of shortened ones (like tinyurl or bit.ly), then send again.' };
  }
  if (links.length > MAX_LINKS) {
    return { reason: 'too many links', message: `Please include at most ${MAX_LINKS} links, then send again.` };
  }
  return null;
}

export async function POST(request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || 'Leekon Studio <onboarding@resend.dev>';

  if (!apiKey || !to) {
    console.error('Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set');
    return json({ success: false, message: 'Email is not configured on the server.' }, 500);
  }

  let data;
  try {
    data = await request.formData();
  } catch {
    return json({ success: false, message: 'Invalid form data.' }, 400);
  }

  // Honeypot: real visitors never tick this hidden box.
  if (data.get('botcheck')) return json({ success: true });

  const name = String(data.get('name') ?? '').trim();
  const email = String(data.get('email') ?? '').trim();
  const projectType = String(data.get('project_type') ?? '').trim();
  const message = String(data.get('message') ?? '').trim();

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ success: false, message: 'Please fill in your name, a valid email and a message.' }, 400);
  }

  // How long the form was open before it was sent, in ms (set by the form's script).
  const rawElapsed = data.get('elapsed');
  const elapsed = rawElapsed !== null && /^\d+$/.test(String(rawElapsed)) ? Number(rawElapsed) : null;
  const spam = spamReason({ name, message, elapsed });
  if (spam) {
    console.warn(`Contact form: blocked as spam (${spam.reason})`);
    return spam.silent ? json({ success: true }) : json({ success: false, message: spam.message }, 400);
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: to.split(',').map((s) => s.trim()),
      reply_to: email,
      subject: `New enquiry from ${name} — ${projectType || 'leekon.studio'}`,
      text: `Name: ${name}\nEmail: ${email}\nNeed: ${projectType}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${escapeHtml(name)}<br><strong>Email:</strong> ${escapeHtml(email)}<br><strong>Need:</strong> ${escapeHtml(projectType)}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    }),
  });

  if (!res.ok) {
    console.error('Resend error', res.status, await res.text());
    return json({ success: false, message: 'Could not send the message.' }, 502);
  }

  return json({ success: true });
}
