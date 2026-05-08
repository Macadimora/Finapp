import { Bell, Package, AlertTriangle, TrendingUp, CheckCircle2 } from 'lucide-react'
import BottomSheet from './BottomSheet'

const notifications = [
  {
    id: 1,
    icon: AlertTriangle,
    iconBg: 'bg-red-50',
    iconColor: 'text-red-500',
    title: 'Low Stock Alert',
    body: 'Premium Chronograph Watch is down to 12 units.',
    time: '2 min ago',
    unread: true,
  },
  {
    id: 2,
    icon: TrendingUp,
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-500',
    title: 'Revenue Milestone',
    body: 'You\'ve hit $12,450 in net profit this month.',
    time: '1 hour ago',
    unread: true,
  },
  {
    id: 3,
    icon: Package,
    iconBg: 'bg-indigo-50',
    iconColor: 'text-indigo-500',
    title: 'AI Sync Complete',
    body: '3 receipts have been categorized and logged.',
    time: '3 hours ago',
    unread: false,
  },
  {
    id: 4,
    icon: CheckCircle2,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-500',
    title: 'Expense Confirmed',
    body: 'Starlight Café receipt ($42.85) saved successfully.',
    time: 'Yesterday',
    unread: false,
  },
]

export default function NotificationsSheet({ open, onClose }) {
  const unreadCount = notifications.filter(n => n.unread).length

  return (
    <BottomSheet open={open} onClose={onClose} title={`Notifications ${unreadCount > 0 ? `(${unreadCount} new)` : ''}`}>
      <div className="space-y-2">
        {notifications.map(n => {
          const Icon = n.icon
          return (
            <div
              key={n.id}
              className={`flex gap-3 p-3 rounded-2xl transition-colors ${n.unread ? 'bg-indigo-50/60' : 'bg-gray-50'}`}
            >
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${n.iconBg}`}>
                <Icon size={16} className={n.iconColor} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-gray-900 truncate">{n.title}</p>
                  {n.unread && <div className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />}
                </div>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{n.body}</p>
                <p className="text-[10px] text-gray-400 mt-1">{n.time}</p>
              </div>
            </div>
          )
        })}
      </div>
    </BottomSheet>
  )
}
