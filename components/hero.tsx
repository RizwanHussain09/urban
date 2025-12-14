"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import soccerImage from "./soccer-game-concept.jpg"
import { useState, useEffect } from "react"

export function Hero() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        {/* New clothing store image */}
        <div className="relative w-full h-full">
          <img
            src={soccerImage.src}
            alt="Stylish urban model in premium streetwear"
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
          {/* Enhanced gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        </div>

        {/* Floating geometric shapes for depth */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="absolute top-1/4 left-1/4 w-64 h-64 border border-white/5 rounded-full"
          />
          <motion.div
            animate={{ x: [0, 100, 0] }}
            transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="absolute bottom-1/4 right-1/4 w-32 h-32 border border-white/3 rounded-full"
          />
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 flex items-center justify-center gap-2"
          >
            <Sparkles className="h-4 w-4 text-yellow-400" />
            <span className="inline-block text-sm uppercase tracking-[0.3em] text-white/90 font-medium mb-4 bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              Limited Edition 2026
            </span>
            <Sparkles className="h-4 w-4 text-yellow-400" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 text-white text-balance leading-[0.9]"
          >
            <span className="bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent">
              Redefine
            </span>
            <br />
            <span className="italic font-light bg-gradient-to-r from-gray-300 via-white to-gray-300 bg-clip-text text-transparent">
              Urban Elegance
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto text-balance font-light leading-relaxed"
          >
            Where contemporary design meets unparalleled comfort. For those who don't follow trends—they set them.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Button
              size="lg"
              className="text-base px-12 py-8 bg-gradient-to-r from-white to-gray-100 text-black hover:from-gray-100 hover:to-white hover:scale-105 transition-all duration-300 shadow-2xl shadow-white/20 font-medium group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                Shop Now
                <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-gray-200 to-white"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
            </Button>

            {/* View Collection button - Transparent with white border */}
            <Button
              size="lg"
              className="text-base px-12 py-8 border-2 border-white text-white hover:bg-white/10 hover:scale-105 transition-all duration-300 shadow-2xl shadow-white/20 font-medium group relative overflow-hidden backdrop-blur-sm bg-transparent"
            >
              <span className="relative z-10 flex items-center">
                View Collection
                <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
              </span>
              <motion.div
                className="absolute inset-0 bg-white/5"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-16 grid grid-cols-3 gap-8 max-w-xl mx-auto text-white/80"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">150+</div>
              <div className="text-sm uppercase tracking-wider">Premium Items</div>
            </div>
            <div className="text-center border-x border-white/20">
              <div className="text-3xl font-bold text-white mb-2">48h</div>
              <div className="text-sm uppercase tracking-wider">Express Delivery</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">5★</div>
              <div className="text-sm uppercase tracking-wider">Rated Quality</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2 backdrop-blur-sm"
          >
            <div className="w-1 h-3 bg-gradient-to-b from-white to-white/60 rounded-full" />
          </motion.div>
          <motion.span
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="text-xs text-white/60 tracking-widest uppercase"
          >
            Scroll
          </motion.span>
        </div>
      </motion.div>

      {/* Floating particles - Render only on client side */}
      {isClient && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-[1px] h-[1px] bg-white/30 rounded-full"
              initial={{
                x: Math.random() * 100 + "vw",
                y: Math.random() * 100 + "vh",
              }}
              animate={{
                y: [null, `-${Math.random() * 100 + 50}px`],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      )}
    </section>
  )
}