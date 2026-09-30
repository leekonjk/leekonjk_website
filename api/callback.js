// Vercel Function: GET /api/callback
// Step 2 of the Decap CMS GitHub login. Swaps GitHub's one-time code for an
// access token and hands it to the /admin window via postMessage, using the
// handshake Decap expects ("authorizing:github" → "authorization:github:…").

const page = (status, content) => {
  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  const html = `<!doctype html><html><body><script>
(function () {
  var message = ${JSON.stringify(message)};
  var origin = window.location.origin; // /admin lives on the same site
  function receive(e) {
    if (e.origin !== origin) return; // never hand the token to another site
    window.opener.postMessage(message, origin);
    window.removeEventListener('message', receive, false);
  }
  window.addEventListener('message', receive, false);
  window.opener.postMessage('authorizing:github', origin);
})();
</script><p>${status === 'success' ? 'Logged in — you can close this window.' : 'Login failed.'}</p></body></html>`;
  return new Response(html, {
    status: status === 'success' ? 200 : 400,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Set-Cookie': 'decap_oauth_state=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0',
    },
  });
};

export async function GET(request) {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  const clientSecret = process.env.GITHUB_OAUTH_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return page('error', { message: 'GitHub OAuth env vars are not set.' });
  }

  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const cookie = request.headers.get('cookie') || '';
  const expected = /(?:^|;\s*)decap_oauth_state=([^;]+)/.exec(cookie)?.[1];

  if (!code || !state || state !== expected) {
    return page('error', { message: 'Invalid login state. Please try again.' });
  }

  try {
    const res = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: `${url.origin}/api/callback`,
      }),
    });
    const data = await res.json();
    if (!data.access_token) {
      return page('error', { message: data.error_description || 'GitHub did not return a token.' });
    }
    return page('success', { token: data.access_token, provider: 'github' });
  } catch (err) {
    console.error('OAuth exchange failed', err);
    return page('error', { message: 'Could not reach GitHub. Please try again.' });
  }
}
