// ─── Page Transition ──────────────────────────────────────────────────────────
export const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -8 },
}

export const pageTransition = {
  duration: 0.2,
  ease: 'easeOut',
}

// ─── Slide Up (modals, sheets) ────────────────────────────────────────────────
export const slideUpVariants = {
  initial: { opacity: 0, y: '100%' },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: '100%' },
}

export const slideUpTransition = {
  type: 'spring',
  damping: 28,
  stiffness: 280,
}

// ─── Fade ─────────────────────────────────────────────────────────────────────
export const fadeVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit:    { opacity: 0 },
}
