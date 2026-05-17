
import { ReactNode } from 'react'

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-white px-4 py-10 sm:px-6">{children}</div>
}
