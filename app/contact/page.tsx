import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact Us | Green Earth Lithium Ion Battery",
  description: "Get in touch with Green Earth Lithium Ion Battery. Contact us for inquiries, quotes, and support for electric bike and scooter batteries.",
}

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+92 300 1234567", "+92 345 6789012"],
    action: "tel:+923001234567",
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@greenearthlithiumionbattery.com", "sales@greenearthlithiumionbattery.com"],
    action: "mailto:info@greenearthlithiumionbattery.com",
  },
  {
    icon: MapPin,
    title: "Address",
    details: ["Green Earth Lithium Ion Battery", "Main Road, Mardan, KPK, Pakistan"],
    action: "https://maps.google.com",
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Monday - Saturday: 9:00 AM - 7:00 PM", "Sunday: Closed"],
    action: null,
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-secondary/30 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                Contact Us
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Have questions about our batteries? Need a custom quote? We&apos;re here to help. Reach out to us and our team will get back to you as soon as possible.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Contact Info */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Get in Touch</h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Whether you have a question about our products, need technical support, or want to place a bulk order, our team is ready to assist you. Feel free to reach out through any of the channels below.
                </p>

                <div className="space-y-6">
                  {contactInfo.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border"
                    >
                      <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary shrink-0">
                        <item.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                        {item.details.map((detail, index) => (
                          item.action ? (
                            <a
                              key={index}
                              href={item.action}
                              className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                            >
                              {detail}
                            </a>
                          ) : (
                            <p key={index} className="text-sm text-muted-foreground">{detail}</p>
                          )
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* WhatsApp CTA */}
                <div className="mt-8 p-6 rounded-2xl bg-primary text-primary-foreground">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-primary-foreground/10">
                      <MessageCircle className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Chat with us on WhatsApp</h3>
                      <p className="text-sm opacity-90">Quick responses, instant support</p>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/923001234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 block w-full py-3 px-4 rounded-xl bg-primary-foreground text-primary font-medium text-center hover:bg-primary-foreground/90 transition-colors"
                  >
                    Start WhatsApp Chat
                  </a>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <div className="bg-card rounded-2xl p-6 lg:p-8 border border-border">
                  <h2 className="text-2xl font-bold text-foreground mb-2">Send us a Message</h2>
                  <p className="text-muted-foreground mb-6">
                    Fill out the form below and we&apos;ll get back to you within 24 hours.
                  </p>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 lg:py-24 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Quick answers to common questions about our products and services.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[
                {
                  q: "What warranty do you offer?",
                  a: "We offer a 2-year warranty on all our batteries covering manufacturing defects and performance issues.",
                },
                {
                  q: "Do you provide installation?",
                  a: "Yes, we provide free installation for customers in Mardan and nearby areas. Delivery charges may apply for other cities.",
                },
                {
                  q: "How long does delivery take?",
                  a: "Local delivery in KPK takes 1-2 days. For other cities in Pakistan, delivery takes 3-5 business days.",
                },
                {
                  q: "Can I get a custom battery pack?",
                  a: "Absolutely! We specialize in custom battery solutions. Contact us with your requirements for a personalized quote.",
                },
              ].map((faq, index) => (
                <div key={index} className="bg-card rounded-xl p-6 border border-border">
                  <h3 className="font-semibold text-foreground mb-2">{faq.q}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
