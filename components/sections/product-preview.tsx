"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const products = [
  {
    id: 1,
    name: "Electric Bike Battery 48V",
    category: "E-Bike",
    image: "/images/products/ebike-battery-1.jpg",
  },
  {
    id: 2,
    name: "Scooter Battery Pack 60V",
    category: "E-Scooter",
    image: "/images/products/scooter-battery-1.jpg",
  },
  {
    id: 3,
    name: "Premium Cell Module",
    category: "Battery Cells",
    image: "/images/products/battery-cell-1.jpg",
  },
  {
    id: 4,
    name: "High Performance 72V",
    category: "E-Bike",
    image: "/images/products/ebike-battery-2.jpg",
  },
]

export function ProductPreviewSection() {
  const containerRef = useRef(null)
  const productsRef = useRef([])

  useEffect(() => {
    gsap.set(productsRef.current, {
      opacity: 0,
      y: 40,
      scale: 0.95,
    })

    const products = productsRef.current
    gsap.to(products, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      stagger: 0.15,
      ease: "back.out",
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <section className="py-16 lg:py-24 bg-secondary/30">
      <div ref={containerRef} className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Our Products
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Discover our range of high-quality lithium-ion batteries designed specifically for electric bikes and scooters.
            </p>
          </div>
          <Button asChild variant="outline" className="w-fit">
            <Link href="/products" className="flex items-center gap-2">
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <Link
              key={product.id}
              href="/products"
              ref={el => {
                if (el) productsRef.current[index] = el
              }}
              className="group block bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="aspect-square relative overflow-hidden bg-secondary">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <span className="text-xs font-medium text-primary uppercase tracking-wider">
                  {product.category}
                </span>
                <h3 className="mt-1 text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
