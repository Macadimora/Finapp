// Scrollable screen body — flex-1 fills remaining space above the fixed nav
export default function ScreenContent({ children, className = '' }) {
  return (
    <main
      className={`flex-1 overflow-y-auto overscroll-contain ${className}`}
      style={{
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: '1rem',
        minHeight: 0, // critical: lets flex-1 shrink properly inside a flex column
      }}
    >
      {children}
    </main>
  )
}
