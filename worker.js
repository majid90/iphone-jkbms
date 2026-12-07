const TARGET = "http://iot.jk-bms.com";

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders() });
    }

    const targetUrl = TARGET + url.pathname + url.search;
    const headers = new Headers(request.headers);
    headers.delete("host");

    const init = {
      method: request.method,
      headers,
      body: ["GET", "HEAD"].includes(request.method) ? undefined : await request.text(),
    };

    const resp = await fetch(targetUrl, init);
    const body = await resp.text();
    const outHeaders = corsHeaders();
    outHeaders.set("Content-Type", resp.headers.get("Content-Type") || "application/json");
    return new Response(body, { status: resp.status, headers: outHeaders });
  },
};

function corsHeaders() {
  const h = new Headers();
  h.set("Access-Control-Allow-Origin", "*");
  h.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  h.set("Access-Control-Allow-Headers", "*");
  return h;
}
