"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const lookbookImages = [
  {
    src: "/model-wearing-black-hoodie-and-jeans-urban-environ.jpg",
    title: "Urban Edge",
    category: "Streetwear"
  },
  {
    src: "/streetwear-fashion-model-in-cargo-pants-city-backd.jpg",
    title: "City Vibe",
    category: "Casual"
  },
  {
    src: "/urban-fashion-layered-outfit-beige-tones.jpg",
    title: "Desert Palette",
    category: "Layered"
  },
  {
    src: "/minimal-streetwear-outfit-white-tee-black-jeans.jpg",
    title: "Minimalist",
    category: "Essentials"
  },
]

export function Lookbook() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const handlePrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(prev => prev === 0 ? lookbookImages.length - 1 : prev! - 1)
    }
  }

  const handleNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(prev => prev === lookbookImages.length - 1 ? 0 : prev! + 1)
    }
  }

  return (
    <>
      <section ref={ref} className="py-24 sm:py-32 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 rounded-full bg-foreground/5 text-sm font-medium mb-6"
            >
              2024 Collection
            </motion.span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
              Lifestyle
              <motion.span 
                initial={{ width: 0 }}
                animate={isInView ? { width: "100%" } : { width: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="block h-1 w-full bg-foreground/20 mt-2 mx-auto max-w-48"
              />
            </h2>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Experience the URBAN aesthetic in motion through our curated lifestyle collection
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {lookbookImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.95 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative aspect-[3/4] overflow-hidden cursor-pointer rounded-lg"
                onClick={() => setSelectedImage(index)}
              >
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={`Lookbook ${index + 1}`}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Info overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <div className="bg-background/90 backdrop-blur-sm p-4 rounded-lg">
                    <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      {image.category}
                    </span>
                    <h3 className="text-xl font-bold mt-1">{image.title}</h3>
                  </div>
                </div>
                
                {/* Hover effect border */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-foreground/20 transition-all duration-500 rounded-lg" />
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.8 }}
            className="text-center mt-16"
          >
            <p className="text-muted-foreground mb-6">Discover the full collection</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-foreground text-background font-medium rounded-full hover:bg-foreground/90 transition-colors"
            >
              View Lookbook
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="absolute top-6 right-6 z-10 p-2 rounded-full bg-foreground/10 hover:bg-foreground/20 transition-colors"
            onClick={(e) => {
              e.stopPropagation()
              setSelectedImage(null)
            }}
          >
            <X className="w-6 h-6" />
          </motion.button>

          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="absolute left-4 lg:left-6 p-3 rounded-full bg-foreground/10 hover:bg-foreground/20 transition-colors"
            onClick={(e) => {
              e.stopPropagation()
              handlePrevious()
            }}
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="absolute right-4 lg:right-6 p-3 rounded-full bg-foreground/10 hover:bg-foreground/20 transition-colors"
            onClick={(e) => {
              e.stopPropagation()
              handleNext()
            }}
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", damping: 25 }}
            className="relative max-w-4xl max-h-[80vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lookbookImages[selectedImage].src}
              alt={lookbookImages[selectedImage].title}
              className="w-full h-full object-contain rounded-lg shadow-2xl"
            />
            
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-6">
              <div className="text-center">
                <span className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
                  {lookbookImages[selectedImage].category}
                </span>
                <h3 className="text-2xl font-bold mt-2">{lookbookImages[selectedImage].title}</h3>
              </div>
            </div>
          </motion.div>
          
          {/* Counter */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-sm font-medium px-4 py-2 rounded-full bg-foreground/10">
            {selectedImage + 1} / {lookbookImages.length}
          </div>
        </motion.div>
      )}
    </>
  )
}