'use client'

import { useState } from 'react'
import { Mail, MessageSquare, HelpCircle, CheckCircle } from 'lucide-react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, send to your API or email service
    setSubmitted(true)
  }

  const channels = [
    { icon: Mail, title: 'Email Support', desc: 'Get a response within 24 hours', detail: 'support@freelyst.co.uk' },
    { icon: MessageSquare, title: 'Live Chat', desc: 'Mon–Fri, 9am–5pm GMT', detail: 'Available in the app' },
    { icon: HelpCircle, title: 'Help Centre', desc: 'Browse our documentation', detail: 'help.freelyst.co.uk' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-600 to-brand-800 text-white py-20 px-4 text-center">
        <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
        <p className="text-brand-100 text-lg">We're here to help. Get in touch and we'll get back to you shortly.</p>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {channels.map((c) => (
            <div key={c.title} className="card p-6 text-center">
              <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <c.icon className="w-6 h-6 text-brand-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{c.title}</h3>
              <p className="text-sm text-gray-500 mb-2">{c.desc}</p>
              <p className="text-sm text-brand-600 font-medium">{c.detail}</p>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="card p-8">
            {submitted ? (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h2>
                <p className="text-gray-600">Thanks for reaching out. We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a message</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="label">Your Name</label>
                      <input className="input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Jane Smith" required />
                    </div>
                    <div>
                      <label className="label">Email Address</label>
                      <input type="email" className="input" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="jane@example.com" required />
                    </div>
                  </div>
                  <div>
                    <label className="label">Subject</label>
                    <select className="input" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} required>
                      <option value="">Select a topic…</option>
                      <option value="general">General Enquiry</option>
                      <option value="billing">Billing & Payments</option>
                      <option value="account">Account Issues</option>
                      <option value="dispute">Dispute Resolution</option>
                      <option value="report">Report a User</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Message</label>
                    <textarea className="input min-h-[140px] resize-y" value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Tell us how we can help…" required />
                  </div>
                  <button type="submit" className="btn-primary w-full">Send Message</button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
