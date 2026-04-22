"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Battery, Bike, Zap, Info } from "lucide-react"

const categories = [
  { id: "all", name: "All Products", icon: Battery },
  { id: "ebike", name: "E-Bike Batteries", icon: Bike },
  { id: "scooter", name: "E-Scooter Batteries", icon: Zap },
  { id: "cells", name: "Battery Cells", icon: Battery },
]

const products = [
  // E-Bike Batteries
  {
    id: 1,
    name: "48V 20Ah E-Bike Battery",
    category: "ebike",
    description: "High capacity battery for long range electric bikes. Perfect for daily commuting.",
    specs: ["48V / 20Ah", "960Wh", "70-80km Range", "2000+ Cycles"],
    image: "/images/products/ebike-battery-1.jpg",
  },
  {
    id: 2,
    name: "52V 17.5Ah Premium Pack",
    category: "ebike",
    description: "Premium quality battery pack with Samsung cells for superior performance.",
    specs: ["52V / 17.5Ah", "910Wh", "65-75km Range", "2500+ Cycles"],
    image: "/images/products/ebike-battery-2.jpg",
  },
  {
    id: 3,
    name: "72V 30Ah Heavy Duty",
    category: "ebike",
    description: "Heavy duty battery for high-powered electric bikes and cargo bikes.",
    specs: ["72V / 30Ah", "2160Wh", "100-120km Range", "1800+ Cycles"],
    image: "/images/products/ebike-battery-3.jpg",
  },
  {
    id: 4,
    name: "36V 15Ah Compact",
    category: "ebike",
    description: "Compact and lightweight battery ideal for city e-bikes and folding bikes.",
    specs: ["36V / 15Ah", "540Wh", "40-50km Range", "2000+ Cycles"],
    image: "/images/products/ebike-battery-4.jpg",
  },
  {
    id: 5,
    name: "48V 25Ah Extended Range",
    category: "ebike",
    description: "Extended range battery for touring and long-distance electric bike riders.",
    specs: ["48V / 25Ah", "1200Wh", "90-100km Range", "2200+ Cycles"],
    image: "/images/products/ebike-battery-5.jpg",
  },
  // E-Scooter Batteries
  {
    id: 6,
    name: "60V 20Ah Scooter Battery",
    category: "scooter",
    description: "Standard scooter battery with excellent power delivery and durability.",
    specs: ["60V / 20Ah", "1200Wh", "60-70km Range", "2000+ Cycles"],
    image: "/images/products/scooter-battery-1.jpg",
  },
  {
    id: 7,
    name: "72V 32Ah High Power",
    category: "scooter",
    description: "High power scooter battery for performance electric scooters.",
    specs: ["72V / 32Ah", "2304Wh", "100-120km Range", "1800+ Cycles"],
    image: "/images/products/scooter-battery-2.jpg",
  },
  {
    id: 8,
    name: "60V 30Ah Long Range",
    category: "scooter",
    description: "Long range scooter battery perfect for daily commuters.",
    specs: ["60V / 30Ah", "1800Wh", "80-90km Range", "2000+ Cycles"],
    image: "/images/products/scooter-battery-3.jpg",
  },
  {
    id: 9,
    name: "48V 24Ah Economy",
    category: "scooter",
    description: "Affordable scooter battery without compromising on quality.",
    specs: ["48V / 24Ah", "1152Wh", "50-60km Range", "1800+ Cycles"],
    image: "/images/products/scooter-battery-4.jpg",
  },
  {
    id: 10,
    name: "72V 40Ah Premium",
    category: "scooter",
    description: "Premium scooter battery with the longest range in our collection.",
    specs: ["72V / 40Ah", "2880Wh", "130-150km Range", "2200+ Cycles"],
    image: "/images/products/scooter-battery-5.jpg",
  },
  // Battery Cells
  {
    id: 11,
    name: "18650 Samsung Cells (Pack of 50)",
    category: "cells",
    description: "High quality Samsung 18650 cells for custom battery builds.",
    specs: ["3.7V / 3000mAh", "INR18650-30Q", "15A Discharge", "Grade A"],
    image: "/images/products/battery-cell-1.jpg",
  },
  {
    id: 12,
    name: "21700 LG Cells (Pack of 50)",
    category: "cells",
    description: "Premium LG 21700 cells with excellent energy density.",
    specs: ["3.7V / 5000mAh", "INR21700-50E", "10A Discharge", "Grade A"],
    image: "/images/products/battery-cell-2.jpg",
  },
  {
    id: 13,
    name: "18650 Panasonic NCR (Pack of 50)",
    category: "cells",
    description: "Reliable Panasonic NCR cells trusted by professionals.",
    specs: ["3.7V / 3400mAh", "NCR18650B", "6.8A Discharge", "Grade A"],
    image: "/images/products/battery-cell-3.jpg",
  },
  {
    id: 14,
    name: "32650 LiFePO4 Cells (Pack of 20)",
    category: "cells",
    description: "Safe and long-lasting LiFePO4 cells for demanding applications.",
    specs: ["3.2V / 6000mAh", "IFR32650", "30A Discharge", "3000+ Cycles"],
    image: "/images/products/battery-cell-4.jpg",
  },
  {
    id: 15,
    name: "21700 Molicel (Pack of 50)",
    category: "cells",
    description: "High performance Molicel cells for high-drain applications.",
    specs: ["3.7V / 4200mAh", "P42A", "45A Discharge", "Grade A"],
    image: "/images/products/battery-cell-5.jpg",
  },
  // More products
  {
    id: 16,
    name: "Custom E-Bike Battery Pack",
    category: "ebike",
    description: "Customizable battery pack built to your exact specifications.",
    specs: ["Custom Voltage", "Custom Capacity", "Custom Shape", "BMS Included"],
    image: "/images/products/ebike-battery-6.jpg",
  },
  {
    id: 17,
    name: "60V 25Ah Standard Scooter",
    category: "scooter",
    description: "Our best-selling scooter battery with optimal balance of price and performance.",
    specs: ["60V / 25Ah", "1500Wh", "70-80km Range", "2000+ Cycles"],
    image: "/images/products/scooter-battery-6.jpg",
  },
  {
    id: 18,
    name: "BMS Module 48V 30A",
    category: "cells",
    description: "Battery Management System for 48V battery packs with 30A continuous discharge.",
    specs: ["13S / 48V", "30A Continuous", "60A Peak", "Balance Function"],
    image: "/images/products/battery-cell-6.jpg",
  },
]

export function ProductsGallery() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory)

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              onClick={() => setActiveCategory(category.id)}
              className="flex items-center gap-2"
            >
              <category.icon className="h-4 w-4" />
              {category.name}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-square relative overflow-hidden bg-secondary">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors" />
              </div>
              <div className="p-5">
                <span className="inline-block text-xs font-medium text-primary uppercase tracking-wider mb-2">
                  {categories.find((c) => c.id === product.category)?.name || product.category}
                </span>
                <h3 className="text-lg font-semibold text-foreground mb-2">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {product.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.specs.map((spec, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="w-full flex items-center justify-center gap-2"
                  onClick={() => window.open(`whatsapp://send?phone=923318233047&text=Hi, I'm interested in ${product.name}`, '_blank')}
                >
                  <Info className="h-4 w-4" />
                  Inquire Now
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="bg-secondary/50 rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Need a Custom Battery Solution?
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              We specialize in custom battery packs designed to meet your specific requirements. Contact us for a personalized quote.
            </p>
            <Button asChild size="lg">
              <a href="/contact">Get Custom Quote</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
