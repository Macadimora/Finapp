import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Calendar, SlidersHorizontal, Download,
  Plus, Package, Cpu, ShoppingCart, Truck, Box, Coffee,
  CheckCircle2, X,
} from 'lucide-react'
import { pageVariants, pageTransition } from '../theme/motion'
import ScreenContent from '../components/ScreenContent'
import PageHeader from '../components/PageHeader'
import BottomSheet from '../components/BottomSheet'

// ─── Data ─────────────────────────────────────────────────────────────────────
const ALL_TRANSACTIONS = [
  { id: 1, vendor: 'CloudServer Solutions', ref: 'Invoice #29384', date: 'Oct 24, 2023', category: 'Utilities',  categoryColor: 'bg-indigo-100 text-indigo-600', icon: ShoppingCart },
  { id: 2, vendor: 'Global Freight Co.',    ref: 'Ref: B-2023-01', date: 'Oct 22, 2023', category: 'Transport',  categoryColor: 'bg-blue-100 text-blue-600',    icon: Truck        },
  { id: 3, vendor: 'Wholesale Tech Supplies',ref:'Receipt #0034',  date: 'Oct 21, 2023', category: 'Inventory',  categoryColor: 'bg-orange-100 text-orange-500',icon: Box          },
  { id: 4, vendor: 'Downtown Café',          ref: 'Client Meeting', date: 'Oct 20, 2023', category: 'Marketing',  categoryColor: 'bg-pink-100 text-pink-500',    icon: Coffee       },
]

const CATEGORIES = ['All', 'Utilities', 'Transport', 'Inventory', 'Marketing']

