'use client'

import { motion } from 'framer-motion'
import { BookOpen, Brain, Clock, FileText, StickyNote, BarChart2 } from 'lucide-react'

const features = [
  {
    icon: <BookOpen className="h-6 w-6 text-[#7fb236]" />,
    title: "AI Study Planner",
    description:
      "Enter your subject and exam date — Evolve-ed generates a personalized week-by-week study plan with daily tasks, goals, and time estimates tailored to your schedule.",
    preview: (
      <div className="bg-white rounded-xl border-2 border-black p-4 space-y-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
          <span className="text-xs text-gray-400 ml-2">Study Plan — Mathematics</span>
        </div>
        <div className="bg-[#f0ffdb] rounded-lg p-3 border border-[#7fb236]">
          <p className="text-xs font-bold text-gray-700">Week 1 Goals</p>
          <ul className="mt-1 space-y-1">
            {['Algebra fundamentals', 'Quadratic equations', 'Practice problems set A'].map(g => (
              <li key={g} className="text-xs text-gray-600 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7fb236] inline-block" />{g}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-1.5">
          {['Mon · 2h — Introduction & Theory', 'Tue · 1.5h — Problem Sets', 'Wed · 2h — Practice Exam'].map((d, i) => (
            <div key={i} className="flex items-center justify-between bg-gray-50 rounded px-3 py-1.5 border border-gray-200">
              <span className="text-xs text-gray-600">{d}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${i === 0 ? 'bg-[#f0ffdb] text-[#5a8a20]' : 'bg-gray-100 text-gray-400'}`}>
                {i === 0 ? 'Today' : 'Upcoming'}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    icon: <Brain className="h-6 w-6 text-[#7fb236]" />,
    title: "AI-Curated Resources",
    description:
      "Evolve-ed searches the web and curates the top free learning resources for any subject — videos, courses, docs, and tutorials — ranked by quality and relevance.",
    preview: (
      <div className="bg-white rounded-xl border-2 border-black p-4 space-y-2">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
          <span className="text-xs text-gray-400 ml-2">Resources — Python</span>
        </div>
        {[
          { title: 'Python for Everybody — Coursera', type: 'Video Course', color: 'bg-blue-50 text-blue-600' },
          { title: 'Official Python Docs', type: 'Documentation', color: 'bg-purple-50 text-purple-600' },
          { title: 'freeCodeCamp Python Tutorial', type: 'Interactive', color: 'bg-green-50 text-green-600' },
        ].map((r, i) => (
          <div key={i} className="flex items-start gap-3 p-3 rounded-lg border border-gray-200 hover:border-[#7fb236] transition-colors">
            <div className="w-8 h-8 bg-[#f0ffdb] rounded-lg flex items-center justify-center flex-shrink-0">
              <Brain className="w-4 h-4 text-[#7fb236]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gray-800 truncate">{r.title}</p>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium mt-1 inline-block ${r.color}`}>{r.type}</span>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: <FileText className="h-6 w-6 text-[#7fb236]" />,
    title: "PDF Chat Assistant",
    description:
      "Upload any PDF — textbook, research paper, lecture notes — and chat with it. Get instant answers with exact page references and relevant excerpts highlighted.",
    preview: (
      <div className="bg-white rounded-xl border-2 border-black p-4 space-y-2">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
          <span className="text-xs text-gray-400 ml-2">Scribe — lecture_notes.pdf</span>
        </div>
        <div className="space-y-2">
          <div className="flex justify-end">
            <div className="bg-[#f0ffdb] border border-[#7fb236] rounded-xl rounded-tr-sm px-3 py-2 max-w-[80%]">
              <p className="text-xs text-gray-700">What is the main theory in chapter 3?</p>
            </div>
          </div>
          <div className="flex justify-start">
            <div className="bg-gray-50 border border-gray-200 rounded-xl rounded-tl-sm px-3 py-2 max-w-[85%]">
              <p className="text-xs text-gray-700">Chapter 3 introduces <strong>Cognitive Load Theory</strong>, which suggests working memory is limited...</p>
              <p className="text-xs text-[#7fb236] mt-1 font-medium">📑 Source: Page 42–44</p>
            </div>
          </div>
          <div className="flex justify-end">
            <div className="bg-[#f0ffdb] border border-[#7fb236] rounded-xl rounded-tr-sm px-3 py-2 max-w-[80%]">
              <p className="text-xs text-gray-700">Give me a summary of page 50</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: <Clock className="h-6 w-6 text-[#7fb236]" />,
    title: "Pomodoro Timer",
    description:
      "Stay focused with a built-in Pomodoro timer. Track your study sessions, view your daily and weekly statistics, and build consistent study habits over time.",
    preview: (
      <div className="bg-white rounded-xl border-2 border-black p-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
          <span className="text-xs text-gray-400 ml-2">Timer</span>
        </div>
        <div className="flex flex-col items-center gap-3">
          <div className="relative w-28 h-28">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#e5e7eb" strokeWidth="8" />
              <circle cx="50" cy="50" r="42" fill="none" stroke="#7fb236" strokeWidth="8"
                strokeDasharray="263.9" strokeDashoffset="70" strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-gray-800">18:32</span>
              <span className="text-xs text-[#7fb236] font-medium">Focus</span>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="px-4 py-1.5 bg-[#7fb236] text-white rounded-lg text-xs font-semibold border-2 border-b-4 border-black">Pause</div>
            <div className="px-4 py-1.5 bg-white rounded-lg text-xs font-semibold border-2 border-b-4 border-black text-gray-600">Reset</div>
          </div>
          <div className="flex gap-4 w-full mt-1">
            {[['Sessions', '4'], ['Today', '1h 40m'], ['Streak', '5d']].map(([label, val]) => (
              <div key={label} className="flex-1 bg-gray-50 rounded-lg p-2 text-center border border-gray-200">
                <p className="text-sm font-bold text-gray-800">{val}</p>
                <p className="text-xs text-gray-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: <StickyNote className="h-6 w-6 text-[#7fb236]" />,
    title: "Smart Notes",
    description:
      "Create, organize, and search notes with rich text formatting. Organize by subject, access across devices, and keep all your study material in one place.",
    preview: (
      <div className="bg-white rounded-xl border-2 border-black p-4 space-y-2">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
          <span className="text-xs text-gray-400 ml-2">Notes</span>
        </div>
        {[
          { title: 'Calculus — Chain Rule', date: 'Today', tag: 'Maths' },
          { title: 'Newton\'s Laws Summary', date: 'Yesterday', tag: 'Physics' },
          { title: 'Essay Structure Template', date: '2 days ago', tag: 'English' },
        ].map((n, i) => (
          <div key={i} className={`p-3 rounded-lg border-2 ${i === 0 ? 'border-[#7fb236] bg-[#f0ffdb]' : 'border-gray-200 bg-gray-50'}`}>
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-gray-800">{n.title}</p>
              <span className="text-xs px-2 py-0.5 bg-white rounded-full border border-gray-200 text-gray-500">{n.tag}</span>
            </div>
            <p className="text-xs text-gray-400 mt-1">{n.date}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: <BarChart2 className="h-6 w-6 text-[#7fb236]" />,
    title: "Progress Tracking",
    description:
      "Visualize your study streaks, session history, and plan completion. Stay motivated with clear progress indicators that show how far you've come.",
    preview: (
      <div className="bg-white rounded-xl border-2 border-black p-4 space-y-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
          <span className="text-xs text-gray-400 ml-2">Progress</span>
        </div>
        <div className="space-y-2">
          {[
            { label: 'Mathematics', pct: 72 },
            { label: 'Physics', pct: 45 },
            { label: 'English', pct: 88 },
          ].map(({ label, pct }) => (
            <div key={label}>
              <div className="flex justify-between mb-1">
                <span className="text-xs font-medium text-gray-700">{label}</span>
                <span className="text-xs text-[#7fb236] font-semibold">{pct}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-[#7fb236] h-2 rounded-full transition-all" style={{ width: `${pct}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 pt-1">
          {[['12', 'Sessions'], ['8h', 'This week'], ['5', 'Day streak']].map(([val, label]) => (
            <div key={label} className="bg-[#f0ffdb] rounded-lg p-2 text-center border border-[#c5e08a]">
              <p className="text-sm font-bold text-gray-800">{val}</p>
              <p className="text-xs text-gray-500">{label}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
]

export function FeaturesShowcase() {
  return (
    <section className="py-12 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
          Everything you need to study smarter
        </h2>
        <p className="mt-3 text-gray-500 text-sm sm:text-base max-w-xl mx-auto">
          Six powerful tools — all in one place, all powered by AI.
        </p>
      </motion.div>

      <div className="grid gap-10 md:gap-14 max-w-5xl mx-auto">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}
          >
            {/* Text side */}
            <div className="flex-1 space-y-4">
              <div className="w-12 h-12 bg-[#f0ffdb] rounded-xl flex items-center justify-center border-2 border-b-4 border-r-4 border-black">
                {feature.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800">{feature.title}</h3>
              <p className="text-gray-500 text-sm sm:text-base leading-relaxed">{feature.description}</p>
            </div>

            {/* Preview side */}
            <div className="flex-1 w-full">
              <div className="rounded-2xl border-2 border-b-4 border-r-4 border-black overflow-hidden shadow-sm bg-[#f7f4ec] p-4">
                {feature.preview}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
