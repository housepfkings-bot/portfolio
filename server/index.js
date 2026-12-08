import 'dotenv/config'
import compression from 'compression'
import express from 'express'
import nodemailer from 'nodemailer'
import path from 'node:path'
import { createClient } from 'redis'
import { fileURLToPath } from 'node:url'

const app = express()
const port = Number(process.env.PORT) || 3001
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const rateLimitWindowMs = 15 * 60 * 1000
const rateLimitMax = 5
const submissions = new Map()
let transporter
let redisClient

const providers = {
  gmail: { host: 'smtp.gmail.com', port: 465, secure: true },
  outlook: { host: 'smtp-mail.outlook.com', port: 587, secure: false },
  icloud: { host: 'smtp.mail.me.com', port: 587, secure: false },
}

app.disable('x-powered-by')
app.use(compression())
app.use(express.json({ limit: '10kb' }))

function getTransporter() {
  if (transporter) return transporter

  const provider = process.env.EMAIL_PROVIDER?.trim().toLowerCase()
  const user = process.env.EMAIL_USER?.trim()
  const password = process.env.EMAIL_PASSWORD
  const recipient = process.env.CONTACT_TO_EMAIL?.trim()

  if (!user || !password || !recipient || !emailPattern.test(recipient)) {
    throw new Error('EMAIL_USER, EMAIL_PASSWORD, and a valid CONTACT_TO_EMAIL are required.')
  }

  let connection = providers[provider]

  if (provider === 'custom') {
    const host = process.env.SMTP_HOST?.trim()
    const smtpPort = Number(process.env.SMTP_PORT)

    if (!host || !Number.isInteger(smtpPort) || smtpPort < 1 || smtpPort > 65535) {
      throw new Error('Custom SMTP requires a valid SMTP_HOST and SMTP_PORT.')
    }

    connection = {
      host,
      port: smtpPort,
      secure: process.env.SMTP_SECURE === 'true',
    }
  } else if (!connection) {
    throw new Error('EMAIL_PROVIDER must be gmail, outlook, icloud, or custom.')
  }

  transporter = nodemailer.createTransport({
    ...connection,
    requireTLS: !connection.secure,
    auth: { user, pass: password },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
  })

  return transporter
}

async function isRateLimited(ip) {
  if (redisClient) {
    const key = `portfolio:contact:${ip}`
    const count = await redisClient.eval(
      'local count = redis.call("INCR", KEYS[1]); if count == 1 then redis.call("EXPIRE", KEYS[1], ARGV[1]); end; return count',
      { keys: [key], arguments: [String(rateLimitWindowMs / 1000)] },
    )
    return Number(count) > rateLimitMax
  }

  const now = Date.now()

  for (const [address, entry] of submissions) {
    if (entry.resetAt <= now) submissions.delete(address)
  }

  const current = submissions.get(ip)

  if (current && current.count >= rateLimitMax) return true

  if (current) {
    current.count += 1
  } else {
    submissions.set(ip, { count: 1, resetAt: now + rateLimitWindowMs })
  }

  return false
}

async function verifyTurnstile(token) {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim()
  if (!secret) throw new Error('TURNSTILE_SECRET_KEY is not configured.')

  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret, response: token }),
    signal: AbortSignal.timeout(8000),
  })

  if (!response.ok) throw new Error(`Turnstile returned HTTP ${response.status}.`)

  const result = await response.json()
  return result.success === true
}

app.post('/api/contact', async (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {}
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''
  const website = typeof body.website === 'string' ? body.website.trim() : ''

  if (website) {
    return res.status(400).json({ error: 'Invalid form submission.' })
  }

  let rateLimited

  try {
    rateLimited = await isRateLimited(req.ip || 'unknown')
  } catch (error) {
    console.error('Contact rate-limit storage error:', error.message)
    return res.status(503).json({
      error: 'The contact form is temporarily unavailable. Please try again later.',
    })
  }

  if (rateLimited) {
    return res.status(429).json({ error: 'Too many messages. Please try again later.' })
  }

  if (!name || name.length > 120) {
    return res.status(400).json({ error: 'Enter a name of 1 to 120 characters.' })
  }

  if (!emailPattern.test(email) || email.length > 254) {
    return res.status(400).json({ error: 'Enter a valid email address.' })
  }

  if (!message || message.length > 5000) {
    return res.status(400).json({ error: 'Enter a message of 1 to 5000 characters.' })
  }

  const turnstileToken = typeof body.turnstileToken === 'string'
    ? body.turnstileToken.trim()
    : ''

  if (!turnstileToken || turnstileToken.length > 2048) {
    return res.status(400).json({ error: 'Complete the verification check before sending.' })
  }

  let verified

  try {
    verified = await verifyTurnstile(turnstileToken)
  } catch (error) {
    console.error('Turnstile verification error:', error.message)
    return res.status(503).json({
      error: 'Message verification is temporarily unavailable. Please try again later.',
    })
  }

  if (!verified) {
    return res.status(400).json({ error: 'Verification failed. Please try again.' })
  }

  let mailer

  try {
    mailer = getTransporter()
  } catch (error) {
    console.error('Contact email configuration error:', error.message)
    return res.status(503).json({
      error: 'The contact form is not configured yet. Please try again later.',
    })
  }

  try {
    await mailer.sendMail({
      from: process.env.EMAIL_USER.trim(),
      to: process.env.CONTACT_TO_EMAIL.trim(),
      replyTo: email,
      subject: 'inquiry',
      text: `New portfolio inquiry\n\nName: ${name}\nEmail: ${email}\n\n${message}`,
    })
  } catch (error) {
    console.error('Failed to send contact email:', error.message)
    return res.status(502).json({
      error: 'Your message could not be sent. Please try again later.',
    })
  }

  return res.status(202).json({ message: 'Your message has been sent.' })
})

const currentDirectory = path.dirname(fileURLToPath(import.meta.url))
const distDirectory = path.resolve(currentDirectory, '..', 'dist')
app.use(express.static(distDirectory))
app.use((req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api/')) return next()

  res.sendFile(path.join(distDirectory, 'index.html'), (error) => {
    if (error) next(error)
  })
})

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error)

  if (error.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request body is too large.' })
  }

  if (error instanceof SyntaxError && Object.hasOwn(error, 'body')) {
    return res.status(400).json({ error: 'Request body must be valid JSON.' })
  }

  console.error('Unhandled server error:', error)
  return res.status(500).json({ error: 'An unexpected server error occurred.' })
})

const configuredProxyHops = process.env.TRUST_PROXY_HOPS
  ? Number(process.env.TRUST_PROXY_HOPS)
  : 0

if (!Number.isInteger(configuredProxyHops) || configuredProxyHops < 0) {
  throw new Error('TRUST_PROXY_HOPS must be a non-negative integer.')
}

app.set('trust proxy', configuredProxyHops)

if (process.env.REDIS_URL?.trim()) {
  redisClient = createClient({ url: process.env.REDIS_URL.trim() })
  redisClient.on('error', (error) => {
    console.error('Redis connection error:', error.message)
  })
  await redisClient.connect()
} else if (process.env.NODE_ENV === 'production') {
  throw new Error('REDIS_URL is required in production for shared contact rate limiting.')
}

app.listen(port, () => {
  console.log(`Portfolio server listening on port ${port}`)
})
