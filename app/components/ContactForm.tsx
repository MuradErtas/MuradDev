'use client'

import { useState, type FormEvent } from 'react'
import { links } from '../constants/projects'

const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const name = String(fields.get('name') ?? '').trim()
    const email = String(fields.get('email') ?? '').trim()
    const message = String(fields.get('message') ?? '').trim()
    if (!name || !email || !message) {
      setStatus('error')
      return
    }

    if (!serviceId || !templateId || !publicKey) {
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`)
      window.location.href = `mailto:${links.email}?subject=Portfolio%20enquiry&body=${body}`
      return
    }

    setStatus('sending')
    try {
      const { send } = await import('@emailjs/browser')
      await send(serviceId, templateId, { name, email, message, title: 'Portfolio Contact Form' }, { publicKey })
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="contact-form-row">
        <label htmlFor="contact-name">Name
          <input id="contact-name" name="name" autoComplete="name" maxLength={100} required />
        </label>
        <label htmlFor="contact-email">Email
          <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required />
        </label>
      </div>
      <label htmlFor="contact-message">Message
        <textarea id="contact-message" name="message" rows={4} maxLength={3000} required />
      </label>
      <div className="contact-submit">
        <button className="button button-primary" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : serviceId && templateId && publicKey ? 'Send message' : 'Open email draft'}
        </button>
        <p role="status">
          {status === 'sent' && 'Message sent. Thanks for getting in touch.'}
          {status === 'error' && <>Couldn’t send the message. Check your details or <a href={`mailto:${links.email}`}>email me directly</a>.</>}
        </p>
      </div>
    </form>
  )
}