// ─── Add Expense Form ─────────────────────────────────────────────────────────
function AddExpenseSheet({ open, onClose, onSave }) {
  const [form, setForm] = useState({ vendor: '', amount: '', date: '', category: 'Utilities', notes: '' })
  const [saved, setSaved] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = () => {
    if (!form.vendor || !form.amount) return
    setSaved(true)
    setTimeout(() => {
      setSaved(false)
      onSave(form)
      setForm({ vendor: '', amount: '', date: '', category: 'Utilities', notes: '' })
      onClose()
    }, 1000)
  }

  return (
    <BottomSheet open={open} onClose={onClose} title="Add Expense">
      <div className="space-y-3">
        <div>
          <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Vendor Name *</label>
          <input
            value={form.vendor}
            onChange={e => set('vendor', e.target.value)}
            placeholder="e.g. Whole Foods Market"
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-indigo-400 transition-colors placeholder:text-gray-400"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Amount *</label>
            <input
              type="number"
              value={form.amount}
              onChange={e => set('amount', e.target.value)}
              placeholder="0.00"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-indigo-400 transition-colors placeholder:text-gray-400"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Date</label>
            <input
              type="date"
              value={form.date}
              onChange={e => set('date', e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-indigo-400 transition-colors"
            />
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Category</label>
          <div className="flex gap-2 flex-wrap">
            {['Utilities', 'Transport', 'Inventory', 'Marketing', 'Other'].map(c => (
              <button
                key={c}
                onClick={() => set('category', c)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${
                  form.category === c ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Notes</label>
          <textarea
            value={form.notes}
            onChange={e => set('notes', e.target.value)}
            placeholder="Optional notes..."
            rows={2}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-indigo-400 transition-colors resize-none placeholder:text-gray-400"
          />
        </div>
        <button
          onClick={handleSave}
          className={`w-full py-3.5 rounded-2xl text-sm font-bold transition-all active:scale-[0.98] flex items-center justify-center gap-2
            ${saved ? 'bg-emerald-500 text-white' : 'bg-indigo-600 text-white'}`}
        >
          {saved ? <><CheckCircle2 size={17} /> Saved!</> : 'Save Expense'}
        </button>
      </div>
    </BottomSheet>
  )
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({ label, value, sub, subColor = 'text-gray-400', iconBg, IconEl }) {
  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-start justify-between">
      <div>
        <p className="text-xs text-gray-400 mb-1">{label}</p>
        <p className="text-xl font-bold text-gray-900 leading-tight">{value}</p>
        <p className={`text-xs font-medium mt-1 ${subColor}`}>{sub}</p>
      </div>
      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${iconBg}`}>
        <IconEl />
      </div>
    </div>
  )
}

// ─── Transaction Row ──────────────────────────────────────────────────────────
function TxRow({ item }) {
  const Icon = item.icon
  return (
    <div className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
      <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
        <Icon size={15} className="text-gray-500" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-900 truncate leading-tight">{item.vendor}</p>
        <p className="text-[11px] text-gray-400 mt-0.5">{item.ref}</p>
      </div>
      <div className="text-right shrink-0 flex flex-col items-end gap-1">
        <p className="text-[11px] text-gray-400">{item.date}</p>
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${item.categoryColor}`}>
          <span className="text-[8px]">✦</span>{item.category}
        </span>
      </div>
    </div>
  )
}

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function Expenses() {
  const [search, setSearch] = useState('')
  const [activeCat, setActiveCat] = useState('All')
  const [addOpen, setAddOpen] = useState(false)
  const [transactions, setTransactions] = useState(ALL_TRANSACTIONS)

  const filtered = transactions.filter(t => {
    const matchSearch = t.vendor.toLowerCase().includes(search.toLowerCase())
    const matchCat = activeCat === 'All' || t.category === activeCat
    return matchSearch && matchCat
  })

  const handleSave = (form) => {
    const icons = { Utilities: ShoppingCart, Transport: Truck, Inventory: Box, Marketing: Coffee, Other: Package }
    const colors = {
      Utilities: 'bg-indigo-100 text-indigo-600', Transport: 'bg-blue-100 text-blue-600',
      Inventory: 'bg-orange-100 text-orange-500', Marketing: 'bg-pink-100 text-pink-500',
      Other: 'bg-gray-100 text-gray-600',
    }
    setTransactions(prev => [{
      id: Date.now(),
      vendor: form.vendor,
      ref: form.notes || 'Manual entry',
      date: form.date || 'Today',
      category: form.category,
      categoryColor: colors[form.category] || colors.Other,
      icon: icons[form.category] || Package,
    }, ...prev])
  }

  return (
    <motion.div
      style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column" }}
      variants={pageVariants} initial="initial" animate="animate" exit="exit"
      transition={pageTransition}
    >
      <ScreenContent className="bg-gray-50 px-4 pt-3">
        <PageHeader />

        <h1 className="text-3xl font-bold text-gray-900 leading-tight">Expenses</h1>
        <p className="text-sm text-gray-400 mt-1.5 mb-4 leading-relaxed">
          Track your business spending across all departments with AI-powered categorization.
        </p>
        <button
          onClick={() => setAddOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white text-sm font-bold px-5 py-3 rounded-xl mb-6 active:scale-[0.97] transition-transform"
        >
          <Plus size={16} />Add Expense
        </button>

        {/* Search */}
        <div className="relative mb-3">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by vendor or amount..."
            className="w-full bg-white border border-gray-200 rounded-xl pl-9 pr-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 outline-none focus:border-indigo-400 transition-colors"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X size={14} className="text-gray-400" />
            </button>
          )}
        </div>

        {/* Category filter chips */}
        <div className="flex gap-2 mb-5 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setActiveCat(c)}
              className={`text-xs font-semibold px-3 py-2 rounded-xl shrink-0 whitespace-nowrap transition-colors border
                ${activeCat === c ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white border-gray-200 text-gray-600'}`}
            >
              {c}
            </button>
          ))}
          <button className="w-9 h-9 bg-white border border-gray-200 rounded-xl flex items-center justify-center shrink-0">
            <Download size={14} className="text-gray-500" />
          </button>
        </div>

        {/* Stat Cards */}
        <div className="space-y-3 mb-5">
          <StatCard label="Total Expenses" value="$12,450.80" sub="↗ 12% vs last month" subColor="text-red-500"
            iconBg="bg-indigo-50" IconEl={() => <Cpu size={17} className="text-indigo-500" />} />
          <StatCard label="Top Category" value="Inventory" sub="42% of total spend"
            iconBg="bg-blue-50" IconEl={() => <Package size={17} className="text-blue-500" />} />
          <StatCard label="Pending AI Sync" value="3 Items" sub="✦ Verification needed" subColor="text-orange-500"
            iconBg="bg-orange-50" IconEl={() => <Cpu size={17} className="text-orange-400" />} />
        </div>

        {/* Transaction History */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-4 overflow-hidden">
          <div className="px-4 pt-4 pb-2 flex items-baseline justify-between border-b border-gray-50">
            <p className="text-sm font-bold text-gray-900">Transaction History</p>
            <p className="text-[11px] text-gray-400">Showing {filtered.length} of {transactions.length}</p>
          </div>
          <div className="grid grid-cols-[1fr_80px_72px] px-4 py-2 bg-gray-50/50">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Vendor</span>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Date</span>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">AI Cate.</span>
          </div>
          <div className="px-4">
            {filtered.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm text-gray-400">No transactions found</p>
                <p className="text-xs text-gray-300 mt-1">Try a different search or category</p>
              </div>
            ) : (
              filtered.map(item => <TxRow key={item.id} item={item} />)
            )}
          </div>
          <div className="border-t border-gray-50 px-4 py-3.5 text-center">
            <button className="text-sm font-semibold text-indigo-600 active:opacity-70">
              View All Transactions →
            </button>
          </div>
        </div>
      </ScreenContent>

      <AddExpenseSheet open={addOpen} onClose={() => setAddOpen(false)} onSave={handleSave} />
    </motion.div>
  )
}
