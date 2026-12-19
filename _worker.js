export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/gift/")) {
                  const res = await fetch(["https://nft", "fragment", "com"].join(".") + url.pathname, {

        headers: { "Referer": "https://fragment.com", "Origin": "https://fragment.com" }
      });
      const h = new Headers(res.headers);
      h.set("Access-Control-Allow-Origin", "*");
      return new Response(res.body, { status: res.status, headers: h });
    }
    return env.ASSETS.fetch(request);
  }
};
