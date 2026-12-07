// Serves the app's files, and passes Google sign-in helper requests (/__/auth/*)
// through to Firebase so sign-in runs on this site's own address (needed on iPhone).
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/__/auth/')) {
      url.hostname = 'owezy-24c36.firebaseapp.com';
      return fetch(new Request(url.toString(), request));
    }
    return env.ASSETS.fetch(request);
  }
};
