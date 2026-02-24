import React from 'react'
import { Linkedin, Github, Star, Briefcase } from 'lucide-react'
import { useScrollReveal } from '../components/useScrollReveal'
import SectionHeader from '../components/SectionHeader'

const trainers = [
  {
    name: 'Arjun Kapoor',
    designation: 'Lead Instructor – Full Stack',
    specialization: 'React, Node.js, AWS',
    experience: '12 Years',
    bio: 'Former Senior Engineer at Amazon. Arjun has led teams building scalable microservices and mentored 1,000+ students in full-stack development.',
    rating: 4.9,
    students: 1200,
    avatar: 'AK',
    color: 'bg-brand-500',
    linkedin: '#',
    github: '#',
  },
  {
    name: 'Priya Venkat',
    designation: 'Data Science Expert',
    specialization: 'ML, Deep Learning, Python',
    experience: '10 Years',
    bio: 'Ex-Google Data Scientist with publications in top-tier ML conferences. Priya brings real research and industry experience to every session.',
    rating: 4.9,
    students: 980,
    avatar: 'PV',
    color: 'bg-lavender-500',
    linkedin: '#',
    github: '#',
  },
  {
    name: 'Karthik Rajan',
    designation: 'Cloud & DevOps Trainer',
    specialization: 'AWS, Docker, Kubernetes',
    experience: '9 Years',
    bio: 'AWS Certified Solutions Architect with experience at IBM and Wipro. Karthik simplifies complex cloud architectures for rapid learning.',
    rating: 4.8,
    students: 870,
    avatar: 'KR',
    color: 'bg-teal-500',
    linkedin: '#',
    github: '#',
  },
  {
    name: 'Neha Gupta',
    designation: 'Cybersecurity Specialist',
    specialization: 'Ethical Hacking, SIEM',
    experience: '8 Years',
    bio: 'CEH and CISSP certified security expert. Neha has consulted for BFSI sector clients and brings real-world threat scenarios to the classroom.',
    rating: 4.8,
    students: 640,
    avatar: 'NG',
    color: 'bg-rose-500',
    linkedin: '#',
    github: '#',
  },
  {
    name: 'Vijay Srinivasan',
    designation: 'Java & Backend Architect',
    specialization: 'Java, Spring Boot, Microservices',
    experience: '14 Years',
    bio: "Architect at HCL with expertise in enterprise Java systems. Vijay's structured teaching approach helps students master complex backend patterns quickly.",
    rating: 4.9,
    students: 1100,
    avatar: 'VS',
    color: 'bg-amber-500',
    linkedin: '#',
    github: '#',
  },
  {
    name: 'Meera Pillai',
    designation: 'UI/UX Design Lead',
    specialization: 'Figma, Design Systems, UX Research',
    experience: '7 Years',
    bio: 'Senior UX designer from Flipkart. Meera blends aesthetic sensibility with user psychology to teach design that converts and delights.',
    rating: 4.9,
    students: 760,
    avatar: 'MP',
    color: 'bg-pink-500',
    linkedin: '#',
    github: '#',
  },
]

export default function Trainers() {
  useScrollReveal()

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal">
          <SectionHeader
            /*tag="Our Experts"*/
            title="Learn from Industry Leaders"
            subtitle="Our trainers are working professionals with proven track records at top companies – not just educators."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {trainers.map((t, i) => (
            <div
              key={i}
              className="reveal group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Card Header */}
              <div className="relative h-28 bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
                <div className={`w-20 h-20 rounded-2xl ${t.color} flex items-center justify-center text-white text-2xl font-bold shadow-lg`}>
                  {t.avatar}
                </div>
              </div>

              <div className="p-6">
                <div className="text-center mb-4">
                  <h3 className="font-semibold text-slate-800 text-lg">{t.name}</h3>
                  <p className="text-brand-500 text-sm font-medium">{t.designation}</p>
                </div>

                <p className="text-slate-500 text-sm leading-relaxed mb-5 text-center">{t.bio}</p>

                <div className="grid grid-cols-3 gap-3 text-center mb-5 bg-slate-50 rounded-xl p-3">
                  <div>
                    <div className="flex items-center justify-center gap-1 mb-0.5">
                      <Star size={13} className="text-amber-400 fill-amber-400" />
                      <span className="font-semibold text-slate-800 text-sm">{t.rating}</span>
                    </div>
                    <div className="text-slate-400 text-xs">Rating</div>
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800 text-sm mb-0.5">{t.experience}</div>
                    <div className="text-slate-400 text-xs">Experience</div>
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800 text-sm mb-0.5">{t.students.toLocaleString()}+</div>
                    <div className="text-slate-400 text-xs">Students</div>
                  </div>
                </div>

                {/* Specializations */}
                <div className="flex flex-wrap gap-1.5 justify-center mb-5">
                  {t.specialization.split(', ').map(s => (
                    <span key={s} className="px-2.5 py-1 rounded-full bg-brand-50 text-brand-600 text-xs font-medium">
                      {s}
                    </span>
                  ))}
                </div>

                {/* Social Links */}
                <div className="flex justify-center gap-3">
                  <a
                    href={t.linkedin}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0077b5] text-white text-xs font-medium hover:opacity-90 active:scale-95 transition-all"
                  >
                    <Linkedin size={13} /> LinkedIn
                  </a>
                  <a
                    href={t.github}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 text-white text-xs font-medium hover:opacity-90 active:scale-95 transition-all"
                  >
                    <Github size={13} /> GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Join as Trainer CTA */}
        <div className="reveal mt-16 bg-gradient-to-br from-brand-50 to-lavender-50 rounded-3xl p-10 text-center border border-brand-100">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Briefcase size={22} className="text-brand-500" />
            <span className="font-semibold text-brand-600">Join Our Faculty</span>
          </div>
          <h3 className="font-display text-2xl text-slate-800 mb-3">Are You an Industry Expert?</h3>
          <p className="text-slate-500 text-base mb-6 max-w-lg mx-auto">
            We're always looking for passionate professionals to join our team of trainers and shape the next generation of tech talent.
          </p>
          <a
            href="mailto:careers@elevateit.in"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 active:scale-95 transition-all shadow-md"
          >
            Apply to Teach
          </a>
        </div>
      </div>
    </div>
  )
}
