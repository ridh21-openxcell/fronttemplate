import * as React from 'react'
import { Link } from 'react-router-dom'
import { useSidebar } from '@/components/ui/sidebar'
import { LayoutDashboard, User, Settings } from 'lucide-react'

export function AdminSidebar() {
  const { open, setOpen } = useSidebar()
  return (
    <aside className={`border-r bg-background ${open ? 'w-64' : 'w-14'} transition-all duration-200`}>
      <div className="flex items-center justify-between px-3 py-3">
        <span className="text-sm font-semibold">{open ? 'Admin' : 'A'}</span>
        <button className="text-sm text-muted-foreground" onClick={() => setOpen(!open)}>{open ? '←' : '→'}</button>
      </div>
      <nav className="grid gap-1 p-2 text-sm">
        <Link to="/admin" className="flex items-center gap-2 rounded-md px-2 py-2 hover:bg-accent hover:text-accent-foreground">
          <LayoutDashboard className="h-4 w-4" />
          {open && <span>Dashboard</span>}
        </Link>
        <Link to="/dashboard" className="flex items-center gap-2 rounded-md px-2 py-2 hover:bg-accent hover:text-accent-foreground">
          <User className="h-4 w-4" />
          {open && <span>User</span>}
        </Link>
        <Link to="/profile" className="flex items-center gap-2 rounded-md px-2 py-2 hover:bg-accent hover:text-accent-foreground">
          <Settings className="h-4 w-4" />
          {open && <span>Profile</span>}
        </Link>
      </nav>
    </aside>
  )
}

