"use client"

import { useScroll, useTransform } from "framer-motion"
import { Hero } from "@/components/hero"
import { FeaturedCategories } from "@/components/featured-categories"
import { BestSellers } from "@/components/best-sellers"
import { BrandStory } from "@/components/brand-story"
import { Lookbook } from "@/components/lookbook"
import { Newsletter } from "@/components/newsletter"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export default function Home() {
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <FeaturedCategories />
      <BestSellers />
      <BrandStory />
      <Lookbook />
      <Newsletter />
      <Footer />
    </main>
  )
}
