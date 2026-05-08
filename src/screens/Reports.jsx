import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bell, TrendingUp, Wallet, Sparkles,
  ChevronRight, FileText, User, Check,
} from 'lucide-react'
import { pageVariants, pageTransition, fadeVariants } from '../theme/motion'
import ScreenContent from '../components/ScreenContent'
import PageHeader from '../components/PageHeader'
import BottomSheet from '../components/BottomSheet'

// ─── Range selector ───────────────────────────────────────────────────────────
const RANGES = ['7D', '30D', '90D', '1Y']

// ─── SVG line chart — data varies by range ────────────────────────────────────
const chartData = {
  '7D':  { rev: 'M 0,120 C 40,110 80,90  120,80  S 180,60 220,50  S 280,35 320,20', exp: 'M 0,140 C 60,138 100,133 150,130 S 220,125 280,122 S 310,120 320,118' },
  '30D': { rev: 'M 0,130 C 40,120 60,100 90,90  S 130,60 160,55  S 210,30 240,25  S 290,15 320,10', exp: 'M 0,145 C 40,143 70,140 100,138 S 140,130 170,128 S 210,122 240,120 S 290,115 320,112' },
  '90D': { rev: 'M 0,140 C 50,130 90,110 130,95 S 180,70 210,55  S 260,35 300,20  S 315,12 320,10', exp: 'M 0,148 C 60,145 110,140 160,135 S 220,128 270,124 S 305,120 320,118' },
  '1Y':  { rev: 'M 0,150 C 60,140 100,120 150,100 S 210,70 250,50 S 290,25 320,10', exp: 'M 0,155 C 80,150 140,144 190,138 S 250,130 290,124 S 310,120 320,118' },
}

function LineChart({ range }) {
  const d = chartData[range]
  return (
    <div className="w-full">
      <svg viewBox="0 0 320 160" className="w-full" style={{ height: 160 }} preserveAspectRatio="none">
        <defs>
          <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`₦{d.rev} L 320,160 L 0,160 Z`} fill="url(#revGrad)" />
        <path d={d.exp} fill="none" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" />
        <motion.path
          key={range}
          d={d.rev}
          fill="none" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
        <motion.circle
          key={range + 'dot'}
          cx="320" cy="10" r="4" fill="#4F46E5"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 1.1, duration: 0.2 }}
        />
      </svg>
      <div className="flex justify-between px-1 mt-1">
        {['Oct 01','Oct 10','Oct 20','Today'].map(l => (
          <span key={l} className="text-[10px] text-gray-400">{l}</span>
        ))}
      </div>
    </div>
  )
}

