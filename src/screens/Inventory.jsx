import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, SlidersHorizontal, Download, Plus,
  MoreVertical, ChevronLeft, ChevronRight,
  Watch, Headphones, Footprints, Camera, CheckCircle2, Trash2, Pencil,
} from 'lucide-react'
import { pageVariants, pageTransition, fadeVariants } from '../theme/motion'
import ScreenContent from '../components/ScreenContent'
import PageHeader from '../components/PageHeader'
import BottomSheet from '../components/BottomSheet'

// ─── Initial data ─────────────────────────────────────────────────────────────
const INITIAL_PRODUCTS = [
  { id: 1, name: 'Premium Chronograph Watch', sku: 'WA-10294', category: 'Electronics', price: 249, stock: 12,  status: 'low',     icon: Watch,       iconBg: 'bg-gray-800', iconColor: 'text-gray-200' },
  { id: 2, name: 'Wireless Audio Pro',         sku: 'AU-55201', category: 'Accessories', price: 189, stock: 148, status: 'healthy',  icon: Headphones,  iconBg: 'bg-gray-700', iconColor: 'text-white'   },
  { id: 3, name: 'SpeedRun 5.0 Shoes',         sku: 'FT-00923', category: 'Footwear',    price: 120, stock: 54,  status: 'healthy',  icon: Footprints,  iconBg: 'bg-red-100',  iconColor: 'text-red-500' },
  { id: 4, name: 'RetroCam Mark II',           sku: 'CA-88122', category: 'Photography', price: 599, stock: 0,   status: 'out',      icon: Camera,      iconBg: 'bg-gray-200', iconColor: 'text-gray-600'},
]

function deriveStatus(stock) {
  if (stock === 0) return 'out'
  if (stock < 20) return 'low'
  return 'healthy'
}

// ─── Status Badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  if (status === 'low') return (
    <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-red-100 text-red-600 px-2.5 py-1 rounded-full uppercase">▲ Low Stock</span>
  )
  if (status === 'out') return (
    <span className="inline-flex items-center text-[10px] font-bold bg-red-500 text-white px-2.5 py-1 rounded-full uppercase">Out of Stock</span>
  )
  return (
    <span className="inline-flex items-center text-[10px] font-bold bg-indigo-100 text-indigo-600 px-2.5 py-1 rounded-full uppercase">Healthy</span>
  )
}

