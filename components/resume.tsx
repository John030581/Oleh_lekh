import { Card } from "@/components/ui/card"
import { GraduationCap, Briefcase } from "lucide-react"

export function Resume() {
  const education = [
    {
      year: "2018 - 2022",
      title: "Bachelor of Computer Science",
      institution: "Mariupol University",
      description: "Specialized in distributed systems and cryptography",
    },
    // {
    //   year: "2022 - 2023",
    //   title: "Blockchain Development Bootcamp",
    //   institution: "ConsenSys Academy",
    //   description: "Advanced smart contract development and security",
    // },
  ]

  const experience = [
    {
      year: "2024 - Present",
      title: "Senior Blockchain Developer",
      company: "Fiverr.",
      description: "Built DEXs, DeFi platforms, and launchpads across Solana, Sui, and Sonic; engineered a multi-chain bridge connecting major EVM networks; and created trading bots and on-chain gaming apps that drive engagement and interoperability.",
    },
    {
      year: "2022 - 2024",
      title: "Cryptocurrency and Defi Specialist",
      company: "Digisol Tech",
      description: "Worked on a broad range of DeFi projects—including yield farming, Olympus DAO forks, NFT staking, and Tomb Finance–based systems—developing 10+ custom smart contracts, 100+ tokens and NFT collections, and implementing smart contract integrations, frontends, and SDKs across Solana and multiple EVM networks.",
    },
    {
      year: "2020 - 2022",
      title: "Blockchain Developer",
      company: "Freelancer",
      description: "Worked alongside senior engineers to develop, test, and deploy Solidity smart contracts using Truffle and Ganache, built TypeScript libraries for on-chain data integration via Etherscan, Coingecko, and Harmony APIs, developed React-based dashboards with real-time data visualization, led blockchain consulting for an exchange and yield farming platform on Tron, maintained a Parity Ethereum node with secure oracle data handling, and designed and deployed enterprise-grade smart contracts aligned with complex business requirements.",
    },
  ]

  return (
    <section id="resume" className="relative py-20 md:py-32 bg-card/30">
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            My <span className="text-primary">Journey</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <GraduationCap className="h-8 w-8 text-primary" />
                <h3 className="text-2xl font-bold">Education</h3>
              </div>
              <div className="space-y-6">
                {education.map((item, index) => (
                  <Card
                    key={index}
                    className="p-6 bg-card/50 backdrop-blur-sm border-l-4 border-l-primary hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
                  >
                    <div className="text-sm text-primary font-semibold mb-2">{item.year}</div>
                    <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                    <div className="text-accent mb-2">{item.institution}</div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-8">
                <Briefcase className="h-8 w-8 text-primary" />
                <h3 className="text-2xl font-bold">Experience</h3>
              </div>
              <div className="space-y-6">
                {experience.map((item, index) => (
                  <Card
                    key={index}
                    className="p-6 bg-card/50 backdrop-blur-sm border-l-4 border-l-accent hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
                  >
                    <div className="text-sm text-accent font-semibold mb-2">{item.year}</div>
                    <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                    <div className="text-primary mb-2">{item.company}</div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
