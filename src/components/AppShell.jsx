export default function AppShell({ children }) {
  return (
    <div
      className="flex flex-col bg-gray-50"
      style={{
        height: '100dvh',
        maxWidth: '480px',
        margin: '0 auto',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {children}
    </div>
  )
}
