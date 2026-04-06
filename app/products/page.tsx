import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductsGallery } from "@/components/products-gallery"

export const metadata: Metadata = {
  title: "Products | Green Earth Lithium Ion Battery",
  description: "Browse our range of premium lithium-ion batteries for electric bikes and scooters. High quality, long-lasting, eco-friendly battery solutions.",
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-secondary/30 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                Our Products
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Explore our comprehensive range of lithium-ion batteries designed for electric bikes, scooters, and other electric vehicles. Quality you can trust.
              </p>
            </div>
          </div>
        </section>

        <ProductsGallery />
      </main>
      <Footer />
    </div>
  )
}
