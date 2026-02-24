import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Code, Database, Cloud, Shield, Layers, BookOpen, Monitor, BarChart, ArrowRight, Clock, Signal, Laptop } from 'lucide-react'
import { useScrollReveal } from '../components/useScrollReveal'
import SectionHeader from '../components/SectionHeader'

const allCourses = [
  {
    icon: Code,
    title: 'Full Stack Development',
    category: 'Development',
    duration: '6 Months',
    level: 'Beginner – Advanced',
    mode: 'Online / Offline',
    desc: 'Master React, Node.js, MongoDB, and deployment on AWS. Build full production-grade applications from scratch.',
    skills: ['React.js', 'Node.js', 'MongoDB', 'AWS', 'Docker'],
    color: 'from-brand-400 to-brand-600',
    highlight: true,
  },
  {
    icon: Database,
    title: 'Data Science & AI',
    category: 'Data',
    duration: '5 Months',
    level: 'Intermediate',
    mode: 'Online / Offline',
    desc: 'Python, ML algorithms, deep learning, and end-to-end model deployment. Land roles in top analytics firms.',
    skills: ['Python', 'TensorFlow', 'Pandas', 'SQL', 'Power BI'],
    color: 'from-lavender-400 to-lavender-600',
    highlight: false,
  },
  {
    icon: Cloud,
    title: 'Cloud Computing (AWS)',
    category: 'Cloud',
    duration: '3 Months',
    level: 'Beginner',
    mode: 'Online',
    desc: 'Get AWS certified while mastering EC2, S3, Lambda, and cloud architecture for enterprise solutions.',
    skills: ['AWS EC2', 'S3', 'Lambda', 'RDS', 'CloudFormation'],
    color: 'from-teal-400 to-teal-500',
    highlight: false,
  },
  {
    icon: Shield,
    title: 'Cybersecurity',
    category: 'Security',
    duration: '4 Months',
    level: 'Intermediate',
    mode: 'Offline',
    desc: 'Ethical hacking, penetration testing, SIEM tools, and security protocols for modern enterprise environments.',
    skills: ['Kali Linux', 'Wireshark', 'CEH', 'SIEM', 'Firewalls'],
    color: 'from-rose-400 to-rose-600',
    highlight: false,
  },
  {
    icon: Layers,
    title: 'DevOps Engineering',
    category: 'DevOps',
    duration: '3 Months',
    level: 'Advanced',
    mode: 'Online',
    desc: 'CI/CD pipelines, Kubernetes, Docker, and infrastructure as code. Modern DevOps practices for agile teams.',
    skills: ['Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'GitHub Actions'],
    color: 'from-amber-400 to-amber-500',
    highlight: false,
  },
  {
    icon: BookOpen,
    title: 'UI/UX Design',
    category: 'Design',
    duration: '2 Months',
    level: 'Beginner',
    mode: 'Online / Offline',
    desc: 'Figma, user research, wireframing, and prototyping. Create beautiful, user-centric digital products.',
    skills: ['Figma', 'Adobe XD', 'Prototyping', 'Wireframing', 'User Research'],
    color: 'from-pink-400 to-pink-600',
    highlight: false,
  },
  {
    icon: Monitor,
    title: 'Java Backend Development',
    category: 'Development',
    duration: '4 Months',
    level: 'Intermediate',
    mode: 'Offline',
    desc: 'Spring Boot, REST APIs, Hibernate, and microservices architecture used in enterprise Java applications.',
    skills: ['Java', 'Spring Boot', 'Hibernate', 'REST APIs', 'Microservices'],
    color: 'from-orange-400 to-orange-600',
    highlight: false,
  },
  {
    icon: BarChart,
    title: 'Business Analytics',
    category: 'Data',
    duration: '2 Months',
    level: 'Beginner',
    mode: 'Online',
    desc: 'Excel, Power BI, SQL dashboards, and data storytelling to make impactful business decisions.',
    skills: ['Excel', 'Power BI', 'SQL', 'Tableau', 'Google Analytics'],
    color: 'from-cyan-400 to-cyan-600',
    highlight: false,
  },
]

const categories = ['All', 'Development', 'Data', 'Cloud', 'Security', 'DevOps', 'Design']

export default function Courses() {
  const [active, setActive] = useState('All')
  useScrollReveal()

  const filtered = active === 'All' ? allCourses : allCourses.filter(c => c.category === active)

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal">
          <SectionHeader
            /*tag="Our Courses"*/
            title="Find Your Perfect Program"
            subtitle="Comprehensive, industry-aligned courses designed by experts to get you job-ready fast."
          />
        </div>

        {/* Filter Tabs */}
        <div className="reveal flex flex-wrap gap-2 justify-center mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                active === cat
                  ? 'bg-brand-500 text-white shadow-md'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-200 hover:text-brand-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((c, i) => (
            <div
              key={i}
              className={`reveal group bg-white rounded-2xl overflow-hidden border ${c.highlight ? 'border-brand-200' : 'border-slate-100'} shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300`}
            >
              {c.highlight && (
                <div className="bg-brand-500 text-white text-xs font-semibold text-center py-1.5 tracking-wide">
                  ⭐ Most Popular
                </div>
              )}
              <div className={`h-1.5 w-full bg-gradient-to-r ${c.color}`} />
              <div className="p-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center mb-4 shadow-sm`}>
                  <c.icon size={22} className="text-white" />
                </div>
                <h3 className="font-semibold text-slate-800 text-lg mb-2">{c.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{c.desc}</p>

                <div className="flex flex-wrap gap-2 text-xs mb-4">
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                    <Clock size={11} /> {c.duration}
                  </span>
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                    <Signal size={11} /> {c.level}
                  </span>
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                    <Laptop size={11} /> {c.mode}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {c.skills.map(s => (
                    <span key={s} className="px-2 py-0.5 rounded-md bg-brand-50 text-brand-600 text-xs font-medium">
                      {s}
                    </span>
                  ))}
                </div>

                <Link
                  to="/contact"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-brand-50 text-brand-600 font-semibold text-sm hover:bg-brand-500 hover:text-white transition-all duration-200 group-hover:bg-brand-500 group-hover:text-white"
                >
                  Enroll Now <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
