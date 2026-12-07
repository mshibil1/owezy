// Cloudflare Pages: serve Firebase's sign-in helper from this site's own domain
// so Google sign-in works on iPhone/Safari.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  url.hostname = 'owezy-24c36.firebaseapp.com';
  return fetch(new Request(url.toString(), context.request));
}