// ─── Add/Edit Product Sheet ───────────────────────────────────────────────────
function ProductSheet({ open, onClose, onSave, editing = null }) {
  const [form, setForm] = useState(
    editing || { name: '', sku: '', category: 'Electronics', price: '', stock: '' }
  )
  const [saved, setSaved] = useState(false)
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = () => {
    if (!form.name || !form.price) return
    setSaved(true)
    setTimeout(() => {
      setSaved(false)
      onSave(form)
      onClose()
    }, 900)
  }

  return (
    <BottomSheet open={open} onClose={onClose} title={editing ? 'Edit Product' : 'Add Product'}>
      <div className="space-y-3">
        <div>
          <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Product Name *</label>
          <input value={form.name} onChange={e => set('name', e.target.value)}
            placeholder="e.g. Wireless Keyboard"
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-indigo-400 transition-colors placeholder:text-gray-400" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1.5 block">SKU</label>
            <input value={form.sku} onChange={e => set('sku', e.target.value)}
              placeholder="e.g. KB-00123"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-indigo-400 transition-colors placeholder:text-gray-400" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Unit Price *</label>
            <input type="number" value={form.price} onChange={e => set('price', e.target.value)}
              placeholder="0.00"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-indigo-400 transition-colors placeholder:text-gray-400" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Stock Qty</label>
            <input type="number" value={form.stock} onChange={e => set('stock', e.target.value)}
              placeholder="0"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-indigo-400 transition-colors placeholder:text-gray-400" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1.5 block">Category</label>
            <select value={form.category} onChange={e => set('category', e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 text-sm text-gray-800 outline-none focus:border-indigo-400 transition-colors">
              {['Electronics','Accessories','Footwear','Photography','Other'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <button onClick={handleSave}
          className={`w-full py-3.5 rounded-2xl text-sm font-bold transition-all active:scale-[0.98] flex items-center justify-center gap-2
            ${saved ? 'bg-emerald-500 text-white' : 'bg-indigo-600 text-white'}`}>
          {saved ? <><CheckCircle2 size={17} /> Saved!</> : (editing ? 'Update Product' : 'Add Product')}
        </button>
      </div>
    </BottomSheet>
  )
}

// ─── Context Menu Sheet ───────────────────────────────────────────────────────
function ProductMenuSheet({ open, onClose, product, onEdit, onDelete }) {
  if (!product) return null
  return (
    <BottomSheet open={open} onClose={onClose} title={product.name}>
      <div className="space-y-2">
        <button onClick={onEdit}
          className="w-full flex items-center gap-3 px-4 py-3.5 bg-gray-50 rounded-2xl text-sm font-semibold text-gray-800 active:scale-[0.98] transition-transform">
          <Pencil size={16} className="text-indigo-500" /> Edit Product
        </button>
        <button onClick={onDelete}
          className="w-full flex items-center gap-3 px-4 py-3.5 bg-red-50 rounded-2xl text-sm font-semibold text-red-600 active:scale-[0.98] transition-transform">
          <Trash2 size={16} className="text-red-500" /> Delete Product
        </button>
      </div>
    </BottomSheet>
  )
}

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({ item, onMenu }) {
  const Icon = item.icon
  return (
    <motion.div
      className="bg-white rounded-2xl px-4 pt-4 pb-3 border border-gray-100 shadow-sm"
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start gap-3 mb-3">
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${item.iconBg}`}>
          <Icon size={24} className={item.iconColor} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-gray-900 leading-snug">{item.name}</p>
          <p className="text-[11px] text-gray-400 mt-0.5">SKU: {item.sku} · {item.category}</p>
        </div>
      </div>
      <div className="mb-2">
        <p className="text-[10px] text-gray-400 uppercase tracking-wide font-medium">Unit Price</p>
        <p className="text-base font-bold text-gray-900">${Number(item.price).toFixed(2)}</p>
      </div>
      <div className="mb-3">
        <p className="text-[10px] text-gray-400 uppercase tracking-wide font-medium">Stock Level</p>
        <p className={`text-base font-bold ${item.stock === 0 ? 'text-red-500' : item.stock < 20 ? 'text-red-500' : 'text-gray-900'}`}>
          {item.stock} units
        </p>
      </div>
      <div className="flex items-center justify-between">
        <StatusBadge status={deriveStatus(Number(item.stock))} />
        <button
          onClick={() => onMenu(item)}
          className="w-7 h-7 flex items-center justify-center rounded-lg bg-gray-50 active:scale-90 transition-transform"
        >
          <MoreVertical size={16} className="text-gray-400" />
        </button>
      </div>
    </motion.div>
  )
}

const ICONS_BY_CAT = { Electronics: Watch, Accessories: Headphones, Footwear: Footprints, Photography: Camera }
const ICON_STYLES = {
  Electronics: { iconBg: 'bg-gray-800', iconColor: 'text-gray-200' },
  Accessories:  { iconBg: 'bg-gray-700', iconColor: 'text-white'   },
  Footwear:     { iconBg: 'bg-red-100',  iconColor: 'text-red-500' },
  Photography:  { iconBg: 'bg-gray-200', iconColor: 'text-gray-600'},
  Other:        { iconBg: 'bg-indigo-100',iconColor:'text-indigo-500'},
}

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function Inventory() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [addOpen, setAddOpen] = useState(false)
  const [menuProduct, setMenuProduct] = useState(null)
  const [editProduct, setEditProduct] = useState(null)

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  )

  const handleAdd = (form) => {
    const icon = ICONS_BY_CAT[form.category] || Watch
    const style = ICON_STYLES[form.category] || ICON_STYLES.Other
    setProducts(prev => [{
      id: Date.now(), ...form, price: Number(form.price), stock: Number(form.stock),
      icon, ...style, status: deriveStatus(Number(form.stock)),
    }, ...prev])
  }

  const handleUpdate = (form) => {
    const icon = ICONS_BY_CAT[form.category] || Watch
    const style = ICON_STYLES[form.category] || ICON_STYLES.Other
    setProducts(prev => prev.map(p => p.id === form.id
      ? { ...p, ...form, price: Number(form.price), stock: Number(form.stock), icon, ...style, status: deriveStatus(Number(form.stock)) }
      : p
    ))
  }

  const handleDelete = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id))
    setMenuProduct(null)
  }

  const openEdit = () => {
    setEditProduct(menuProduct)
    setMenuProduct(null)
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / 4))

  return (
    <motion.div
      style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column" }}
      variants={pageVariants} initial="initial" animate="animate" exit="exit"
      transition={pageTransition}
    >
      <ScreenContent className="bg-gray-50 px-4 pt-3">
        <PageHeader />

        <p className="text-xs font-bold tracking-widest text-indigo-600 uppercase mb-1">Stock Overview</p>
        <h1 className="text-2xl font-bold text-gray-900 leading-tight">Inventory Management</h1>
        <p className="text-sm text-gray-400 mt-2 mb-4 leading-relaxed">
          Monitor your product levels, track pricing, and manage low-stock alerts.
        </p>
        <button
          onClick={() => setAddOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white text-sm font-bold px-5 py-3 rounded-xl mb-5 active:scale-[0.97] transition-transform"
        >
          <Plus size={16} />Add Product
        </button>

        {/* Search + Filters */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 pt-3 pb-3 mb-4">
          <div className="relative mb-3">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text" value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
              placeholder="Search by name, SKU, or category"
              className="w-full bg-gray-50 rounded-xl pl-8 pr-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 outline-none focus:ring-1 focus:ring-indigo-300 transition"
            />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-1.5 border border-gray-200 text-gray-600 text-xs font-medium px-4 py-2 rounded-xl flex-1 justify-center active:scale-[0.97] transition-transform">
              <SlidersHorizontal size={13} />Filters
            </button>
            <button className="flex items-center gap-1.5 border border-gray-200 text-gray-600 text-xs font-medium px-4 py-2 rounded-xl flex-1 justify-center active:scale-[0.97] transition-transform">
              <Download size={13} />Export
            </button>
          </div>
        </div>

        {/* Cards */}
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div key="empty" {...fadeVariants} className="py-12 text-center">
              <p className="text-sm text-gray-400">No products found</p>
              <p className="text-xs text-gray-300 mt-1">Try a different search term</p>
            </motion.div>
          ) : (
            <div className="space-y-3 mb-4">
              {filtered.map(item => (
                <ProductCard key={item.id} item={item} onMenu={setMenuProduct} />
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Pagination */}
        {filtered.length > 0 && (
          <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm mb-4 bg-white">
            <div className="flex items-center justify-between px-4 py-3">
              <p className="text-[11px] text-gray-400">Showing 1 to {filtered.length} of {products.length} items</p>
              <div className="flex items-center gap-1">
                <button onClick={() => setPage(p => Math.max(1, p - 1))}
                  className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center active:scale-90 transition-transform">
                  <ChevronLeft size={13} className="text-gray-500" />
                </button>
                {Array.from({ length: Math.min(totalPages, 3) }, (_, i) => i + 1).map(n => (
                  <button key={n} onClick={() => setPage(n)}
                    className={`w-7 h-7 rounded-lg text-xs font-bold transition-colors active:scale-90
                      ${page === n ? 'bg-indigo-600 text-white' : 'border border-gray-200 text-gray-500'}`}>
                    {n}
                  </button>
                ))}
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center active:scale-90 transition-transform">
                  <ChevronRight size={13} className="text-gray-500" />
                </button>
              </div>
            </div>
          </div>
        )}
      </ScreenContent>

      {/* FAB */}
      <button
        onClick={() => setAddOpen(true)}
        className="absolute bottom-4 right-4 bg-indigo-600 text-white rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-transform z-10"
        style={{ width: 52, height: 52 }}
      >
        <Plus size={22} />
      </button>

      {/* Sheets */}
      <ProductSheet open={addOpen} onClose={() => setAddOpen(false)} onSave={handleAdd} />
      <ProductSheet open={!!editProduct} onClose={() => setEditProduct(null)} onSave={handleUpdate} editing={editProduct} />
      <ProductMenuSheet
        open={!!menuProduct} product={menuProduct}
        onClose={() => setMenuProduct(null)}
        onEdit={openEdit}
        onDelete={() => handleDelete(menuProduct?.id)}
      />
    </motion.div>
  )
}
