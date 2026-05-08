import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

import AppShell    from './components/AppShell'
import BottomNav   from './navigation/BottomNav'

import Dashboard   from './screens/Dashboard'
import ScanReceipt from './screens/ScanReceipt'
import Expenses    from './screens/Expenses'
import Reports     from './screens/Reports'
import Inventory   from './screens/Inventory'

export default function App() {
  const location = useLocation()

  return (
    <AppShell>
      {/* Page area — flex-1, scrolls internally per screen */}
      <div style={{ flex: 1, minHeight: 0, position: 'relative', overflow: 'hidden' }}>
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/"          element={<Dashboard />}   />
            <Route path="/scan"      element={<ScanReceipt />} />
            <Route path="/expenses"  element={<Expenses />}    />
            <Route path="/reports"   element={<Reports />}     />
            <Route path="/inventory" element={<Inventory />}   />
          </Routes>
        </AnimatePresence>
      </div>

      {/* Nav always visible at bottom */}
      <BottomNav />
    </AppShell>
  )
}