// ─── Export sheet ─────────────────────────────────────────────────────────────
function ExportSheet({ open, onClose }) {
  const [selected, setSelected] = useState('PDF')
  const [exporting, setExporting] = useState(false)
  const [done, setDone] = useState(false)

  const handleExport = () => {
    setExporting(true)
    setTimeout(() => { setExporting(false); setDone(true) }, 1500)
    setTimeout(() => { setDone(false); onClose() }, 2800)
  }

  return (
    <BottomSheet open={open} onClose={onClose} title="Export Report">
      <div className="space-y-3">
        <p className="text-xs text-gray-400">Choose your preferred format</p>
        <div className="grid grid-cols-3 gap-2">
          {['PDF', 'CSV', 'XLSX'].map(fmt => (
            <button
              key={fmt}
              onClick={() => setSelected(fmt)}
              className={`py-3 rounded-2xl text-sm font-bold border-2 transition-all
                ₦{selected === fmt ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-100 bg-gray-50 text-gray-600'}`}
            >
              {fmt}
            </button>
          ))}
        </div>
        <div className="bg-gray-50 rounded-2xl px-4 py-3">
          <p className="text-xs font-semibold text-gray-500 mb-1">Includes</p>
          <ul className="space-y-1">
            {['Transaction history', 'Profit/loss summary', 'Category breakdown', 'Stock overview'].map(i => (
              <li key={i} className="flex items-center gap-2 text-xs text-gray-600">
                <Check size={11} className="text-emerald-500 shrink-0" />{i}
              </li>
            ))}
          </ul>
        </div>
        <button
          onClick={handleExport}
          className={`w-full py-3.5 rounded-2xl text-sm font-bold transition-all active:scale-[0.98] flex items-center justify-center gap-2
            ₦{done ? 'bg-emerald-500 text-white' : 'bg-indigo-600 text-white'}`}
        >
          {done ? <><Check size={17} /> Export Ready!</> : exporting ? 'Preparing…' : `Export as ₦{selected}`}
        </button>
      </div>
    </BottomSheet>
  )
}

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function Reports() {
  const [range, setRange] = useState('30D')
  const [exportOpen, setExportOpen] = useState(false)

  return (
    <motion.div
      style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column" }}
      variants={pageVariants} initial="initial" animate="animate" exit="exit"
      transition={pageTransition}
    >
      <ScreenContent className="bg-gray-50 px-4 pt-3">
        <PageHeader />

        <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-2">Growth Trends</h1>
        <p className="text-sm text-gray-400 leading-relaxed mb-6">
          Real-time overview of your financial trajectory over the last 30 days.
        </p>

        {/* Stat Cards */}
        <div className="space-y-3 mb-4">
          <div className="bg-white rounded-2xl px-4 py-4 border border-gray-100 shadow-sm">
            <div className="flex items-start justify-between mb-2">
              <p className="text-xs text-gray-400 font-medium">Net Profit</p>
              <TrendingUp size={18} className="text-indigo-500" />
            </div>
            <p className="text-2xl font-bold text-gray-900">₦12,450.00</p>
            <p className="text-xs font-semibold text-indigo-500 mt-1.5">+14% vs last month</p>
          </div>
          <div className="bg-white rounded-2xl px-4 py-4 border border-gray-100 shadow-sm">
            <div className="flex items-start justify-between mb-2">
              <p className="text-xs text-gray-400 font-medium">Avg. Daily Spend</p>
              <Wallet size={18} className="text-gray-400" />
            </div>
            <p className="text-2xl font-bold text-gray-900">₦415.20</p>
            <p className="text-xs font-semibold text-red-500 mt-1.5">-2.4% vs last month</p>
          </div>
        </div>

        {/* Chart card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 pt-4 pb-3 mb-4">
          <div className="flex items-start justify-between mb-3">
            <h2 className="text-base font-bold text-gray-900 leading-tight">Revenue vs<br />Expenses</h2>
            <div className="flex flex-col gap-1.5 items-end">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-indigo-600" />
                <span className="text-[11px] text-gray-600 font-medium">Revenue</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-gray-300" />
                <span className="text-[11px] text-gray-400 font-medium">Expenses</span>
              </div>
            </div>
          </div>

          {/* Range selector */}
          <div className="flex gap-1 mb-3 bg-gray-50 p-1 rounded-xl">
            {RANGES.map(r => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all
                  ₦{range === r ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-400'}`}
              >
                {r}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={range} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <LineChart range={range} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* AI Insights */}
        <div className="bg-indigo-50 rounded-2xl p-4 mb-4 border border-indigo-100">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center shrink-0">
              <Sparkles size={15} className="text-white" />
            </div>
            <p className="text-sm font-bold text-indigo-700">AI Insights</p>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            Your spending on utilities is{' '}
            <span className="font-bold text-indigo-600">10% lower</span>{' '}
            this week compared to your monthly average. This shift is primarily driven by optimized cooling schedules and reduced weekend operational hours.
          </p>
          <button className="text-sm font-semibold text-indigo-600 active:opacity-70">
            View Detailed Breakdown →
          </button>
        </div>

        {/* Export Report */}
        <button
          onClick={() => setExportOpen(true)}
          className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-4 flex items-center gap-3 mb-4 active:scale-[0.98] transition-transform"
        >
          <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
            <FileText size={16} className="text-gray-500" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-bold text-gray-900">Export Report</p>
            <p className="text-[11px] text-gray-400 mt-0.5">PDF, CSV, or XLSX</p>
          </div>
          <ChevronRight size={16} className="text-gray-400 shrink-0" />
        </button>
      </ScreenContent>

      <ExportSheet open={exportOpen} onClose={() => setExportOpen(false)} />
    </motion.div>
  )
}
