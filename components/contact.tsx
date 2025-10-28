import { Card } from "@/components/ui/card"
import { Phone, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Contact() {
  return (
    <section id="contact" className="relative py-20 md:py-32 bg-card/30">
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>

          <p className="text-center text-muted-foreground mb-12 text-lg">
            {"I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions."}
          </p>

          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <Card className="p-8 bg-card/50 backdrop-blur-sm border-border hover:border-primary transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <Phone className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Phone</h3>
                <p className="text-muted-foreground mb-4">Call me directly</p>
                <Button
                  variant="outline"
                  className="transition-all duration-300 hover:scale-105 hover:bg-primary hover:text-primary-foreground bg-transparent"
                  asChild
                >
                  <a href="tel:+1234567890">+1 (234) 567-890</a>
                </Button>
              </div>
            </Card>

            <Card className="p-8 bg-card/50 backdrop-blur-sm border-border hover:border-accent transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/20">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-4">
                  <Send className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-2">Telegram</h3>
                <p className="text-muted-foreground mb-4">Message me on Telegram</p>
                <Button
                  variant="outline"
                  className="transition-all duration-300 hover:scale-105 hover:bg-accent hover:text-accent-foreground bg-transparent"
                  asChild
                >
                  <a href="https://t.me/yourusername" target="_blank" rel="noopener noreferrer">
                    @yourusername
                  </a>
                </Button>
              </div>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground">
              © 2025 Blockchain Developer Portfolio. Built with Next.js and Tailwind CSS.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
