"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Battery, Zap, Shield, Leaf, Clock, Award } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: Battery,
    title: "Long Battery Life",
    description: "Our batteries are designed to last 5+ years with proper maintenance, offering exceptional value for your investment.",
  },
  {
    icon: Zap,
    title: "Fast Charging",
    description: "Advanced charging technology allows you to charge your battery in just 3-4 hours for a full cycle.",
  },
  {
    icon: Shield,
    title: "Safety First",
    description: "Built-in BMS (Battery Management System) protects against overcharging, over-discharging, and short circuits.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Zero emissions and recyclable materials make our batteries the sustainable choice for the environment.",
  },
  {
    icon: Clock,
    title: "Extended Range",
    description: "Travel up to 80-100 km on a single charge depending on your vehicle and riding conditions.",
  },
  {
    icon: Award,
    title: "Quality Assured",
    description: "Each battery undergoes rigorous quality testing to ensure consistent performance and reliability.",
  },
]

export function FeaturesSection() {
  const containerRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    // Set initial state
    gsap.set(cardsRef.current, {
      opacity: 0,
      y: 50,
    })

    // Create scroll animation
    const cards = cardsRef.current
    gsap.to(cards, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        end: "top 20%",
        toggleActions: "play none none reverse",
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "back.out",
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div ref={containerRef} className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Why Choose Green Earth Batteries?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Experience the perfect combination of performance, safety, and sustainability with our premium lithium-ion batteries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                ref={el => {
                  if (el) cardsRef.current[index] = el
                }}
                className="group relative p-6 lg:p-8 bg-card rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
