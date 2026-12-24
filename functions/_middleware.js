export async function onRequest(context) {
  const url = new URL(context.request.url);
  const isOldHost =
    url.hostname === 'videokare.pages.dev' ||
    url.hostname === 'www.anyfilebox.com';
  const isVerificationFile =
    url.pathname.startsWith('/google') ||
    url.pathname.startsWith('/yandex_');

  if (isOldHost && !isVerificationFile) {
    url.hostname = 'anyfilebox.com';
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
}
