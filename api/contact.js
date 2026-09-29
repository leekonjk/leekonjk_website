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
