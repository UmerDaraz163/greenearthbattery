"use client"

import { Star, Quote } from "lucide-react"

const allReviews = [
  {
    id: 1,
    name: "Ahmed Khan",
    location: "Lahore",
    rating: 5,
    date: "15 March 2026",
    text: "Bohat zabardast battery hai, meri electric bike ab 70km chali jati hai ek charge pe. Quality behtareen hai! Pehle Chinese battery use karta tha jo 6 mahine mein kharab ho gayi, ye abhi 1.5 saal se chal rahi hai without any issues.",
    product: "48V 20Ah E-Bike Battery",
  },
  {
    id: 2,
    name: "Muhammad Usman",
    location: "Karachi",
    rating: 5,
    date: "12 March 2026",
    text: "Pehle local battery use karta tha, ab Green Earth ki battery lagayi. Fark zameen asmaan ka hai, highly recommended. Charging time bhi kam hai aur backup zyada hai. Installation team bhi bohat professional thi.",
    product: "60V 20Ah Scooter Battery",
  },
  {
    id: 3,
    name: "Bilal Ahmad",
    location: "Mardan",
    rating: 5,
    date: "10 March 2026",
    text: "2 saal se use kar raha hun, abhi tak koi problem nahi aayi. Service bhi bohat achi hai, staff helpful hai. Agar koi issue hota hai to turant resolve karte hain. Best after-sales service in the market.",
    product: "72V 30Ah Heavy Duty",
  },
  {
    id: 4,
    name: "Faisal Malik",
    location: "Peshawar",
    rating: 4,
    date: "8 March 2026",
    text: "Charging time kam hai aur range zyada. Mere scooter ke liye best choice thi ye battery. Sirf 3 ghante mein full charge ho jati hai. Daily 40km travel karta hun, 2 din chalta hai ek charge pe.",
    product: "60V 25Ah Standard Scooter",
  },
  {
    id: 5,
    name: "Imran Ali",
    location: "Islamabad",
    rating: 5,
    date: "5 March 2026",
    text: "Professional team hai, unhone mujhe guide kiya ke konsi battery mere liye best rahegi. Ab rozana office jata hun bina tension ke. Monthly fuel ka kharcha almost zero ho gaya hai, bohat saving hai.",
    product: "52V 17.5Ah Premium Pack",
  },
  {
    id: 6,
    name: "Shahid Hussain",
    location: "Rawalpindi",
    rating: 5,
    date: "2 March 2026",
    text: "Delivery time pe aayi aur installation bhi free mila. Battery ka performance outstanding hai, 10/10. Warranty card bhi mila tha sath mein. Peace of mind hai ke kuch hoga to company responsible hai.",
    product: "48V 25Ah Extended Range",
  },
  {
    id: 7,
    name: "Kamran Yousaf",
    location: "Faisalabad",
    rating: 5,
    date: "28 Feb 2026",
    text: "Warranty ke sath mili battery, peace of mind hai. Ab petrol ke paise bach rahe hain monthly. Pehle 8000 ka petrol dalta tha monthly, ab sirf 500 ka bijli ka bill aata hai for charging.",
    product: "60V 30Ah Long Range",
  },
  {
    id: 8,
    name: "Zubair Iqbal",
    location: "Multan",
    rating: 4,
    date: "25 Feb 2026",
    text: "Eco-friendly option hai ye, environment ke liye bhi acha hai. Quality products mil rahe hain Pakistan mein ab. Mujhe khushi hai ke humari next generation ke liye kuch kar raha hun green energy use karke.",
    product: "36V 15Ah Compact",
  },
  {
    id: 9,
    name: "Nasir Mahmood",
    location: "Sialkot",
    rating: 5,
    date: "22 Feb 2026",
    text: "Mera purana scooter naya ho gaya is battery se. Power aur range dono mein improvement hai. Acceleration bhi better ho gaya hai. Friends sab poochte hain ke kahan se li hai, unhein bhi recommend kar diya.",
    product: "72V 32Ah High Power",
  },
  {
    id: 10,
    name: "Waqas Ahmed",
    location: "Gujranwala",
    rating: 5,
    date: "20 Feb 2026",
    text: "Customer service 5 star hai. Koi bhi sawal ho, turant jawab milta hai. Battery bhi lajawab hai. WhatsApp pe message karo to 5 minute mein reply aa jata hai. Itni responsive company rarely milti hai.",
    product: "48V 20Ah E-Bike Battery",
  },
  {
    id: 11,
    name: "Tariq Mehmood",
    location: "Quetta",
    rating: 5,
    date: "18 Feb 2026",
    text: "Quetta jaisa extreme weather mein bhi battery sahi kaam kar rahi hai. Summer mein bhi aur winter mein bhi performance consistent hai. Ye bohat important hai because yahan temperature bohat vary karta hai.",
    product: "72V 40Ah Premium",
  },
  {
    id: 12,
    name: "Adnan Rashid",
    location: "Hyderabad",
    rating: 5,
    date: "15 Feb 2026",
    text: "Business ke liye 3 scooters hain, sab mein Green Earth battery lagayi hai. Delivery work ke liye perfect hai. Riders khush hain ke heavy load mein bhi achha chalta hai. ROI 6 months mein recover ho gaya.",
    product: "60V 30Ah Long Range",
  },
]

export function AllReviews() {
  return (
    <section className="py-16 lg:py-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            All Customer Reviews
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Read detailed reviews from our satisfied customers across Pakistan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {allReviews.map((review) => (
            <div
              key={review.id}
              className="bg-card rounded-2xl p-6 lg:p-8 border border-border hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-bold">
                      {review.name.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{review.name}</h4>
                    <p className="text-sm text-muted-foreground">{review.location}</p>
                  </div>
                </div>
                <Quote className="h-8 w-8 text-primary/20" />
              </div>

              <div className="flex items-center gap-2 mb-3">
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
                <span className="text-sm text-muted-foreground ml-2">{review.date}</span>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-4">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="pt-4 border-t border-border">
                <span className="text-xs font-medium text-primary uppercase tracking-wider">
                  Product: {review.product}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
