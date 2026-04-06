import { Metadata } from "next"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/sections/cta"
import { Battery, Users, Award, Leaf, Target, Eye } from "lucide-react"

export const metadata: Metadata = {
  title: "About Us | Green Earth Lithium Ion Battery",
  description: "Learn about Green Earth Lithium Ion Battery - Pakistan's trusted provider of eco-friendly battery solutions for electric bikes and scooters.",
}

const stats = [
  { label: "Years in Business", value: "5+" },
  { label: "Happy Customers", value: "500+" },
  { label: "Products Sold", value: "2000+" },
  { label: "Cities Served", value: "25+" },
]

const values = [
  {
    icon: Leaf,
    title: "Sustainability",
    description: "We are committed to providing eco-friendly energy solutions that reduce carbon emissions and protect our environment for future generations.",
  },
  {
    icon: Award,
    title: "Quality",
    description: "Every battery we sell undergoes rigorous quality testing to ensure it meets our high standards of performance and reliability.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description: "Our customers are at the heart of everything we do. We strive to provide exceptional service and support at every step.",
  },
  {
    icon: Battery,
    title: "Innovation",
    description: "We continuously invest in the latest battery technology to offer our customers the most advanced and efficient products available.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-secondary/30 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                  About Green Earth
                </h1>
                <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                  Green Earth Lithium Ion Battery is Pakistan&apos;s leading provider of premium lithium-ion batteries for electric vehicles. Based in Mardan, KPK, we are dedicated to powering Pakistan&apos;s transition to clean, sustainable transportation.
                </p>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                  Founded with a vision to make eco-friendly transportation accessible to all, we have grown to serve thousands of customers across Pakistan with our high-quality battery solutions.
                </p>
              </div>
              <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden">
                <Image
                  src="/images/about-hero.jpg"
                  alt="Green Earth Battery Team"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-4xl lg:text-5xl font-bold">{stat.value}</div>
                  <div className="mt-2 text-sm lg:text-base opacity-80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              <div className="bg-card rounded-2xl p-8 lg:p-10 border border-border">
                <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-6">
                  <Target className="h-7 w-7" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To accelerate Pakistan&apos;s transition to sustainable transportation by providing affordable, high-quality lithium-ion batteries that empower individuals and businesses to embrace clean energy. We aim to make electric vehicles a viable option for everyone while reducing our nation&apos;s dependence on fossil fuels.
                </p>
              </div>
              <div className="bg-card rounded-2xl p-8 lg:p-10 border border-border">
                <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-6">
                  <Eye className="h-7 w-7" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To be Pakistan&apos;s most trusted name in electric vehicle battery solutions. We envision a future where clean, efficient, and sustainable transportation is the norm, and Green Earth batteries power millions of vehicles across the country, contributing to a healthier planet for generations to come.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 lg:py-24 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Our Core Values
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                The principles that guide everything we do at Green Earth.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="bg-card rounded-2xl p-6 border border-border hover:border-primary/50 hover:shadow-lg transition-all"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4">
                    <value.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative aspect-square rounded-2xl overflow-hidden">
                <Image
                  src="/images/why-choose-us.jpg"
                  alt="Quality Battery Manufacturing"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                  Why Choose Green Earth?
                </h2>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  At Green Earth, we understand that choosing the right battery is crucial for your electric vehicle&apos;s performance. That&apos;s why we go above and beyond to ensure you get the best product and service.
                </p>
                <ul className="mt-6 space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">1</span>
                    <span className="text-muted-foreground">Premium quality cells from trusted manufacturers like Samsung, LG, and Panasonic</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">2</span>
                    <span className="text-muted-foreground">Comprehensive warranty and after-sales support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">3</span>
                    <span className="text-muted-foreground">Free installation and technical guidance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">4</span>
                    <span className="text-muted-foreground">Competitive pricing with flexible payment options</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">5</span>
                    <span className="text-muted-foreground">Nationwide delivery to all major cities in Pakistan</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
