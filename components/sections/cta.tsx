"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export function CTASection() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)
  const contactsRef = useRef([])

  useEffect(() => {
    gsap.set(contentRef.current, {
      opacity: 0,
      x: -50,
    })

    gsap.set(contactsRef.current, {
      opacity: 0,
      y: 30,
      scale: 0.95,
    })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    })

    tl.to(contentRef.current, {
      opacity: 1,
      x: 0,
      duration: 0.8,
      ease: "power3.out",
    }, 0)

    tl.to(contactsRef.current, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      stagger: 0.15,
      ease: "back.out",
    }, 0.2)

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <section ref={sectionRef} className="py-16 lg:py-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div ref={contentRef}>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
              Ready to Power Your Journey?
            </h2>
            <p className="mt-4 text-lg opacity-90 leading-relaxed">
              Get in touch with us today for a free consultation and quote. Our team is here to help you find the perfect battery solution for your electric vehicle.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" variant="secondary" className="text-base">
                <Link href="/contact" className="flex items-center gap-2">
                  Contact Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-base border-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/10 bg-primary-foreground/10">
                <Link href="/products">View Products</Link>
              </Button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div
              ref={el => {
                if (el) contactsRef.current[0] = el
              }}
              className="bg-primary-foreground/10 rounded-2xl p-6"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary-foreground/10 mb-4">
                <Phone className="h-6 w-6" />
              </div>
              <h3 className="font-semibold mb-1">Call Us</h3>
              <a href="tel:+923318233047" className="text-sm opacity-90 hover:opacity-100 transition-opacity">
                +92 331 823 3047
              </a>
            </div>

            <div
              ref={el => {
                if (el) contactsRef.current[1] = el
              }}
              className="bg-primary-foreground/10 rounded-2xl p-6"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary-foreground/10 mb-4">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="font-semibold mb-1">Email Us</h3>
              <a href="mailto:zubair@greenearthbattery.com" className="text-sm opacity-90 hover:opacity-100 transition-opacity break-all">
                zubair@greenearthbattery.com
              </a>
            </div>

            <div
              ref={el => {
                if (el) contactsRef.current[2] = el
              }}
              className="sm:col-span-2 bg-primary-foreground/10 rounded-2xl p-6"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary-foreground/10 mb-4">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="font-semibold mb-1">Visit Us</h3>
              <p className="text-sm opacity-90">
                PRC PLAZA SHOP.1 MARDAN, KPK, Pakistan
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
