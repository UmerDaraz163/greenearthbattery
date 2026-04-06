"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { Star } from "lucide-react"

const reviews = [
  {
    id: 1,
    name: "Ahmed Khan",
    location: "Lahore",
    rating: 5,
    text: "Bohat zabardast battery hai, meri electric bike ab 70km chali jati hai ek charge pe. Quality behtareen hai!",
  },
  {
    id: 2,
    name: "Muhammad Usman",
    location: "Karachi",
    rating: 5,
    text: "Pehle local battery use karta tha, ab Green Earth ki battery lagayi. Fark zameen asmaan ka hai, highly recommended.",
  },
  {
    id: 3,
    name: "Bilal Ahmad",
    location: "Mardan",
    rating: 5,
    text: "2 saal se use kar raha hun, abhi tak koi problem nahi aayi. Service bhi bohat achi hai, staff helpful hai.",
  },
  {
    id: 4,
    name: "Faisal Malik",
    location: "Peshawar",
    rating: 4,
    text: "Charging time kam hai aur range zyada. Mere scooter ke liye best choice thi ye battery.",
  },
  {
    id: 5,
    name: "Imran Ali",
    location: "Islamabad",
    rating: 5,
    text: "Professional team hai, unhone mujhe guide kiya ke konsi battery mere liye best rahegi. Ab rozana office jata hun bina tension ke.",
  },
  {
    id: 6,
    name: "Shahid Hussain",
    location: "Rawalpindi",
    rating: 5,
    text: "Delivery time pe aayi aur installation bhi free mila. Battery ka performance outstanding hai, 10/10.",
  },
  {
    id: 7,
    name: "Kamran Yousaf",
    location: "Faisalabad",
    rating: 5,
    text: "Warranty ke sath mili battery, peace of mind hai. Ab petrol ke paise bach rahe hain monthly.",
  },
  {
    id: 8,
    name: "Zubair Iqbal",
    location: "Multan",
    rating: 4,
    text: "Eco-friendly option hai ye, environment ke liye bhi acha hai. Quality products mil rahe hain Pakistan mein ab.",
  },
  {
    id: 9,
    name: "Nasir Mahmood",
    location: "Sialkot",
    rating: 5,
    text: "Mera purana scooter naya ho gaya is battery se. Power aur range dono mein improvement hai.",
  },
  {
    id: 10,
    name: "Waqas Ahmed",
    location: "Gujranwala",
    rating: 5,
    text: "Customer service 5 star hai. Koi bhi sawal ho, turant jawab milta hai. Battery bhi lajawab hai.",
  },
]

export function ReviewsSliderSection() {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return

    const slider = containerRef.current.querySelector(".flex")
    if (!slider) return

    // Get the width of one scroll item
    const itemWidth = 350 + 24 // width + margins
    const totalWidth = itemWidth * reviews.length

    // Create infinite scroll animation with GSAP
    gsap.to(slider, {
      x: -totalWidth,
      duration: 80,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize(x => parseFloat(x) % totalWidth)
      }
    })

    return () => {
      gsap.killTweensOf(slider)
    }
  }, [])

  const doubledReviews = [...reviews, ...reviews]

  return (
    <section className="py-16 lg:py-24 bg-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 mb-12">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Customer Reviews
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Hamare satisfied customers ki rai suniye. Trusted by hundreds of customers across Pakistan.
          </p>
        </div>
      </div>

      {/* Infinite scroll container */}
      <div ref={containerRef} className="relative">
        <div className="flex">
          {doubledReviews.map((review, index) => (
            <div
              key={`${review.id}-${index}`}
              className="flex-shrink-0 w-[350px] mx-3"
            >
              <div className="bg-card rounded-2xl p-6 border border-border h-full hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < review.rating
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4 min-h-[80px]">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-semibold text-sm">
                      {review.name.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">{review.name}</p>
                    <p className="text-xs text-muted-foreground">{review.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
