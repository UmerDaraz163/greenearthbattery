import Link from "next/link"
import Image from "next/image"
import { Battery, Mail, Phone, MapPin, Facebook, Instagram, MessageCircle } from "lucide-react"

const navigation = {
  main: [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Reviews", href: "/reviews" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
  products: [
    { name: "Electric Bike Batteries", href: "/products#bikes" },
    { name: "Electric Scooter Batteries", href: "/products#scooters" },
    { name: "Battery Cells", href: "/products#cells" },
    { name: "Custom Solutions", href: "/contact" },
  ],
  social: [
    { name: "Facebook", href: "#", icon: Facebook },
    { name: "Instagram", href: "#", icon: Instagram },
    { name: "WhatsApp", href: "#", icon: MessageCircle },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="Green Earth Logo"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-tight">Green Earth</span>
                <span className="text-xs opacity-70 leading-tight">greenearthbattery.com</span>
              </div>
            </Link>
            <p className="mt-4 text-sm opacity-70 leading-relaxed">
              Leading supplier of premium lithium-ion batteries for electric bikes and scooters in Pakistan. Powering your journey with eco-friendly energy solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Quick Links</h3>
            <ul className="mt-4 space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Products</h3>
            <ul className="mt-4 space-y-3">
              {navigation.products.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Contact Us</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 opacity-70 shrink-0 mt-0.5" />
                <span className="text-sm opacity-70">PRC PLAZA SHOP.1 MARDAN, KPK, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 opacity-70 shrink-0" />
                <a href="tel:+923318233047" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  +92 331 823 3047
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 opacity-70 shrink-0" />
                <a href="mailto:zubair@greenearthbattery.com" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  zubair@greenearthbattery.com
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-6 flex gap-4">
              {navigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 transition-colors"
                  aria-label={item.name}
                >
                  <item.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-background/10 pt-8">
          <p className="text-center text-sm opacity-70">
            &copy; {new Date().getFullYear()} Green Earth Lithium Ion Battery. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
