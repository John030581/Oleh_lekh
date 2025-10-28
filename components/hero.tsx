"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Send, MessageCircle } from "lucide-react"

export function Hero() {
  const [displayText, setDisplayText] = useState("")
  const fullText = "Blockchain Developer"
  const [isDeleting, setIsDeleting] = useState(false)
  const [loopNum, setLoopNum] = useState(0)
  const [typingSpeed, setTypingSpeed] = useState(150)

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % 1
      const currentText = fullText

      setDisplayText(
        isDeleting
          ? currentText.substring(0, displayText.length - 1)
          : currentText.substring(0, displayText.length + 1),
      )

      setTypingSpeed(isDeleting ? 50 : 150)

      if (!isDeleting && displayText === currentText) {
        setTimeout(() => setIsDeleting(true), 2000)
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false)
        setLoopNum(loopNum + 1)
      }
    }

    const timer = setTimeout(handleType, typingSpeed)
    return () => clearTimeout(timer)
  }, [displayText, isDeleting, loopNum, typingSpeed])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20">
      <div className="container mx-auto px-4 z-10">
        <h1 className="text-4xl md:text-6xl font-bold text-center mb-6">
          {"Hi, I'm"} <span className="text-primary">Oleh lekh</span>
        </h1>
        <div className="text-3xl md:text-4xl text-accent mb-8 h-12 font-mono">
          <div className="w-full flex items-center justify-center h-full">
            <span className="inline-block">{displayText}</span>
            <span className="animate-pulse ml-1">|</span>
          </div>
        </div>
        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty text-center">
          From DeFi protocols to NFT platforms and cross-chain bridges, I help startups and businesses build blockchain products that scale and perform.
          Whether you need a custom smart contract, a DApp frontend, or a complete Web3 ecosystem, I deliver end-to-end blockchain solutions — fast, secure, and production-ready.
        </p>
        <div className="flex gap-4 justify-center mb-8">
            <Button
            size="lg"
            className="transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/50"
            asChild
            >
            <a
              href="/Olehlekh.pdf"
              download="Olehlekh.pdf"
              onClick={async (e) => {
              // Use fetch+blob to ensure download works consistently
              e.preventDefault()
              const res = await fetch("/Olehlekh.pdf")
              const blob = await res.blob()
              const url = URL.createObjectURL(blob)
              const a = document.createElement("a")
              a.href = url
              a.download = "Olehlekh.pdf"
              document.body.appendChild(a)
              a.click()
              a.remove()
              URL.revokeObjectURL(url)
              }}
            >
              Download CV
            </a>
            </Button>
          <Button
            size="lg"
            variant="outline"
            className="transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/50 bg-transparent"
            onClick={() => {
              const element = document.getElementById("about")
              element?.scrollIntoView({ behavior: "smooth" })
            }}
          >
            About Me
          </Button>
        </div>
        <div className="flex gap-4 justify-center">
          <Button
            size="icon"
            variant="ghost"
            className="transition-all duration-300 hover:scale-110 hover:text-primary hover:bg-primary/10"
            asChild
          >
            <a href="https://t.me/STE31STE" target="_blank" rel="noopener noreferrer">
              <Send className="h-6 w-6" />
            </a>
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="transition-all duration-300 hover:scale-110 hover:text-primary hover:bg-primary/10"
            asChild
          >
            <a href="https://wa.me/380685578670" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-6 w-6" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
