import { sizes, platforms, clouds } from '../../src/config/inquiries.js';

const failure = (status, message) => new Response(message + ' Return to the form or email hello@signalridgeit.com.', {
  status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store',
    'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'", 'X-Content-Type-Options': 'nosniff' },
});

export async function onRequestPost({ request, env }) {
  const url = new URL(request.url);
  if (request.headers.get('origin') !== url.origin) return failure(403, 'Invalid request origin.');
  const unavailable = () => failure(503, 'We could not confirm delivery.');
  if (env.PUBLIC_INQUIRIES_ENABLED !== 'true' || !env.TURNSTILE_SECRET_KEY ||
      !env.INQUIRY_WEBHOOK_URL?.startsWith('https://')) return unavailable();
  const length = Number(request.headers.get('content-length'));
  if (!length || length > 48000 || !request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded'))
    return failure(400, 'Invalid form submission.');
  try {
    const data = await request.formData();
    const field = name => String(data.get(name) ?? '').trim();
    const kind = field('kind');
    const token = field('cf-turnstile-response');
    const { name, company, email, message, scale, cloud, size } = Object.fromEntries(
      ['name','company','email','message','scale','cloud','size'].map(key => [key,field(key)]));
    const platform = data.getAll('platform');
    if (!['contact','check'].includes(kind) || !name || !company || name.length > 100 ||
        company.length > 150 || /[\r\n]/.test(name + company + scale) || message.length > 3000 ||
        email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        (kind === 'check' && (!scale || scale.length > 80 || (cloud && !clouds.includes(cloud)))) ||
        (kind === 'contact' && ((size && !sizes.includes(size)) || platform.length > platforms.length ||
          platform.some(value => !platforms.includes(value)))))
      return failure(400, 'Check your required fields and email address.');
    if (!token || token.length > 2048) return failure(403, 'Please complete the security check.');
    const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST', body: new URLSearchParams({secret:env.TURNSTILE_SECRET_KEY,response:token}),
    });
    const result = await verify.json();
    if (!verify.ok || !result.success || result.hostname !== url.hostname || result.action !== kind)
      return failure(403, 'Please reload the form and complete the security check.');
    const payload = { kind, name, company, email, message,
      ...(kind === 'check' ? { scale, cloud } : { size, platform }) };
    const delivery = await fetch(env.INQUIRY_WEBHOOK_URL, {
      method: 'POST', redirect: 'error', headers: { 'Content-Type':'application/json' },
      body: JSON.stringify(payload),
    });
    if (!delivery.ok) return unavailable();
    return Response.redirect(new URL('/contact/thanks/',url),303);
  } catch {
    return unavailable();
  }
}
