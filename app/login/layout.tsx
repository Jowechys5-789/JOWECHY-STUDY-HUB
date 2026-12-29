// The login page uses the bright modern library photo as the background.
export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        padding: 24,
        boxSizing: 'border-box',
        backgroundImage: "url('/login-bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div
        style={{
          maxWidth: 420,
          margin: '40px auto 0',
          background: 'rgba(255,255,255,0.94)',
          borderRadius: 14,
          padding: 24,
          boxShadow: '0 8px 30px rgba(0,0,0,0.35)'
        }}
      >
        {children}
      </div>
    </div>
  );
}
