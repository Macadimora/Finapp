import { NavLink } from 'react-router-dom'
import { Home, Package, ScanLine, Receipt, BarChart2 } from 'lucide-react'

const tabs = [
  { to: '/',          label: 'Home',      icon: Home      },
  { to: '/inventory', label: 'Inventory', icon: Package   },
  { to: '/scan',      label: 'Scan',      icon: ScanLine  },
  { to: '/expenses',  label: 'Expenses',  icon: Receipt   },
  { to: '/reports',   label: 'Reports',   icon: BarChart2 },
]

export default function BottomNav() {
  return (
    <nav
      style={{
        flexShrink: 0,
        height: `calc(4rem + env(safe-area-inset-bottom))`,
        paddingBottom: 'env(safe-area-inset-bottom)',
        background: '#ffffff',
        borderTop: '1px solid #F3F4F6',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        zIndex: 40,
      }}
    >
      {tabs.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          style={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, textDecoration: 'none' }}
          className={({ isActive }) => isActive ? 'text-indigo-600' : 'text-gray-400'}
        >
          {({ isActive }) => (
            <>
              <Icon size={21} strokeWidth={isActive ? 2.2 : 1.8} />
              <span style={{ fontSize: 10, fontWeight: isActive ? 600 : 500, letterSpacing: 0.2 }}>{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
