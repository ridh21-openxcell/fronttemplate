import * as React from 'react'

type Ctx = {
  open: boolean
  setOpen: (v: boolean) => void
}

const DropdownContext = React.createContext<Ctx | null>(null)

export function DropdownMenu({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  return (
    <DropdownContext.Provider value={{ open, setOpen }}>
      <div className="relative inline-block">{children}</div>
    </DropdownContext.Provider>
  )
}

export function DropdownMenuTrigger({ asChild, children }: { asChild?: boolean; children: React.ReactElement }) {
  const ctx = React.useContext(DropdownContext)!
  const child = React.cloneElement(children, {
    onClick: (e: React.MouseEvent) => {
      children.props.onClick?.(e)
      ctx.setOpen(!ctx.open)
    }
  })
  return asChild ? child : <button type="button">{child}</button>
}

export function DropdownMenuContent({ align = 'start', children }: { align?: 'start' | 'end'; children: React.ReactNode }) {
  const ctx = React.useContext(DropdownContext)!
  return ctx.open ? (
    <div className={`absolute z-50 mt-2 min-w-[12rem] rounded-md border bg-popover p-1 text-popover-foreground shadow-md ${align === 'end' ? 'right-0' : 'left-0'}`}>
      {children}
    </div>
  ) : null
}

export function DropdownMenuLabel({ children }: { children: React.ReactNode }) {
  return <div className="px-2 py-1.5 text-sm font-medium text-muted-foreground">{children}</div>
}

export function DropdownMenuItem({ asChild, children, onClick }: { asChild?: boolean; children: React.ReactElement | string; onClick?: () => void }) {
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      className: `${(children.props as any).className ?? ''} flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground`,
      onClick
    })
  }
  return (
    <button type="button" onClick={onClick} className="flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground">
      {children}
    </button>
  )
}

export function DropdownMenuSeparator() {
  return <div className="my-1 h-px w-full bg-border" />
}

