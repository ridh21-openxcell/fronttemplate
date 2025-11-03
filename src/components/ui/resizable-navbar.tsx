"use client"
import * as React from 'react'
import { cn } from '@/lib/utils'

export function Navbar({ children }: { children: React.ReactNode }) {
  return (
    <div className="sticky top-0 z-50 w-full border-b bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 py-2 md:px-6">
        {children}
      </div>
    </div>
  )
}

export function NavBody({ children }: { children: React.ReactNode }) {
  return <div className="hidden items-center justify-between md:flex">{children}</div>
}

export function NavbarLogo() {
  return (
    <div className="text-base font-semibold">
      <span className="bg-gradient-to-r from-primary to-primary/40 bg-clip-text text-transparent">FrontTemplate</span>
    </div>
  )
}

export function NavItems({ items }: { items: { name: string; link: string }[] }) {
  return (
    <nav className="flex items-center gap-6 text-sm">
      {items.map((item) => (
        <a key={item.name} href={item.link} className="relative transition-colors hover:text-primary after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all hover:after:w-full">
          {item.name}
        </a>
      ))}
    </nav>
  )
}

export function NavbarButton({ variant = 'primary', className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' }) {
  const base = 'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm transition-colors'
  const styles = variant === 'primary'
    ? 'bg-primary text-primary-foreground hover:opacity-90'
    : 'border bg-background hover:bg-accent hover:text-accent-foreground'
  return <button className={cn(base, styles, className)} {...props} />
}

export function MobileNav({ children }: { children: React.ReactNode }) {
  return <div className="md:hidden">{children}</div>
}

export function MobileNavHeader({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center justify-between py-2">{children}</div>
}

export function MobileNavToggle({ isOpen, onClick }: { isOpen: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} aria-label="Toggle menu" className="inline-flex h-9 w-9 items-center justify-center rounded-md border">
      <span className="text-sm">{isOpen ? '✕' : '☰'}</span>
    </button>
  )
}

export function MobileNavMenu({ isOpen, onClose, children }: { isOpen: boolean; onClose: () => void; children: React.ReactNode }) {
  if (!isOpen) return null
  return (
    <div className="grid gap-4 border-t py-4">
      {children}
    </div>
  )
}

