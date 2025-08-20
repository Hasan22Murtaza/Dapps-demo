"use client"

import React from "react"
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalClose,
} from "@/components/ui/modal"

type SettingsModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function SettingsModal({ open, onOpenChange }: SettingsModalProps) {
  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent mobileEdgeToEdge>
        <ModalHeader>
          <ModalTitle>Settings</ModalTitle>
          <ModalClose />
        </ModalHeader>
        <div className="grid gap-0 text-black">
          <div className="flex items-center justify-between lg:px-6 px-2 mx-2 py-4">
            <span className="text-sm">Slippage</span>
            <span className="rounded-lg border border-gray-200 p-1 text-sm text-black">0.1%</span>
          </div>
        </div>
      </ModalContent>
    </Modal>
  )
}


