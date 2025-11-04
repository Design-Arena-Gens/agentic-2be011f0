export const metadata = {
  title: 'Chinese Dota Players - Tier 1 Tournaments 2025',
  description: 'Chinese Dota 2 players who competed in Liquipedia Tier 1 tournaments in 2025',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
