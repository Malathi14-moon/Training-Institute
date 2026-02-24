import React, { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react'
import { useScrollReveal } from '../components/useScrollReveal'
import SectionHeader from '../components/SectionHeader'

const contactInfo = [
  {
    icon: MapPin,
    label: 'Address',
    value: '4th Floor, Tech Park, Koramangala, Bengaluru – 560034, Karnataka',
    color: 'text-brand-500',
    bg: 'bg-brand-50',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 98765 43210 | +91 80 1234 5678',
    color: 'text-lavender-500',
    bg: 'bg-lavender-50',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@elevateit.in | admissions@elevateit.in',
    color: 'text-teal-500',
    bg: 'bg-teal-50',
  },
  {
    icon: Clock,
    label: 'Office Hours',
    value: 'Mon – Sat: 9:00 AM – 7:00 PM',
    color: 'text-amber-500',
    bg: 'bg-amber-50',
  },
]

const courses = [
  'Full Stack Development',
  'Data Science & AI',
  'Cloud Computing',
  'Cybersecurity',
  'DevOps Engineering',
  'UI/UX Design',
  'Java Backend Development',
  'Business Analytics',
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', course: '', message: '' })
  useScrollReveal()

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal">
          <SectionHeader
            /*tag="Get in Touch"*/
            title="We're Here to Help"
            subtitle="Have questions about our courses or programs? Reach out and our team will get back to you within 24 hours."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Info */}
          <div className="space-y-5">
            {contactInfo.map((c, i) => (
              <div
                key={i}
                className="reveal flex items-start gap-4 bg-white rounded-2xl p-5 border border-slate-100 shadow-card"
              >
                <div className={`w-11 h-11 rounded-xl ${c.bg} flex items-center justify-center flex-shrink-0`}>
                  <c.icon size={20} className={c.color} />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">{c.label}</div>
                  <div className="text-slate-700 text-sm leading-relaxed">{c.value}</div>
                </div>
              </div>
            ))}

            {/* Map Placeholder */}
            <div className="reveal bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-card h-52">
              <div className="w-full h-full bg-gradient-to-br from-blue-50 to-teal-50 flex flex-col items-center justify-center">
                <MapPin size={32} className="text-brand-400 mb-2" />
                <p className="text-slate-500 text-sm font-medium">Chennai</p>
                <p className="text-slate-400 text-xs mt-1">Tamilnadu, India – 560034</p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 px-5 py-2 rounded-full bg-brand-500 text-white text-xs font-semibold hover:bg-brand-600 transition-colors"
                >
                  View on Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="reveal bg-white rounded-2xl p-8 border border-slate-100 shadow-card">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-20 h-20 rounded-full bg-teal-50 flex items-center justify-center mb-5">
                    <CheckCircle size={40} className="text-teal-500" />
                  </div>
                  <h3 className="font-display text-2xl text-slate-800 mb-3">Message Received!</h3>
                  <p className="text-slate-500 text-base max-w-md">
                    Thank you for reaching out. Our admissions team will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 px-7 py-3 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 active:scale-95 transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-semibold text-slate-800 text-xl mb-6">Send Us a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-slate-600 mb-1.5">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          placeholder="Rahul Sharma"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none text-slate-700 text-sm transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-600 mb-1.5">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          placeholder="rahul@example.com"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none text-slate-700 text-sm transition-colors"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-slate-600 mb-1.5">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none text-slate-700 text-sm transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-600 mb-1.5">Course Interested In</label>
                        <select
                          name="course"
                          value={form.course}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none text-slate-700 text-sm transition-colors bg-white"
                        >
                          <option value="">Select a course</option>
                          {courses.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-1.5">Message</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Tell us about your background, goals, or any questions you have..."
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none text-slate-700 text-sm transition-colors resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 active:scale-95 transition-all duration-200 shadow-md hover:shadow-lg"
                    >
                      <Send size={16} /> Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
