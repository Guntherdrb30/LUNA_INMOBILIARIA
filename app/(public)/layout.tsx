
import { ReactNode } from 'react'

export default function PublicLayout({ children }: { children: ReactNode }) {
  return <section className="bg-surface min-h-screen">{children}</section>
}
