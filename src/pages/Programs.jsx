import React from 'react'
import { Link } from 'react-router-dom'
import { Users, Building2, GraduationCap, Check, ArrowRight } from 'lucide-react'
import { useScrollReveal } from '../components/useScrollReveal'
import SectionHeader from '../components/SectionHeader'

const programs = [
  {
    icon: GraduationCap,
    title: 'Student Training Programs',
    tag: 'For Fresh Graduates',
    desc: 'Comprehensive training programs designed to bridge the gap between academic knowledge and industry requirements. Transform from student to professional.',
    color: 'from-brand-400 to-brand-600',
    features: [
      'Full-stack & specialization tracks',
      'Live projects with real clients',
      'Resume & LinkedIn optimization',
      '100% placement assistance',
      'Mock interviews with HRs',
      'Industry certification support',
    ],
    cta: 'Start Your Journey',
    highlight: true,
  },
  {
    icon: Building2,
    title: 'Corporate Training Programs',
    tag: 'For Enterprises',
    desc: 'Customized upskilling programs for working professionals and enterprise teams. Stay ahead in an ever-evolving tech landscape with targeted training.',
    color: 'from-lavender-400 to-lavender-600',
    features: [
      'Custom curriculum design',
      'On-site / remote delivery',
      'Weekend & weekday batches',
      'Team progress dashboards',
      'Post-training assessments',
      'Dedicated account manager',
    ],
    cta: 'Request Corporate Training',
    highlight: false,
  },
  {
    icon: Users,
    title: 'Internship Programs',
    tag: 'For Students & Freshers',
    desc: 'Gain hands-on industry experience through structured internship programs. Work on real projects, get mentored, and earn certifications.',
    color: 'from-teal-400 to-teal-500',
    features: [
      '3 to 6 month durations',
      'Paid & unpaid tracks',
      'Mentorship from senior engineers',
      'Real project exposure',
      'Internship completion certificate',
      'Pre-placement offer opportunities',
    ],
    cta: 'Apply for Internship',
    highlight: false,
  },
]

const steps = [
  { step: '01', title: 'Apply Online', desc: 'Fill out our simple application form with your background and goals.' },
  { step: '02', title: 'Free Counseling', desc: 'Schedule a free session with our career counselor to find the right program.' },
  { step: '03', title: 'Begin Training', desc: 'Start your course with a dedicated batch, trainer, and learning roadmap.' },
  { step: '04', title: 'Get Placed', desc: 'Our placement team works with you until you land your ideal job or internship.' },
]

export default function Programs() {
  useScrollReveal()

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal">
          <SectionHeader
           /* tag="Our Programs"*/
            title="Training for Every Goal"
            subtitle="Whether you're a student, working professional, or enterprise team — we have a program crafted for your success."
          />
        </div>

        {/* Program Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mb-20">
          {programs.map((p, i) => (
            <div
              key={i}
              className={`reveal group bg-white rounded-2xl overflow-hidden border shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300 flex flex-col ${
                p.highlight ? 'border-brand-200 ring-2 ring-brand-100' : 'border-slate-100'
              }`}
            >
              {p.highlight && (
                <div className="bg-brand-500 text-white text-xs font-semibold text-center py-1.5 tracking-wide">
                  ⭐ Most Enrolled
                </div>
              )}
              <div className={`h-1.5 bg-gradient-to-r ${p.color}`} />
              <div className="p-7 flex flex-col flex-1">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center shadow-md mb-5`}>
                  <p.icon size={26} className="text-white" />
                </div>

                <span className="text-xs font-semibold tracking-wider text-brand-500 uppercase mb-2">{p.tag}</span>
                <h3 className="font-display text-xl text-slate-800 mb-3">{p.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">{p.desc}</p>

                <ul className="space-y-2.5 mb-7 flex-1">
                  {p.features.map(f => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-slate-600">
                      <div className="w-5 h-5 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0">
                        <Check size={11} className="text-teal-500" />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className={`flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-95 ${
                    p.highlight
                      ? 'bg-brand-500 text-white hover:bg-brand-600 shadow-md hover:shadow-lg'
                      : 'bg-slate-100 text-slate-700 hover:bg-brand-500 hover:text-white'
                  }`}
                >
                  {p.cta} <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="reveal">
          <SectionHeader
            tag="How It Works"
            title="Your Journey in 4 Simple Steps"
            subtitle="Getting started is easy. We guide you from application to placement."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={i} className="reveal relative bg-white rounded-2xl p-7 border border-slate-100 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 -right-3 z-10">
                  <ArrowRight size={18} className="text-slate-300" />
                </div>
              )}
              <div className="font-display text-4xl text-brand-100 mb-4 leading-none">{s.step}</div>
              <h4 className="font-semibold text-slate-800 mb-2">{s.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
