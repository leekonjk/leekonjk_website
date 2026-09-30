// Vercel Function: GET /api/auth
// Step 1 of the Decap CMS GitHub login. Redirects to GitHub's OAuth consent
// screen; GitHub sends the user back to /api/callback. Env vars: see .env.example.

export async function GET(request) {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  if (!clientId) {
    return new Response('GITHUB_OAUTH_CLIENT_ID is not set.', { status: 500 });
  }

  const origin = new URL(request.url).origin;
  const state = crypto.randomUUID();
  const authorize = new URL('https://github.com/login/oauth/authorize');
  authorize.searchParams.set('client_id', clientId);
  authorize.searchParams.set('redirect_uri', `${origin}/api/callback`);
  authorize.searchParams.set('scope', 'repo,user');
  authorize.searchParams.set('state', state);

  return new Response(null, {
    status: 302,
    headers: {
      Location: authorize.toString(),
      // Checked in /api/callback to block forged logins (CSRF).
      'Set-Cookie': `decap_oauth_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
    },
  });
}
