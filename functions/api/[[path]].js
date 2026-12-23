export async function onRequest({ request, env }) {
  const url = new URL(request.url);

  url.pathname = url.pathname.replace(/^\/api/, "") || "/";
  url.hostname = "worker.internal";

  return env.VIDEO_API.fetch(new Request(url, request));
}
