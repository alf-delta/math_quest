export const config = { matcher: '/' };

export default function middleware(req) {
  const ua = req.headers.get('user-agent') || '';
  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(ua);

  if (isMobile) {
    return Response.redirect(new URL('/mobile.html', req.url));
  }
}
