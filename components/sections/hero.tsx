"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Shield, Leaf } from "lucide-react"

export function HeroSection() {
  const sectionRef = useRef(null)
  const badgeRef = useRef(null)
  const headingRef = useRef(null)
  const descRef = useRef(null)
  const buttonsRef = useRef(null)
  const imageRef = useRef(null)
  const statsRef = useRef(null)

  useEffect(() => {
    // Initial state - elements hidden
    gsap.set([badgeRef.current, headingRef.current, descRef.current, buttonsRef.current], {
      opacity: 0,
      y: 30
    })
    gsap.set(imageRef.current, { opacity: 0, scale: 0.9, rotateY: -20 })
    gsap.set(statsRef.current?.children, { opacity: 0, y: 20 })

    // Create animation timeline
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

    // Badge animation
    tl.to(badgeRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.6,
    }, 0)

    // Heading animation
    tl.to(headingRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
    }, 0.1)

    // Description animation
    tl.to(descRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
    }, 0.2)

    // Buttons animation
    tl.to(buttonsRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
    }, 0.3)

    // Image animation
    tl.to(imageRef.current, {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      duration: 1,
      delay: 0.2
    }, 0)

    // Stats animation - stagger
    tl.to(statsRef.current?.children, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1
    }, 0.5)

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-secondary/30" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div
              ref={badgeRef}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            >
              <Leaf className="h-4 w-4" />
              Eco-Friendly Energy Solutions
            </div>
            
            <h1
              ref={headingRef}
              className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance"
            >
              Powering Pakistan&apos;s
              <span className="text-primary block mt-2">Electric Future</span>
            </h1>
            
            <p
              ref={descRef}
              className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              Premium lithium-ion batteries designed for electric bikes and scooters. Experience longer range, faster charging, and superior performance with our eco-friendly battery solutions.
            </p>

            <div ref={buttonsRef} className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="text-base">
                <Link href="/products" className="flex items-center gap-2">
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base">
                <Link href="/contact">Get a Quote</Link>
              </Button>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="mt-12 grid grid-cols-3 gap-6">
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-primary">5 Years</div>
                <div className="text-sm text-muted-foreground">Battery Life</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Eco-Friendly</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative lg:pl-8">
            <div ref={imageRef} className="relative aspect-square max-w-lg mx-auto"
              style={{ perspective: "1000px" }}
            >
              <div className="absolute inset-0 bg-primary/20 rounded-3xl rotate-6" />
              <div className="absolute inset-0 bg-accent/20 rounded-3xl -rotate-3" />
              <div className="relative bg-card rounded-3xl overflow-hidden shadow-2xl border border-border">
                <Image
                  src="/images/hero-battery.jpg"
                  alt="Premium Lithium Ion Battery for Electric Vehicles"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-card rounded-xl p-4 shadow-lg border border-border">
                <div className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Fast Charging</span>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-card rounded-xl p-4 shadow-lg border border-border">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">2 Year Warranty</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
