"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface TooltipProps {
  children: React.ReactNode
  content: string
  className?: string
}

const Tooltip = ({ children, content, className }: TooltipProps) => {
  const [isVisible, setIsVisible] = React.useState(false)

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div className={cn(
          "absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 px-3 py-2 bg-black text-white text-sm rounded-md shadow-lg whitespace-nowrap z-50",
          "before:content-[''] before:absolute before:top-full before:left-1/2 before:transform before:-translate-x-1/2 before:border-4 before:border-transparent before:border-t-black",
          className
        )}>
          {content}
        </div>
      )}
    </div>
  )
}

export { Tooltip }
