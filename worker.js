// Redirect the old workers.dev address to the custom domain.
// All other hostnames (romildaatelier.pt, www, preview URLs) serve the static site.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "romilda-atelier.ericeira.workers.dev") {
      return Response.redirect(
        "https://romildaatelier.pt" + url.pathname + url.search,
        301
      );
    }
    return env.ASSETS.fetch(request);
  },
};
