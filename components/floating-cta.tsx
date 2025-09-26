"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle, Phone, X } from "lucide-react"

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isExpanded ? (
        <div className="bg-white rounded-3xl shadow-2xl p-6 w-80 border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-lg font-semibold">Tư vấn miễn phí</h3>
            <Button variant="ghost" size="sm" onClick={() => setIsExpanded(false)}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mb-4">Nhận tư vấn từ chuyên gia về sản phẩm QUEENCY</p>

          <div className="space-y-3">
            <Button className="w-full bg-green-500 hover:bg-green-600 text-white" asChild>
              <a href="https://zalo.me/queency" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4 mr-2" />
                Chat Zalo
              </a>
            </Button>

            <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white" asChild>
              <a href="tel:1900xxxx">
                <Phone className="w-4 h-4 mr-2" />
                Gọi ngay: 1900 xxxx
              </a>
            </Button>

            <Button className="w-full bg-accent hover:bg-accent/90 text-white" asChild>
              <a href="https://tongkho.ecoop.vn/search?query=queency" target="_blank" rel="noopener noreferrer">
                Mua ngay
              </a>
            </Button>
          </div>
        </div>
      ) : (
        <Button
          onClick={() => setIsExpanded(true)}
          className="bg-accent hover:bg-accent/90 text-white rounded-full w-14 h-14 shadow-2xl animate-glow"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      )}
    </div>
  )
}
