import { motion } from 'framer-motion'
import { pageVariants, pageTransition } from '../theme/motion'
import ScreenContent from '../components/ScreenContent'

// Generic placeholder — replaced screen-by-screen as designs arrive.
export default function PlaceholderScreen({ name }) {
  return (
    <motion.div
      className="flex flex-col h-full"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
    >
      <ScreenContent className="flex items-center justify-center">
        <p className="text-sm text-gray-400">{name} — design pending</p>
      </ScreenContent>
    </motion.div>
  )
}
