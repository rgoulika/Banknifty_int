export default {
  async fetch(request) {
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'access-token, client-id, Content-Type, Accept',
        }
      });
    }
    const url = new URL(request.url);
    const dhanUrl = 'https://api.dhan.co' + url.pathname + url.search;
    const headers = new Headers();
    headers.set('Content-Type', 'application/json');
    const t = request.headers.get('access-token');
    const c = request.headers.get('client-id');
    if (t) headers.set('access-token', t);
    if (c) headers.set('client-id', c);
    const body = request.method === 'POST' ? await request.text() : undefined;
    const res = await fetch(dhanUrl, { method: request.method, headers, body });
    const data = await res.text();
    return new Response(data, {
      status: res.status,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      }
    });
  }
};
