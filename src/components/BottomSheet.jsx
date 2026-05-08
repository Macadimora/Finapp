import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { slideUpVariants, slideUpTransition, fadeVariants } from '../theme/motion'

export default function BottomSheet({ open, onClose, title, children }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="absolute inset-0 z-50 flex flex-col justify-end">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 sheet-backdrop"
            variants={fadeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          {/* Sheet */}
          <motion.div
            className="relative bg-white rounded-t-3xl px-5 pt-4 pb-8 shadow-2xl max-h-[85vh] overflow-y-auto no-scrollbar"
            variants={slideUpVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={slideUpTransition}
          >
            {/* Handle */}
            <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />

            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-bold text-gray-900">{title}</h2>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center active:scale-90 transition-transform"
              >
                <X size={15} className="text-gray-500" />
              </button>
            </div>

            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
