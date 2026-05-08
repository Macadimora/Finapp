import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bell, Image, Camera, Zap,
  ScanLine, CheckCircle2, Pencil, User, Store, Calendar, DollarSign,
} from 'lucide-react'
import { pageVariants, pageTransition, slideUpVariants, slideUpTransition } from '../theme/motion'

// ─── States: idle → scanning → processing → result ───────────────────────────
const STATES = { IDLE: 'idle', SCANNING: 'scanning', PROCESSING: 'processing', RESULT: 'result' }

// ─── Animated progress bar ────────────────────────────────────────────────────
function ProgressBar({ target = 84 }) {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setWidth(target), 120)
    return () => clearTimeout(t)
  }, [target])
  return (
    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
      <motion.div
        className="h-full bg-indigo-600 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `₦{width}%` }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
      />
    </div>
  )
}

// ─── Scan overlay corners ─────────────────────────────────────────────────────
function ScanFrame({ active }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="relative w-64 h-44">
        {/* corners */}
        {[
          'top-0 left-0 border-t-2 border-l-2 rounded-tl-lg',
          'top-0 right-0 border-t-2 border-r-2 rounded-tr-lg',
          'bottom-0 left-0 border-b-2 border-l-2 rounded-bl-lg',
          'bottom-0 right-0 border-b-2 border-r-2 rounded-br-lg',
        ].map((cls, i) => (
          <div key={i} className={`absolute w-6 h-6 border-white ₦{cls}`} />
        ))}

        {/* scanning laser line */}
        {active && (
          <motion.div
            className="absolute left-2 right-2 h-0.5 bg-indigo-400/80 rounded-full"
            initial={{ top: '10%' }}
            animate={{ top: '90%' }}
            transition={{ duration: 1.6, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
          />
        )}
      </div>
    </div>
  )
}

// ─── AI Result Sheet ──────────────────────────────────────────────────────────
function ResultSheet({ onConfirm, onEdit }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // animate progress to 84 over time
    const timer = setInterval(() => {
      setProgress(p => {
        if (p >= 84) { clearInterval(timer); return 84 }
        return p + 2
      })
    }, 30)
    return () => clearInterval(timer)
  }, [])

  return (
    <motion.div
      className="absolute inset-x-0 bottom-0 z-20"
      style={{ bottom: 0 }}
      variants={slideUpVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={slideUpTransition}
    >
      {/* backdrop blur */}
      <div className="absolute inset-x-0 bottom-0 top-[-200px] bg-black/30 backdrop-blur-[2px]" />

      <div className="relative bg-white rounded-t-3xl px-5 pt-5 pb-6 shadow-2xl">
        {/* drag handle */}
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-5" />

        {/* AI Processing header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-2xl bg-indigo-50 flex items-center justify-center shrink-0">
            <ScanLine size={20} className="text-indigo-500" />
          </div>
          <div>
            <p className="font-bold text-gray-900 text-base">AI Processing</p>
            <p className="text-xs text-gray-400">
              {progress < 84 ? 'Extracting transaction details...' : 'Extraction complete ✓'}
            </p>
          </div>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-medium text-gray-500">Verification</span>
          <span className="text-xs font-bold text-indigo-600">{progress}%</span>
        </div>
        <ProgressBar target={84} />

        {/* Extracted fields */}
        <div className="mt-4 space-y-2">
          {/* Vendor — full width */}
          <div className="bg-gray-50 rounded-xl px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-gray-400">
              <Store size={14} />
              <span className="text-xs font-medium text-gray-400">Vendor</span>
            </div>
            <span className="text-sm font-semibold text-gray-900">Starlight Café</span>
          </div>

          {/* Date + Total — two columns */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-gray-50 rounded-xl px-3 py-3">
              <div className="flex items-center gap-1.5 text-gray-400 mb-1">
                <Calendar size={12} />
                <span className="text-[10px] font-medium text-gray-400">Date</span>
              </div>
              <p className="text-sm font-semibold text-gray-900">Oct 24, 2023</p>
            </div>
            <div className="bg-gray-50 rounded-xl px-3 py-3">
              <div className="flex items-center gap-1.5 text-gray-400 mb-1">
                <DollarSign size={12} />
                <span className="text-[10px] font-medium text-gray-400">Total</span>
              </div>
              <p className="text-sm font-bold text-indigo-600">₦42.85</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-4">
          <button
            onClick={onConfirm}
            className="flex-1 bg-indigo-600 text-white text-sm font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 active:scale-[0.97] transition-transform"
          >
            <CheckCircle2 size={17} />
            Confirm Entry
          </button>
          <button
            onClick={onEdit}
            className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center shrink-0 active:scale-[0.97] transition-transform self-center"
          >
            <Pencil size={16} className="text-gray-500" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function ScanReceipt() {
  const [uiState, setUiState] = useState(STATES.IDLE)
  const [flash, setFlash] = useState(false)
  const [cameraError, setCameraError] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const videoRef = useRef(null)
  const streamRef = useRef(null)

  // Start camera
  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
    } catch {
      setCameraError(true)
    }
  }, [])

  // Stop camera
  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach(t => t.stop())
    streamRef.current = null
  }, [])

  useEffect(() => {
    startCamera()
    return () => stopCamera()
  }, [startCamera, stopCamera])

  const handleCapture = () => {
    if (uiState !== STATES.IDLE) return
    // Flash effect
    setFlash(true)
    setTimeout(() => setFlash(false), 180)
    setUiState(STATES.SCANNING)
    // Simulate AI processing delay
    setTimeout(() => setUiState(STATES.RESULT), 2200)
  }

  const handleConfirm = () => {
    setConfirmed(true)
    setTimeout(() => {
      setUiState(STATES.IDLE)
      setConfirmed(false)
    }, 1800)
  }

  const handleEdit = () => {
    // stay in result, allow editing later
  }

  const handleRescan = () => setUiState(STATES.IDLE)

  return (
    <motion.div
      style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column" }}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
    >
      {/* ── Camera viewport (fills top area) ─────────────────────────── */}
      <div className="relative flex-1 bg-black overflow-hidden">

        {/* Live camera feed */}
        {!cameraError ? (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            muted
            playsInline
          />
        ) : (
          /* Fallback dark bg if camera denied */
          <div className="absolute inset-0 bg-gray-900 flex flex-col items-center justify-center gap-2">
            <Camera size={32} className="text-gray-600" />
            <p className="text-xs text-gray-500 text-center px-8">Camera access denied.<br />Allow camera permission to scan receipts.</p>
          </div>
        )}

        {/* Flash overlay */}
        <AnimatePresence>
          {flash && (
            <motion.div
              className="absolute inset-0 bg-white z-10"
              initial={{ opacity: 0.9 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            />
          )}
        </AnimatePresence>

        {/* Header overlay */}
        <div
          className="absolute top-0 inset-x-0 z-10 flex items-center justify-between px-4 pt-3 pb-4"
          style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 100%)',
            paddingTop: 'calc(env(safe-area-inset-top) + 12px)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center overflow-hidden">
              <User size={17} className="text-white" />
            </div>
            <span className="text-sm font-semibold text-white">Business Manager</span>
          </div>
          <button className="w-9 h-9 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
            <Bell size={17} className="text-white" />
          </button>
        </div>

        {/* Scan frame (hidden during result) */}
        <AnimatePresence>
          {uiState !== STATES.RESULT && !confirmed && (
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ScanFrame active={uiState === STATES.SCANNING} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scanning status label */}
        <AnimatePresence>
          {uiState === STATES.SCANNING && (
            <motion.div
              className="absolute bottom-8 inset-x-0 flex justify-center z-10"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="bg-black/60 backdrop-blur-sm px-4 py-1.5 rounded-full flex items-center gap-2">
                <motion.div
                  className="w-1.5 h-1.5 rounded-full bg-indigo-400"
                  animate={{ opacity: [1, 0.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                <span className="text-white text-xs font-medium">Analyzing receipt…</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Confirmed success overlay */}
        <AnimatePresence>
          {confirmed && (
            <motion.div
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', damping: 14 }}
                className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center mb-3"
              >
                <CheckCircle2 size={32} className="text-white" />
              </motion.div>
              <p className="text-white font-bold text-base">Entry Saved!</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI Result Sheet */}
        <AnimatePresence>
          {uiState === STATES.RESULT && !confirmed && (
            <ResultSheet onConfirm={handleConfirm} onEdit={handleEdit} />
          )}
        </AnimatePresence>
      </div>

      {/* ── Camera controls bar ───────────────────────────────────────── */}
      <div className="shrink-0 bg-black flex items-center justify-around px-8 py-4">
        {/* Gallery */}
        <button className="w-11 h-11 rounded-full bg-gray-800 flex items-center justify-center active:scale-90 transition-transform">
          <Image size={19} className="text-white/80" />
        </button>

        {/* Shutter */}
        <button
          onClick={uiState === STATES.RESULT ? handleRescan : handleCapture}
          disabled={uiState === STATES.SCANNING}
          className="w-16 h-16 rounded-full border-[3px] border-white flex items-center justify-center active:scale-90 transition-transform disabled:opacity-50"
        >
          <div className={`rounded-full flex items-center justify-center transition-all duration-200
            ₦{uiState === STATES.RESULT ? 'w-10 h-10 bg-indigo-500' : 'w-11 h-11 bg-white'}`}>
            {uiState === STATES.RESULT
              ? <ScanLine size={18} className="text-white" />
              : <Camera size={20} className="text-black" />
            }
          </div>
        </button>

        {/* Flash */}
        <button className="w-11 h-11 rounded-full bg-gray-800 flex items-center justify-center active:scale-90 transition-transform">
          <Zap size={19} className="text-white/80" />
        </button>
      </div>
    </motion.div>
  )
}
