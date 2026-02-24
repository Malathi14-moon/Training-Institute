import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Award, Users, Briefcase, Star, BookOpen, Code, Database, Cloud, Shield, Layers, ChevronRight } from 'lucide-react'
import { useScrollReveal } from '../components/useScrollReveal'
import SectionHeader from '../components/SectionHeader'

const stats = [
  { value: '5,000+', label: 'Students Placed' },
  { value: '98%', label: 'Placement Rate' },
  { value: '120+', label: 'Hiring Partners' },
  { value: '15+', label: 'Years Experience' },
]

const highlights = [
  { icon: Award, title: 'Certified Trainers', desc: 'Learn from industry veterans with 10+ years of hands-on experience in top MNCs.', color: 'text-brand-500', bg: 'bg-brand-50' },
  { icon: Briefcase, title: 'Placement Support', desc: '100% placement assistance with resume prep, mock interviews, and direct referrals.', color: 'text-lavender-500', bg: 'bg-lavender-50' },
  { icon: Users, title: 'Live Projects', desc: 'Work on real-world projects and build a professional portfolio that stands out.', color: 'text-teal-500', bg: 'bg-teal-50' },
  { icon: BookOpen, title: 'Flexible Learning', desc: 'Choose from weekday, weekend, or self-paced batches to fit your schedule.', color: 'text-amber-500', bg: 'bg-amber-50' },
]

const courses = [
  { icon: Code, title: 'Full Stack Development', duration: '6 Months', level: 'Beginner – Advanced', mode: 'Online / Offline', color: 'from-brand-400 to-brand-600' },
  { icon: Database, title: 'Data Science & AI', duration: '5 Months', level: 'Intermediate', mode: 'Online / Offline', color: 'from-lavender-400 to-lavender-600' },
  { icon: Cloud, title: 'Cloud Computing (AWS)', duration: '3 Months', level: 'Beginner', mode: 'Online', color: 'from-teal-400 to-teal-500' },
  { icon: Shield, title: 'Cybersecurity', duration: '4 Months', level: 'Intermediate', mode: 'Offline', color: 'from-rose-400 to-rose-600' },
  { icon: Layers, title: 'DevOps Engineering', duration: '3 Months', level: 'Advanced', mode: 'Online', color: 'from-amber-400 to-amber-500' },
  { icon: BookOpen, title: 'UI/UX Design', duration: '2 Months', level: 'Beginner', mode: 'Online / Offline', color: 'from-pink-400 to-pink-600' },
]

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Software Engineer @ Infosys',
    text: 'ElevateIT transformed my career. The hands-on training and placement support helped me land my dream job within 2 months of completing the course.',
    rating: 5,
    avatar: 'PS',
    color: 'bg-brand-500',
  },
  {
    name: 'Rohan Mehta',
    role: 'Data Analyst @ Deloitte',
    text: 'The Data Science course was incredibly comprehensive. My trainer had real industry experience and taught us things you simply cannot find in online tutorials.',
    rating: 5,
    avatar: 'RM',
    color: 'bg-lavender-500',
  },
  {
    name: 'Anjali Nair',
    role: 'Cloud Architect @ TCS',
    text: 'Best investment I made in my career. The curriculum is up-to-date, the trainers are excellent, and the placement team is super responsive.',
    rating: 5,
    avatar: 'AN',
    color: 'bg-teal-500',
  },
]

export default function Home() {
  useScrollReveal()

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-50 via-blue-50 to-lavender-50 overflow-hidden min-h-[90vh] flex items-center">
        {/* Decorative blobs */}
        <div className="absolute top-10 right-0 w-96 h-96 bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-lavender-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-brand-100 text-brand-600 text-sm font-semibold shadow-sm mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Admissions Open – 2026 Batch
            </span>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-slate-800 leading-[1.1] mb-6 animate-fade-up">
              Launch Your <span className="text-brand-500">Tech Career</span>{' '}
              with Confidence
            </h1>
            <p className="text-slate-500 text-lg sm:text-xl leading-relaxed mb-8 animate-fade-up" style={{ animationDelay: '150ms' }}>
              Industry-aligned IT courses, expert mentors, and a placement team that works until you get hired. Join 5,000+ alumni building successful careers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: '300ms' }}>
              <Link
                to="/courses"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 active:scale-95 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Explore Courses <ArrowRight size={18} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-slate-700 font-semibold hover:bg-slate-50 border border-slate-200 active:scale-95 transition-all duration-200 shadow-sm"
              >
                Book Free Demo
              </Link>
            </div>
          </div>

          {/* Stats strip */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div
                key={i}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 border border-white shadow-card animate-fade-up"
                style={{ animationDelay: `${400 + i * 100}ms` }}
              >
                <div className="font-display text-3xl text-brand-600 mb-1">{s.value}</div>
                <div className="text-slate-500 text-sm font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <SectionHeader
              tag="Why ElevateIT"
              title="Everything You Need to Succeed"
              subtitle="From learning to landing a job – we support you at every step of your career journey."
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((h, i) => (
              <div
                key={i}
                className="reveal group p-7 rounded-2xl border border-slate-100 hover:border-brand-100 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 bg-white"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className={`w-12 h-12 rounded-xl ${h.bg} flex items-center justify-center mb-5`}>
                  <h.icon size={22} className={h.color} />
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">{h.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-brand-50 text-brand-600 text-xs font-semibold tracking-wider uppercase mb-3">Popular Courses</span>
              <h2 className="font-display text-3xl sm:text-4xl text-slate-800">Build In-Demand Skills</h2>
            </div>
            <Link to="/courses" className="inline-flex items-center gap-1.5 text-brand-500 font-semibold hover:gap-2.5 transition-all text-sm">
              View all courses <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((c, i) => (
              <div
                key={i}
                className="reveal group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`h-2 w-full bg-gradient-to-r ${c.color}`} />
                <div className="p-6">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center mb-4 shadow-sm`}>
                    <c.icon size={20} className="text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-800 text-lg mb-3">{c.title}</h3>
                  <div className="flex flex-wrap gap-2 text-xs mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">{c.duration}</span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">{c.level}</span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">{c.mode}</span>
                  </div>
                  <Link
                    to="/courses"
                    className="inline-flex items-center gap-1.5 text-brand-500 text-sm font-semibold group-hover:gap-2.5 transition-all"
                  >
                    Learn more <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal">
            <SectionHeader
              tag="Student Stories"
              title="Voices of Our Alumni"
              subtitle="Real outcomes from real students who took the leap and transformed their careers with ElevateIT."
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="reveal bg-white rounded-2xl p-7 border border-slate-100 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={16} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white text-sm font-bold`}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800 text-sm">{t.name}</div>
                    <div className="text-slate-500 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-brand-500 to-lavender-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
            Join thousands of students who chose ElevateIT and built remarkable careers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-xl bg-white text-brand-600 font-bold hover:bg-blue-50 active:scale-95 transition-all duration-200 shadow-md"
            >
              Enroll Now
            </Link>
            <Link
              to="/courses"
              className="px-8 py-3.5 rounded-xl bg-white/10 text-white font-semibold border border-white/30 hover:bg-white/20 active:scale-95 transition-all duration-200"
            >
              Browse Courses
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
