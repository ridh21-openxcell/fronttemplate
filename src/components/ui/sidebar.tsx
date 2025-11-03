import * as React from 'react'

type SidebarContextType = {
  open: boolean
  setOpen: (v: boolean) => void
}

const SidebarContext = React.createContext<SidebarContextType | null>(null)

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(true)
  return (
    <SidebarContext.Provider value={{ open, setOpen }}>
      <div className="flex min-h-[calc(100vh-64px)]">{children}</div>
    </SidebarContext.Provider>
  )
}

export function SidebarInset({ children }: { children: React.ReactNode }) {
  return <div className="flex-1">{children}</div>
}

export function useSidebar() {
  const ctx = React.useContext(SidebarContext)
  if (!ctx) throw new Error('useSidebar must be used within SidebarProvider')
  return ctx
}

