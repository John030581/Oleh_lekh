import { Card } from "@/components/ui/card"
import { Code2, Blocks, Wallet } from "lucide-react"

export function About() {
  const skills = [
    {
      icon: Code2,
      title: "Smart Contracts",
      description: "Solidity, Rust, and Move development for various blockchain platforms",
    },
    {
      icon: Blocks,
      title: "DApp Development",
      description: "Full-stack Web3 applications with React, Next.js, and ethers.js",
    },
    {
      icon: Wallet,
      title: "DeFi Protocols",
      description: "Experience building and auditing decentralized finance applications",
    },
  ]

  return (
    <section id="about" className="relative py-20 md:py-32">
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="relative">
              <div className="w-64 h-64 mx-auto rounded-full bg-gradient-to-br from-primary to-accent p-1 animate-float">
                <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                  <img src="/professional-developer-portrait.png" alt="Profile" className="w-56 h-56 rounded-full object-cover" />
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Blockchain Developer</h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                With over 5 years of experience in blockchain development, I specialize in creating secure and scalable
                decentralized applications. My expertise spans across multiple blockchain platforms including Ethereum,
                Solana, and Polygon.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I'm passionate about pushing the boundaries of what's possible with blockchain technology and
                contributing to the Web3 ecosystem. My focus is on writing clean, efficient, and secure smart contracts
                that power the next generation of decentralized applications.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <Card
                key={index}
                className="p-6 bg-card/50 backdrop-blur-sm border-border hover:border-primary transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20"
              >
                <skill.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">{skill.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{skill.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
