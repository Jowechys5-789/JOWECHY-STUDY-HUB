export const metadata = { title: "JOWECHY'S STUDY HUB" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', backgroundColor: '#15110d' }}>
        {children}
      </body>
    </html>
  );
}
