
import { createContext, useContext, useState, type ReactNode } from 'react'

interface InquiryModalContextType {
  isOpen: boolean
  ctaType: string
  openModal: (ctaType: string) => void
  closeModal: () => void
}

const InquiryModalContext = createContext<InquiryModalContextType | undefined>(undefined)

export function InquiryModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [ctaType, setCtaType] = useState('')

  const openModal = (type: string) => {
    setCtaType(type)
    setIsOpen(true)
  }

  const closeModal = () => {
    setIsOpen(false)
  }

  return (
    <InquiryModalContext.Provider value={{ isOpen, ctaType, openModal, closeModal }}>
      {children}
    </InquiryModalContext.Provider>
  )
}

export function useInquiryModal() {
  const context = useContext(InquiryModalContext)
  if (context === undefined) {
    throw new Error('useInquiryModal must be used within an InquiryModalProvider')
  }
  return context
}
