"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

export function Projects() {
  const [showAll, setShowAll] = useState(false)

  const projects = [
    {
      title: "DeFi Lending Protocol",
      description:
        "A decentralized lending and borrowing platform built on Ethereum with automated market making and yield farming features.",
      tech: ["Solidity", "React", "Ethers.js", "Hardhat"],
      image: "/defi-protocol-dashboard.png",
    },
    {
      title: "NFT Marketplace",
      description:
        "Full-featured NFT marketplace with minting, trading, and auction capabilities. Supports ERC-721 and ERC-1155 standards.",
      tech: ["Solidity", "Next.js", "IPFS", "The Graph"],
      image: "/nft-marketplace-interface.png",
    },
    {
      title: "DAO Governance Platform",
      description:
        "Decentralized autonomous organization platform with proposal creation, voting mechanisms, and treasury management.",
      tech: ["Solidity", "TypeScript", "Snapshot", "Aragon"],
      image: "/dao-governance-dashboard.png",
    },
    {
      title: "Cross-Chain Bridge",
      description:
        "Secure bridge protocol enabling asset transfers between Ethereum and Polygon networks with minimal fees.",
      tech: ["Solidity", "Rust", "Web3.js", "Chainlink"],
      image: "/blockchain-bridge-interface.png",
    },
    {
      title: "Token Staking Platform",
      description:
        "Staking platform with flexible lock periods, reward distribution, and governance token integration.",
      tech: ["Solidity", "React", "Wagmi", "RainbowKit"],
      image: "/crypto-staking-platform.png",
    },
    {
      title: "Decentralized Exchange",
      description:
        "AMM-based DEX with liquidity pools, token swaps, and yield farming opportunities for liquidity providers.",
      tech: ["Solidity", "Vue.js", "Uniswap V3", "Subgraph"],
      image: "/decentralized-exchange-interface.png",
    },
  ]

  const displayedProjects = showAll ? projects : projects.slice(0, 3)

  return (
    <section id="projects" className="relative py-20 md:py-32">
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            My <span className="text-primary">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProjects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden bg-card/50 backdrop-blur-sm border-border hover:border-primary transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="text-xs px-3 py-1 bg-primary/20 text-primary rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 transition-all duration-300 hover:scale-105 hover:bg-primary hover:text-primary-foreground bg-transparent"
                    >
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </Button>
                    <Button size="sm" className="flex-1 transition-all duration-300 hover:scale-105">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Demo
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {projects.length > 3 && (
            <div className="flex justify-center mt-12">
              <Button
                size="lg"
                onClick={() => setShowAll(!showAll)}
                className="transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/50"
              >
                {showAll ? "Show Less" : "Show More Projects"}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
