// Study Hub pages use the dark library photo as the background.
export default function HubLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        padding: 24,
        boxSizing: 'border-box',
        backgroundImage: "url('/hub-bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div
        style={{
          maxWidth: 900,
          margin: '0 auto',
          background: 'rgba(255,255,255,0.92)',
          borderRadius: 14,
          padding: 24,
          boxShadow: '0 8px 30px rgba(0,0,0,0.4)'
        }}
      >
        {children}
      </div>
    </div>
  );
}
