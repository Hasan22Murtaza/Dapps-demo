"use client"
import { useState } from "react"
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalClose,
} from "@/components/ui/modal"
import { Button } from "../ui/button"

type ConnectModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConnect?: (walletId: string) => void
}

type WalletOption = {
  id: string
  name: string
  desc: string
  image?: string
  section: "installed" | "popular"
}

const DUMMY_WALLETS: WalletOption[] = [
  { id: "metamask", name: "Metamask", desc: "Browser wallet", section: "installed" },
  { id: "bsc", name: "Binance Chain", desc: "Binance Smart Chain", section: "installed" },
  { id: "coin98", name: "Coin98", desc: "Multi-chain wallet", section: "popular" },
  { id: "tokenpocket", name: "Token Pocket", desc: "Mobile wallet", section: "popular" },
  { id: "coinbase", name: "Coinbase", desc: "Exchange wallet", section: "popular" },
  { id: "safepal", name: "Safepal", desc: "Hardware wallet", section: "popular" },
  { id: "walletconnect", name: "WalletConnect", desc: "Connect any wallet", section: "popular" },
]

export default function ConnectModal({ open, onOpenChange, onConnect }: ConnectModalProps) {
  const [activeId, setActiveId] = useState<string | null>(DUMMY_WALLETS[0]?.id ?? null)
  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent mobileEdgeToEdge>
        <ModalHeader>
          <ModalTitle>Connect Wallet</ModalTitle>
          <ModalClose />
        </ModalHeader>
        <div className="text-black lg:px-6 px-2 py-4 space-y-6">
          <div>
            <div className="px-2 pb-3 text-sm font-semibold text-gray-700">Installed</div>
            <div className="space-y-3">
              {DUMMY_WALLETS.filter(w => w.section === "installed").map((w) => (
                <button
                  key={w.id}
                  className="w-full text-left cursor-pointer"
                  onClick={() => setActiveId(w.id)}
                >
                  <div className={`flex items-center justify-between rounded-xl border px-4 py-3 ${activeId === w.id ? "border-[#FF886D]" : "border-gray-200"}`}>
                    <div className="flex items-center gap-3">
                      <div className="size-9 rounded-full bg-black" />
                      <div className="flex flex-col">
                        <span className="text-sm font-medium">{w.name}</span>
                        {/* <span className="text-xs text-gray-500">{w.desc}</span> */}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="px-2 pb-3 text-sm font-semibold text-gray-700">Popular</div>
            <div className="space-y-3">
              {DUMMY_WALLETS.filter(w => w.section === "popular").map((w) => (
                <button
                  key={w.id}
                  className="w-full text-left cursor-pointer"
                  onClick={() => setActiveId(w.id)}
                >
                  <div className={`flex items-center justify-between rounded-xl border px-4 py-3 ${activeId === w.id ? "border-[#FF886D]" : "border-gray-200"}`}>
                    <div className="flex items-center gap-3">
                      <div className="size-9 rounded-full bg-black" />
                      <div className="flex flex-col">
                        <span className="text-sm font-medium">{w.name}</span>
                        {/* <span className="text-xs text-gray-500">{w.desc}</span> */}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button className="bg-gray-200 text-black" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button
              className="bg-[#FF886D] text-white"
              onClick={() => {
                if (activeId) onConnect?.(activeId)
                onOpenChange(false)
              }}
            >
              Connect
            </Button>
          </div>
        </div>
      </ModalContent>
    </Modal>
  )
}


