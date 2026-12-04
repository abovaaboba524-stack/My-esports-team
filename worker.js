export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const ADMIN_PASS = "12457919281";

    if (url.pathname === "/api/data" && request.method === "GET") {
      const saved = await env.ESPORTS_DB.get("site_data");
      return new Response(saved || "null", {
        headers: { "Content-Type": "application/json" }
      });
    }

    if (url.pathname === "/api/data" && request.method === "POST") {
      if (request.headers.get("X-Admin-Pass") !== ADMIN_PASS) {
        return new Response("Неверный пароль", { status: 401 });
      }
      const body = await request.text();
      await env.ESPORTS_DB.put("site_data", body);
      return new Response("OK", { status: 200 });
    }

    return env.ASSETS.fetch(request);
  }
};
