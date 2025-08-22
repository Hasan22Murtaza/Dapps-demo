"use client"

import * as React from "react"
import useEmblaCarousel from "embla-carousel-react"
import type { EmblaCarouselType, EmblaOptionsType, EmblaPluginType } from "embla-carousel"

import { cn } from "@/lib/utils"

type CarouselOrientation = "horizontal" | "vertical"

type CarouselContextValue = {
  api: EmblaCarouselType | null
  orientation: CarouselOrientation
  carouselRef: (node: HTMLDivElement | null) => void
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null)

function useCarouselContext() {
  const ctx = React.useContext(CarouselContext)
  if (!ctx) throw new Error("Carousel components must be used within <Carousel>")
  return ctx
}

type CarouselProps = React.HTMLAttributes<HTMLDivElement> & {
  opts?: EmblaOptionsType
  plugins?: EmblaPluginType[]
  orientation?: CarouselOrientation
}

function Carousel({
  className,
  opts,
  plugins,
  orientation = "horizontal",
  children,
  ...props
}: CarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { axis: orientation === "horizontal" ? "x" : "y", ...opts },
    plugins
  )

  return (
    <div className={cn("relative", className)} {...props}>
      <CarouselContext.Provider
        value={{ api: emblaApi ?? null, orientation, carouselRef: emblaRef }}
      >
        {children}
      </CarouselContext.Provider>
    </div>
  )
}

type CarouselContentProps = React.HTMLAttributes<HTMLDivElement>

function CarouselContent({ className, children, ...props }: CarouselContentProps) {
  const { carouselRef, orientation } = useCarouselContext()

  return (
    <div ref={carouselRef} className="overflow-hidden">
      <div
        className={cn(
          "-ml-4 flex",
          orientation === "vertical" && "-mt-4 flex-col",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </div>
  )
}

type CarouselItemProps = React.HTMLAttributes<HTMLDivElement>

function CarouselItem({ className, ...props }: CarouselItemProps) {
  const { orientation } = useCarouselContext()
  return (
    <div
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full pl-4",
        orientation === "vertical" && "pt-4",
        className
      )}
      {...props}
    />
  )
}

type ControlButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>

function CarouselPrevious({ className, ...props }: ControlButtonProps) {
  const { api, orientation } = useCarouselContext()
  const [disabled, setDisabled] = React.useState(true)

  React.useEffect(() => {
    if (!api) return
    const onSelect = () => setDisabled(!api.canScrollPrev())
    onSelect()
    api.on("select", onSelect)
    return () => {
      api.off("select", onSelect)
    }
  }, [api])

  return (
    <button
      aria-label="Previous slide"
      onClick={() => api?.scrollPrev()}
      disabled={disabled}
      className={cn(
        "absolute inset-y-0 left-0 z-10 m-auto h-10 w-10 rounded-full border bg-background text-foreground shadow-sm disabled:opacity-50",
        orientation === "vertical" && "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2",
        className
      )}
      {...props}
    >
      <span className="sr-only">Previous</span>
      <svg viewBox="0 0 24 24" className="mx-auto size-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M15 18l-6-6 6-6" />
      </svg>
    </button>
  )
}

function CarouselNext({ className, ...props }: ControlButtonProps) {
  const { api, orientation } = useCarouselContext()
  const [disabled, setDisabled] = React.useState(true)

  React.useEffect(() => {
    if (!api) return
    const onSelect = () => setDisabled(!api.canScrollNext())
    onSelect()
    api.on("select", onSelect)
    return () => {
      api.off("select", onSelect)
    }
  }, [api])

  return (
    <button
      aria-label="Next slide"
      onClick={() => api?.scrollNext()}
      disabled={disabled}
      className={cn(
        "absolute inset-y-0 right-0 z-10 m-auto h-10 w-10 rounded-full border bg-background text-foreground shadow-sm disabled:opacity-50",
        orientation === "vertical" && "left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2",
        className
      )}
      {...props}
    >
      <span className="sr-only">Next</span>
      <svg viewBox="0 0 24 24" className="mx-auto size-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 18l6-6-6-6" />
      </svg>
    </button>
  )
}

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
}


