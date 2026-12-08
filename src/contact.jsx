import { useEffect, useRef, useState } from 'react'
import ArrowIcon from './ArrowIcon.jsx'
import './contact.css'

function Contact() {
  const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim() || ''
  const turnstileContainer = useRef(null)
  const turnstileWidgetId = useRef(null)
  const [isSending, setIsSending] = useState(false)
  const [status, setStatus] = useState({ kind: '', message: '' })
  const [turnstileToken, setTurnstileToken] = useState('')

  useEffect(() => {
    if (!turnstileSiteKey || !turnstileContainer.current) return

    let disposed = false
    let scriptRequested = false
    let observer
    let script
    const loadTurnstile = () => {
      if (disposed || scriptRequested) return
      scriptRequested = true
      script = document.createElement('script')
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async = true
      script.defer = true
      script.addEventListener('load', handleLoad)
      script.addEventListener('error', handleError)
      document.head.appendChild(script)
    }
    const handleLoad = () => {
      if (disposed || !window.turnstile || !turnstileContainer.current) return

      turnstileWidgetId.current = window.turnstile.render(turnstileContainer.current, {
        sitekey: turnstileSiteKey,
        size: 'flexible',
        callback: setTurnstileToken,
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => {
          setTurnstileToken('')
          setStatus({ kind: 'error', message: 'Verification failed to load. Please try again.' })
        },
      })
    }
    const handleError = () => {
      setStatus({ kind: 'error', message: 'Verification failed to load. Please try again.' })
    }

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          loadTurnstile()
        }
      }, { rootMargin: '200px 0px' })
      observer.observe(turnstileContainer.current)
    } else {
      loadTurnstile()
    }

    return () => {
      disposed = true
      observer?.disconnect()
      if (script) {
        script.removeEventListener('load', handleLoad)
        script.removeEventListener('error', handleError)
        script.remove()
      }

      if (turnstileWidgetId.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetId.current)
        turnstileWidgetId.current = null
      }
    }
  }, [turnstileSiteKey])

  async function handleSubmit(event) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)
    const requestController = new AbortController()
    setIsSending(true)
    setStatus({ kind: 'info', message: 'Sending your message…' })
    const slowNetworkTimer = window.setTimeout(() => {
      setStatus((current) => current.kind === 'info'
        ? { kind: 'info', message: 'This is taking longer than usual. Please wait…' }
        : current)
    }, 4000)
    const requestTimeout = window.setTimeout(() => requestController.abort(), 35000)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: requestController.signal,
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          message: formData.get('message'),
          website: formData.get('website'),
          turnstileToken,
        }),
      })
      const result = await response.json()

      if (!response.ok) {
        setStatus({
          kind: 'error',
          message: result.error || 'Your message could not be sent. Please try again.',
        })
        return
      }

      form.reset()
      setStatus({ kind: 'success', message: 'Thanks! Your message has been sent.' })
    } catch (error) {
      setStatus({
        kind: 'error',
        message: error instanceof Error && error.name === 'AbortError'
          ? 'The request timed out. Please try again.'
          : 'Unable to send your message right now. Please try again later.',
      })
    } finally {
      window.clearTimeout(slowNetworkTimer)
      window.clearTimeout(requestTimeout)
      setTurnstileToken('')
      if (turnstileWidgetId.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetId.current)
      }
      setIsSending(false)
    }
  }

  return (
    <section className="contact section-wrap" id="contact">
      <div className="contact-decoration" aria-hidden="true">✳</div>
      <div className="section-label">HAVE A GOOD ONE IN MIND?</div>
      <div className="contact-content">
        <h2>Let&apos;s make<br /><span>something matter.</span></h2>
        <p>Have a project, a question, or just want to say hi? My inbox is always open.</p>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-fields">
            <label>
              Name
              <input name="name" type="text" autoComplete="name" maxLength="120" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" maxLength="254" required />
            </label>
          </div>
          <label>
            Message
            <textarea name="message" rows="4" maxLength="5000" required />
          </label>
          <label className="contact-honeypot" aria-hidden="true">
            Website
            <input name="website" type="text" tabIndex="-1" autoComplete="off" />
          </label>
          {turnstileSiteKey ? (
            <div className="contact-turnstile" ref={turnstileContainer} />
          ) : (
            <p className="contact-status error">Secure form verification is not configured.</p>
          )}
          <button
            className="button button-light"
            type="submit"
            disabled={isSending || !turnstileSiteKey || !turnstileToken}
            aria-busy={isSending}
          >
            {isSending ? 'Sending…' : 'Say hello'}
            {isSending ? (
              <img
                className="contact-spinner"
                src="/images1/f8c0058d-d4ca-4784-88c4-0e52e0676f86_removalai_preview.png"
                alt=""
                aria-hidden="true"
              />
            ) : <ArrowIcon />}
          </button>
          <p className={`contact-status ${status.kind}`} role="status" aria-live="polite">
            {status.message}
          </p>
        </form>
      </div>
      <div className="contact-bottom">
        <span>phone Number: 0724515543</span>
        <a href="#home">BACK TO TOP ↑</a>
      </div>
    </section>
  )
}

export default Contact
