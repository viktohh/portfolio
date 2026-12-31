// Serves the static site and sends every other hostname (www., the old
// *.workers.dev address) to the canonical domain with a permanent redirect,
// keeping the path so links already shared still land on the right page.
// Plain http:// is upgraded to https:// too (the zone's "Always Use HTTPS" is off).
const CANONICAL = 'victorowolabi.com';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname !== CANONICAL || url.protocol !== 'https:') {
      url.hostname = CANONICAL;
      url.protocol = 'https:';
      url.port = '';
      return new Response(null, {
        status: 301,
        headers: {
          Location: url.toString(),
          'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
        },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
