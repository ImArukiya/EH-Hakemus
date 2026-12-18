// _worker.js – Cloudflare Pages Worker
//
// Tämä tiedosto pyörii Cloudflaren palvelimella, ei käyttäjän selaimessa.
// Se lisää Groq API -avaimen sivulle turvallisesti ympäristömuuttujasta.
//
// Sinun EI tarvitse muokata tätä tiedostoa.
// Lisää avain Cloudflare-hallintapaneeliin:
//   Settings → Environment variables → GROQ_API_KEY

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Only intercept the main HTML page
    if (url.pathname === '/' || url.pathname === '/index.html') {
      const response = await env.ASSETS.fetch(request);
      const html     = await response.text();

      // Inject the key as a global before any other script runs.
      // If the variable is not set, an empty string is injected and
      // the AI check is silently skipped.
      const key     = env.GROQ_API_KEY || '';
      const snippet = `<script>window.GROQ_API_KEY=${JSON.stringify(key)};</script>`;
      const patched = html.replace('<script src="config.js"></script>', snippet + '<script src="config.js"></script>');

      return new Response(patched, {
        status:  response.status,
        headers: response.headers,
      });
    }

    // All other files (config.js, logo, etc.) are served as-is
    return env.ASSETS.fetch(request);
  },
};
