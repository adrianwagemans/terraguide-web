import type { ReactNode } from 'react'

// Root layout — html/body los provee [locale]/layout.tsx
export default function RootLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
