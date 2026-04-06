import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ReviewsSliderSection } from "@/components/sections/reviews-slider"
import { AllReviews } from "@/components/all-reviews"

export const metadata: Metadata = {
  title: "Customer Reviews | Green Earth Lithium Ion Battery",
  description: "Read what our customers say about Green Earth batteries. Trusted by hundreds of satisfied customers across Pakistan.",
}

export default function ReviewsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-secondary/30 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                Customer Reviews
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Hamare satisfied customers ki rai suniye. See what our customers from across Pakistan have to say about our products and services.
              </p>
            </div>
          </div>
        </section>

        <ReviewsSliderSection />
        <AllReviews />
      </main>
      <Footer />
    </div>
  )
}
