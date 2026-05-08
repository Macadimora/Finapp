import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, ArrowRight, ScanLine, Package, FileText, MoreHorizontal, User } from 'lucide-react'
import { pageVariants, pageTransition } from '../theme/motion'
import ScreenContent from '../components/ScreenContent'
import PageHeader from '../components/PageHeader'

// ─── Time-aware greeting ──────────────────────────────────────────────────────
function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

// ─── Bar chart ────────────────────────────────────────────────────────────────
const bars = [62, 38, 55, 45, 85, 50, 40]
const HIGHLIGHT = 4

function ProfitChart() {
  const max = Math.max(...bars)
  return (
    <svg viewBox="0 0 224 72" className="w-full" style={{ height: 72 }}>
      {bars.map((h, i) => {
        const barH = (h / max) * 60
        const x = i * 32 + 4
        return (
          <motion.rect
            key={i}
            x={x} y={72 - barH - 6}
            width={22} height={barH}
            rx={5}
            fill={i === HIGHLIGHT ? '#4F46E5' : '#C7D2FE'}
            initial={{ scaleY: 0, originY: 1 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: 'easeOut' }}
            style={{ transformOrigin: `${x + 11}px 66px` }}
          />
        )
      })}
    </svg>
  )
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <motion.div
      style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column" }}
      variants={pageVariants} initial="initial" animate="animate" exit="exit"
      transition={pageTransition}
    >
      <ScreenContent className="bg-gray-50 px-4 pt-3">
        <PageHeader />

        {/* Greeting */}
        <h1 className="text-2xl font-bold text-gray-900 leading-tight">{getGreeting()}, Alex</h1>
        <p className="text-sm text-gray-400 mt-1 mb-5">Here's what's happening with your business today.</p>

        {/* Add Product */}
        <button
          onClick={() => navigate('/inventory')}
          className="w-full rounded-2xl bg-indigo-600 p-4 mb-3 text-left flex flex-col gap-2 active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 rounded-full border-2 border-white/40 flex items-center justify-center">
              <Plus size={16} className="text-white" />
            </div>
            <ArrowRight size={18} className="text-white/70" />
          </div>
          <div>
            <p className="text-white font-bold text-base">Add Product</p>
            <p className="text-indigo-200 text-xs mt-0.5">Register new items to your stock</p>
          </div>
        </button>

        {/* Scan Receipt */}
        <button
          onClick={() => navigate('/scan')}
          className="w-full rounded-2xl bg-white p-4 mb-5 text-left flex flex-col gap-2 border border-gray-100 shadow-sm active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
              <ScanLine size={16} className="text-gray-600" />
            </div>
            <ArrowRight size={18} className="text-gray-400" />
          </div>
          <div>
            <p className="text-gray-900 font-bold text-base">Scan Receipt</p>
            <p className="text-gray-400 text-xs mt-0.5">Automatically log new business expenses</p>
          </div>
        </button>

        {/* Total Stock Value */}
        <button
          onClick={() => navigate('/inventory')}
          className="w-full bg-white rounded-2xl p-4 mb-3 border border-gray-100 shadow-sm text-left active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
              <Package size={15} className="text-indigo-500" />
            </div>
            <span className="text-xs font-semibold text-emerald-500">+12% vs last month</span>
          </div>
          <p className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase mb-1">Total Stock Value</p>
          <p className="text-2xl font-bold text-gray-900">$142,850.00</p>
        </button>

        {/* Monthly Expenses */}
        <button
          onClick={() => navigate('/expenses')}
          className="w-full bg-white rounded-2xl p-4 mb-3 border border-gray-100 shadow-sm text-left active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
              <FileText size={15} className="text-red-400" />
            </div>
            <span className="text-[10px] font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">+4% vs last month</span>
          </div>
          <p className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase mb-1">Monthly Expenses</p>
          <p className="text-2xl font-bold text-gray-900">$12,430.50</p>
        </button>

        {/* Profit/Loss Chart */}
        <div className="bg-white rounded-2xl p-4 mb-3 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">Profit/Loss Summary</p>
            <button className="active:scale-90 transition-transform">
              <MoreHorizontal size={18} className="text-gray-400" />
            </button>
          </div>
          <ProfitChart />
          <div className="flex items-center justify-between mt-3">
            <span className="text-base font-bold text-gray-900">+$8,240.00</span>
            <button
              onClick={() => navigate('/reports')}
              className="text-xs font-semibold text-indigo-600 active:opacity-70"
            >
              View Report
            </button>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-2xl p-4 mb-3 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <p className="text-base font-bold text-gray-900">Recent Transactions</p>
            <button
              onClick={() => navigate('/expenses')}
              className="text-xs font-semibold text-indigo-600 active:opacity-70"
            >
              See All
            </button>
          </div>
          <div className="flex items-center gap-3 py-2.5 border-b border-gray-50">
            <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
              <Package size={15} className="text-gray-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">Whole Foods Market</p>
              <p className="text-xs text-gray-400">Inventory Restock · 2 hours ago</p>
            </div>
            <span className="text-sm font-bold text-red-500 shrink-0">-$1,240.00</span>
          </div>
          <div className="flex items-center gap-3 py-2.5">
            <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
              <User size={15} className="text-gray-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">Client: Sarah Jenkins</p>
              <p className="text-xs text-gray-400">Invoice #8842 · 5 hours ago</p>
            </div>
            <span className="text-sm font-bold text-emerald-500 shrink-0">+$3,500.00</span>
          </div>
        </div>

        {/* Premium Insight */}
        <div className="rounded-2xl bg-gray-900 p-5 mb-4">
          <span className="inline-block text-[9px] font-bold tracking-widest text-gray-300 border border-gray-600 rounded-full px-2.5 py-0.5 mb-3 uppercase">
            Premium Insight
          </span>
          <h2 className="text-xl font-bold text-white leading-snug mb-2">
            Stock Optimization<br />Suggestion
          </h2>
          <p className="text-xs text-gray-400 leading-relaxed mb-4">
            Based on your recent trends, increasing stock for 'Organic Coffee Beans' by 15% could prevent projected stockouts next month.
          </p>
          <button
            onClick={() => navigate('/inventory')}
            className="w-full bg-white text-gray-900 text-sm font-bold py-3 rounded-xl active:scale-[0.98] transition-transform"
          >
            Review Order Suggestion
          </button>
        </div>
      </ScreenContent>
    </motion.div>
  )
}
