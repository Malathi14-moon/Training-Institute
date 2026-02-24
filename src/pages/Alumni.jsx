import React from 'react'
import { Star, ExternalLink, Building2 } from 'lucide-react'
import { useScrollReveal } from '../components/useScrollReveal'
import SectionHeader from '../components/SectionHeader'

const alumni = [
  {
    name: 'Riya Desai',
    course: 'Full Stack Development',
    role: 'Software Engineer',
    company: 'Infosys',
    story: "I came from a non-CS background but ElevateIT's structured curriculum and dedicated placement cell helped me crack multiple interviews. Landing at Infosys was a dream come true!",
    avatar: 'RD',
    color: 'bg-brand-500',
    package: '9.5 LPA',
    rating: 5,
    year: '2023',
  },
  {
    name: 'Aryan Mehta',
    course: 'Data Science & AI',
    role: 'Data Analyst',
    company: 'Deloitte',
    story: 'The hands-on ML projects in the curriculum were exactly what interviewers asked about. My portfolio built during the course was the biggest differentiator in my job search.',
    avatar: 'AM',
    color: 'bg-lavender-500',
    package: '11 LPA',
    rating: 5,
    year: '2023',
  },
  {
    name: 'Sneha Iyer',
    course: 'Cloud Computing',
    role: 'Cloud Architect',
    company: 'TCS',
    story: 'I passed my AWS certification on the first attempt after this course. The trainers make complex cloud concepts incredibly easy to understand and apply in real projects.',
    avatar: 'SI',
    color: 'bg-teal-500',
    package: '12 LPA',
    rating: 5,
    year: '2022',
  },
  {
    name: 'Harsh Jain',
    course: 'Cybersecurity',
    role: 'Security Analyst',
    company: 'HCL Technologies',
    story: "ElevateIT's cybersecurity program is unmatched. The ethical hacking labs and real-world simulations gave me the confidence to tackle enterprise-level security challenges from day one.",
    avatar: 'HJ',
    color: 'bg-rose-500',
    package: '10 LPA',
    rating: 5,
    year: '2023',
  },
  {
    name: 'Divya Patel',
    course: 'UI/UX Design',
    role: 'Product Designer',
    company: 'Razorpay',
    story: "Meera Ma'am's teaching style completely changed how I think about design. I went from zero design knowledge to building a solid portfolio that got me into one of India's best fintech companies.",
    avatar: 'DP',
    color: 'bg-pink-500',
    package: '13 LPA',
    rating: 5,
    year: '2023',
  },
  {
    name: 'Siddharth Rao',
    course: 'DevOps Engineering',
    role: 'DevOps Engineer',
    company: 'Wipro',
    story: 'The DevOps course covered everything from CI/CD to Kubernetes in a very practical way. I was deploying production pipelines at work within the first week of joining.',
    avatar: 'SR',
    color: 'bg-amber-500',
    package: '10.5 LPA',
    rating: 5,
    year: '2022',
  },
  {
    name: 'Kavya Nair',
    course: 'Java Backend Development',
    role: 'Backend Developer',
    company: 'Cognizant',
    story: 'The Spring Boot deep-dive and microservices architecture content was incredibly thorough. I feel extremely confident handling backend systems at scale after this training.',
    avatar: 'KN',
    color: 'bg-orange-500',
    package: '8.5 LPA',
    rating: 5,
    year: '2022',
  },
  {
    name: 'Amit Kumar',
    course: 'Data Science & AI',
    role: 'ML Engineer',
    company: 'Accenture',
    story: 'The curriculum was challenging and industry-relevant. The placement team at ElevateIT is exceptional – they prepped me for every interview round with mock sessions and feedback.',
    avatar: 'AK',
    color: 'bg-cyan-500',
    package: '14 LPA',
    rating: 5,
    year: '2023',
  },
]

const companies = ['Infosys', 'TCS', 'Wipro', 'HCL', 'Deloitte', 'Razorpay', 'Accenture', 'Cognizant', 'Amazon', 'Flipkart', 'Zomato', 'Paytm']

export default function Alumni() {
  useScrollReveal()

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal">
          <SectionHeader
            /*tag="Alumni Stories"*/
            title="5,000+ Careers Transformed"
            subtitle="Our graduates are thriving at top companies across India and globally. Their stories speak for themselves."
          />
        </div>

        {/* Company logos strip */}
        <div className="reveal mb-14 overflow-hidden">
          <p className="text-center text-slate-400 text-sm font-medium mb-5">Our alumni work at</p>
          <div className="flex flex-wrap justify-center gap-3">
            {companies.map((c) => (
              <span
                key={c}
                className="px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-600 text-sm font-medium shadow-sm hover:border-brand-200 hover:text-brand-600 transition-colors cursor-default"
              >
                <Building2 size={13} className="inline mr-1.5 opacity-50" />
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* Alumni Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {alumni.map((a, i) => (
            <div
              key={i}
              className="reveal group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="h-1.5 bg-gradient-to-r from-brand-400 to-lavender-400" />
              <div className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl ${a.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                    {a.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800 text-sm leading-tight">{a.name}</div>
                    <div className="text-slate-500 text-xs">{a.role} @ {a.company}</div>
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: a.rating }).map((_, j) => (
                    <Star key={j} size={12} className="text-amber-400 fill-amber-400" />
                  ))}
                  <span className="text-slate-400 text-xs ml-1">Batch {a.year}</span>
                </div>

                <p className="text-slate-500 text-xs leading-relaxed mb-4">"{a.story}"</p>

                <div className="flex items-center justify-between border-t border-slate-100 pt-3 mt-auto">
                  <div>
                    <div className="text-xs text-slate-400">Course</div>
                    <div className="text-xs font-medium text-slate-700 mt-0.5">{a.course}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-400">Package</div>
                    <div className="text-xs font-bold text-teal-600 mt-0.5">{a.package}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Banner */}
        <div className="reveal mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: '5,000+', label: 'Alumni Network', color: 'text-brand-600' },
            { value: '98%', label: 'Placement Rate', color: 'text-lavender-600' },
            { value: '₹12 LPA', label: 'Avg Package', color: 'text-teal-600' },
            { value: '120+', label: 'Hiring Partners', color: 'text-amber-600' },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 text-center border border-slate-100 shadow-card">
              <div className={`font-display text-3xl ${s.color} mb-1`}>{s.value}</div>
              <div className="text-slate-500 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
