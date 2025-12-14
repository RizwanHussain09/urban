"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { CheckCircle, Target, Heart, Zap, Award, Package, Users } from "lucide-react"

export function BrandStory() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const values = [
    {
      icon: Package,
      title: "Premium Quality",
      description: "Exceptional materials & craftsmanship"
    },
    {
      icon: Users,
      title: "Community First",
      description: "Designed for real urban lifestyles"
    },
    {
      icon: Award,
      title: "Signature Style",
      description: "Timeless designs with modern edge"
    }
  ]

  return (
    <section ref={ref} className="py-24 sm:py-32 relative overflow-hidden bg-gradient-to-b from-background to-secondary/5" id="about">
      {/* Background textile pattern */}
      <div className="absolute inset-0 z-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* Gradient orbs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-tl from-primary/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.8 }}
            className="lg:pr-8"
          >
            <div className="mb-6">
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.5 }}
                className="inline-block text-sm uppercase tracking-[0.3em] text-primary font-semibold bg-primary/10 px-4 py-2 rounded-full border border-primary/20"
              >
                Our Craft
              </motion.span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-8 text-balance">
              Where Fabric
              <br />
              <span className="relative inline-block">
                <span className="text-primary relative z-10">Meets Soul</span>
                <motion.span 
                  initial={{ width: 0 }}
                  animate={isInView ? { width: "100%" } : { width: 0 }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="absolute bottom-2 left-0 h-3 bg-primary/20 -z-0"
                />
              </span>
            </h2>

            <div className="space-y-6 mb-8">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Every URBAN piece begins with a vision—to create clothing that doesn't just cover you, but connects with 
                you. We source premium fabrics that feel as good as they look, ensuring each garment moves with you 
                through the rhythm of city life.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Our designs are more than streetwear; they're wearable stories. From the precision of our stitching to 
                the intentionality of every detail, we craft pieces that become extensions of personal identity in the 
                urban landscape.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="bg-white p-5 rounded-xl shadow-sm border hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="bg-primary/10 p-3 rounded-full mb-4">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h4 className="font-semibold mb-2">{value.title}</h4>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex items-center gap-4 pt-6 border-t"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center text-white font-bold text-lg">
                U
              </div>
              <div>
                <div className="font-semibold">Alex Morgan</div>
                <div className="text-sm text-muted-foreground">Creative Director & Founder</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main clothing image */}
            <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
              <img 
                src="https://daastaan.com.pk/cdn/shop/files/IMG_42593.jpg?v=1728112935"
                alt="Premium clothing collection in urban setting" 
                className="w-full aspect-[4/5] object-cover transition-all duration-700 group-hover:scale-105"
              />
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
              
              {/* Fabric texture overlay */}
              <div className="absolute inset-0 mix-blend-overlay opacity-10" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
                backgroundSize: '300px 300px'
              }} />
            </div>

            {/* Fabric swatches */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-800 to-gray-600 border-2 border-white" />
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary/70 border-2 border-white" />
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-800 to-green-600 border-2 border-white" />
                </div>
                <div>
                  <div className="text-sm font-semibold">Premium Fabrics</div>
                  <div className="text-xs text-muted-foreground">Organic cotton, recycled polyester</div>
                </div>
              </div>
            </motion.div>

            {/* Quality badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="absolute -top-4 -right-4 bg-gradient-to-br from-primary to-primary/80 text-white p-3 rounded-xl shadow-lg"
            >
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                <span className="text-sm font-semibold">Quality Guaranteed</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Craftsmanship statement */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-20 pt-12 border-t text-center max-w-3xl mx-auto"
        >
          <div className="text-3xl font-light text-foreground mb-4">
            "In a world of fast fashion, we choose slow craft."
          </div>
          <div className="text-muted-foreground">
            Each piece takes an average of 48 hours from fabric to finish
          </div>
        </motion.div>
      </div>
    </section>
  )
}