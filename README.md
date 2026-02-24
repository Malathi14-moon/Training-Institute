# ElevateIT – Premier Training Institute Website

A professional, premium-quality static training institute website built with **React.js**, **Vite**, and **Tailwind CSS**.

---

## 🎯 Project Overview

ElevateIT is a fully responsive, multi-page training institute website showcasing IT and skill-based courses, expert trainers, successful alumni, and career-focused programs. The design features a clean corporate aesthetic with soft blues, lavender, pastel teal, and neutral greys.

---

## 🔧 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React.js | ^18.2.0 | UI library |
| Vite | ^5.1.0 | Build tool & dev server |
| Tailwind CSS | ^3.4.1 | Utility-first styling |
| React Router DOM | ^6.22.0 | Client-side routing |
| Lucide React | ^0.344.0 | Icon library |

---

## 🚀 How to Install & Run

### Prerequisites
- Node.js >= 16.x
- npm >= 8.x

### Steps

```bash
# 1. Extract the ZIP file
unzip elevateit-training-institute.zip
cd training-institute

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open your browser at: **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Folder Structure

```
training-institute/
├── public/                  # Static public assets
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx       # Sticky responsive navigation bar
│   │   ├── Footer.jsx       # Site-wide footer
│   │   ├── SectionHeader.jsx# Reusable section title/subtitle block
│   │   └── useScrollReveal.js # Scroll-based animation hook
│   ├── pages/               # Route-level page components
│   │   ├── Home.jsx         # Landing page with hero, highlights, courses, testimonials
│   │   ├── Courses.jsx      # Filterable course catalog
│   │   ├── Trainers.jsx     # Expert trainer profiles
│   │   ├── Alumni.jsx       # Alumni success stories
│   │   ├── Programs.jsx     # Student, corporate & internship programs
│   │   └── Contact.jsx      # Contact form with info & map placeholder
│   ├── App.jsx              # Root component with Router & layout
│   ├── main.jsx             # React DOM entry point
│   └── index.css            # Tailwind imports + global styles
├── index.html               # HTML entry point (Google Fonts, meta)
├── package.json             # Project metadata & dependencies
├── tailwind.config.js       # Tailwind theme extensions
├── postcss.config.js        # PostCSS config for Tailwind
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

---

## 📄 Pages

| Page | Route | Description |
|---|---|---|
| Home | `/` | Hero, stats, highlights, popular courses, testimonials, CTA |
| Courses | `/courses` | Filterable course cards with skills, duration, level, mode |
| Trainers | `/trainers` | Trainer profiles with rating, experience, bio, social links |
| Alumni | `/alumni` | Success stories, company logos, placement stats |
| Programs | `/programs` | Student, corporate & internship program details + how it works |
| Contact | `/contact` | Contact form (UI), address, hours, map placeholder |

---

## 🎨 Design System

- **Fonts**: DM Serif Display (headings) + Plus Jakarta Sans (body)
- **Colors**: Brand blue, lavender, pastel teal, amber, rose
- **Components**: Rounded cards (2xl/3xl), soft shadows, gradient accents
- **Animations**: Scroll-triggered fade-up reveal, hover lift + shadow, navbar scroll shadow

---

## ✅ Features

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Smooth scroll-reveal animations
- ✅ Sticky navbar with scroll shadow effect
- ✅ Category filter on Courses page
- ✅ Functional contact form with success state
- ✅ Consistent design system across all pages
- ✅ Clean, production-grade component architecture
- ✅ No backend required – fully static

---

## 📧 Contact

For questions or support: hello@elevateit.in
