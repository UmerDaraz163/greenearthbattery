import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/sections/hero"
import { FeaturesSection } from "@/components/sections/features"
import { ProductPreviewSection } from "@/components/sections/product-preview"
import { ReviewsSliderSection } from "@/components/sections/reviews-slider"
import { CTASection } from "@/components/sections/cta"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ProductPreviewSection />
        <ReviewsSliderSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
