"use client"

import * as React from "react"
import { SearchIcon } from "lucide-react"

import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalClose,
} from "@/components/ui/modal"
import { Input } from "@/components/ui/input"
import { Button } from "../ui/button"

type Token = {
  id: string
  name: string
  symbol: string
  balance: number
}

const DUMMY_TOKENS: Token[] = [
  { id: "busd", name: "BUSD Token", symbol: "BUSD", balance: 0 },
  { id: "hvn", name: "HVN", symbol: "Hypervent", balance: 1000 },
  { id: "usdt", name: "Tether", symbol: "USDT", balance: 0 },
  { id: "mfx", name: "MetFX Watch to Earn", symbol: "MFX", balance: 0 },
]

type SelectTokenProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSelect?: (token: Token) => void
  activeId?: string
}

export default function SelectTokenModal({
  open,
  onOpenChange,
  onSelect,
  activeId: controlledActiveId,
}: SelectTokenProps) {
  const [query, setQuery] = React.useState("")
  const [activeId, setActiveId] = React.useState<string | undefined>(
    controlledActiveId ?? DUMMY_TOKENS[0]?.id
  )

  React.useEffect(() => {
    if (controlledActiveId) setActiveId(controlledActiveId)
  }, [controlledActiveId])

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return DUMMY_TOKENS
    return DUMMY_TOKENS.filter(
      (t) => t.name.toLowerCase().includes(q) || t.symbol.toLowerCase().includes(q)
    )
  }, [query])

  const handleSelect = (t: Token) => {
    setActiveId(t.id)
  }

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent mobileEdgeToEdge>
        <ModalHeader>
          <ModalTitle>Select Token</ModalTitle>
          <ModalClose />
        </ModalHeader>
        <div className="text-black lg:px-6 px-2 py-4 space-y-4">
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-500" />
            <Input
              placeholder="Search name or address"
              className="pl-9"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            {filtered.map((t) => (
              <button
                key={t.id}
                className="w-full text-left"
                onClick={() => handleSelect(t)}
              >
                <div
                  className={
                    "flex items-center justify-between rounded-xl px-3 py-2 transition-colors " +
                    (activeId === t.id ? "bg-gray-100" : "hover:bg-gray-50")
                  }
                >
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-full bg-black" />
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-500">{t.name}</span>
                      <span className="text-sm font-medium">{t.symbol}</span>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{t.balance}</span>
                </div>
              </button>
            ))}
          </div>
          <div className="flex justify-end gap-2">
            <Button className="bg-gray-200 text-black" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button
              className="bg-[#FF886D] text-white"
              onClick={() => {
                const token = DUMMY_TOKENS.find((tk) => tk.id === activeId)
                if (token) onSelect?.(token)
                onOpenChange(false)
              }}
            >
              Select
            </Button>
          </div>
        </div>
      </ModalContent>
    </Modal>
    
  )
}


