import { useState } from 'react'
import { Bell, User } from 'lucide-react'
import NotificationsSheet from './NotificationsSheet'

const UNREAD = 2

export default function PageHeader() {
  const [notifOpen, setNotifOpen] = useState(false)

  return (
    <>
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center">
            <User size={18} className="text-indigo-500" />
          </div>
          <span className="text-sm font-semibold text-gray-800">Business Manager</span>
        </div>

        <button
          onClick={() => setNotifOpen(true)}
          className="relative w-9 h-9 flex items-center justify-center rounded-full bg-white border border-gray-100 shadow-sm active:scale-90 transition-transform"
        >
          <Bell size={18} className="text-gray-500" />
          {UNREAD > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
              {UNREAD}
            </span>
          )}
        </button>
      </div>

      <NotificationsSheet open={notifOpen} onClose={() => setNotifOpen(false)} />
    </>
  )
}
