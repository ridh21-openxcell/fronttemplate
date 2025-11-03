import React from 'react'

const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t bg-background">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="bg-gradient-to-r from-primary to-primary/40 bg-clip-text text-base font-semibold text-transparent">FrontTemplate</p>
            <p className="mt-2 text-sm text-muted-foreground">Reusable full‑stack ready UI built with shadcn, mvpblocks and kiboui patterns.</p>
          </div>
          <div>
            <p className="text-sm font-medium">Product</p>
            <div className="mt-3 grid gap-2 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground">Features</a>
              <a href="#" className="hover:text-foreground">Pricing</a>
              <a href="#" className="hover:text-foreground">Status</a>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium">Resources</p>
            <div className="mt-3 grid gap-2 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground">Docs</a>
              <a href="#" className="hover:text-foreground">Guides</a>
              <a href="#" className="hover:text-foreground">Support</a>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium">Legal</p>
            <div className="mt-3 grid gap-2 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground">Privacy</a>
              <a href="#" className="hover:text-foreground">Terms</a>
              <a href="#" className="hover:text-foreground">Security</a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} FrontTemplate. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer

