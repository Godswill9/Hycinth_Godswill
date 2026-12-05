// POST /api/contact → sends the message over SMTP. Served by server.mjs in production and vite.config.ts in dev.
// Env: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO (see .env.example).
import type { IncomingMessage, ServerResponse } from 'node:http'
import nodemailer from 'nodemailer'

type Input = { name: string; email: string; message: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validate(body: unknown): { ok: true; data: Input } | { ok: false; error: string; spam?: true } {
  if (!body || typeof body !== 'object') return { ok: false, error: 'Invalid request.' }
  const b = body as Record<string, unknown>
  if (typeof b.company === 'string' && b.company.trim()) return { ok: false, error: 'Rejected.', spam: true }
  const name = typeof b.name === 'string' ? b.name.trim() : ''
  const email = typeof b.email === 'string' ? b.email.trim() : ''
  const message = typeof b.message === 'string' ? b.message.trim() : ''
  if (!name || name.length > 100 || /[\r\n]/.test(name)) return { ok: false, error: 'Please enter your name.' }
  if (email.length > 200 || !EMAIL_RE.test(email)) return { ok: false, error: 'Please enter a valid email.' }
  if (message.length < 10 || message.length > 5000) return { ok: false, error: 'Message must be 10–5000 characters.' }
  return { ok: true, data: { name, email, message } }
}

async function readBody(req: IncomingMessage & { body?: unknown }): Promise<unknown> {
  if (req.body !== undefined) return typeof req.body === 'string' ? JSON.parse(req.body) : req.body
  let raw = ''
  for await (const chunk of req) {
    raw += chunk
    if (raw.length > 20_000) throw new Error('too large')
  }
  return JSON.parse(raw)
}

function send(res: ServerResponse, status: number, payload: object) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(payload))
}

// shortcut: no rate limiting beyond the honeypot; add a per-IP limit in server.mjs if spam shows up.
export default async function handler(req: IncomingMessage & { body?: unknown }, res: ServerResponse) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed.' })

  let body: unknown
  try { body = await readBody(req) } catch { return send(res, 400, { error: 'Invalid request.' }) }

  const v = validate(body)
  if (!v.ok) return v.spam ? send(res, 200, { ok: true }) : send(res, 400, { error: v.error })

  const { SMTP_HOST, SMTP_PORT = '587', SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('contact: SMTP env vars missing')
    return send(res, 500, { error: 'Email is not configured yet.' })
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      requireTLS: true, // on 587, refuse to send the password unless STARTTLS succeeds
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
    const { name, email, message } = v.data
    await transporter.sendMail({
      from: `"Website contact" <${SMTP_USER}>`,
      to: CONTACT_TO || SMTP_USER,
      replyTo: { name, address: email },
      subject: `Website message from ${name}`,
      text: `${message}\n\n— ${name} <${email}>`,
    })
    return send(res, 200, { ok: true })
  } catch (err) {
    console.error('contact: send failed', err)
    return send(res, 502, { error: 'Could not send your message right now.' })
  }
}
