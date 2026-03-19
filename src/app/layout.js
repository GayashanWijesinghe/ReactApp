import './globals.css'

export const metadata = {
  title: 'Skyline Premium App',
  description: 'Full stack Next.js app with premium aesthetics',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
