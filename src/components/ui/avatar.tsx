import * as React from 'react'

export function Avatar({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-muted ${className}`} {...props} />
}

export function AvatarImage({ className = '', ...props }: React.ImgHTMLAttributes<HTMLImageElement>) {
  return <img className={`h-full w-full object-cover ${className}`} {...props} />
}

export function AvatarFallback({ className = '', ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={`text-sm font-medium text-muted-foreground ${className}`} {...props} />
}

