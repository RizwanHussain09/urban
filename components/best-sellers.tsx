"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Eye, Star, TrendingUp, ChevronRight } from "lucide-react"

const products = [
  {
    name: "Essential Hoodie",
    price: "PKR 12,500",
    originalPrice: "PKR 14,500",
    image: "/black-oversized-hoodie-product-photo-minimal-white.jpg",
    tag: "Best Seller",
    rating: 4.9,
    reviews: 128,
    colors: ["#000000", "#1a1a1a", "#333333"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    name: "Distressed Denim",
    price: "PKR 14,900",
    image: "/light-blue-distressed-jeans-product-photography-cl.jpg",
    tag: "New",
    rating: 4.7,
    reviews: 89,
    colors: ["#6b8cae", "#4a6fa5", "#2e4a6b"],
    sizes: ["28", "30", "32", "34"],
  },
  {
    name: "Graphic Tee",
    price: "PKR 6,500",
    originalPrice: "PKR 7,500",
    image: "/white-minimalist-graphic-t-shirt-clean-product-sho.jpg",
    tag: "Trending",
    rating: 4.8,
    reviews: 156,
    colors: ["#ffffff", "#f0f0f0", "#e8e8e8"],
    sizes: ["S", "M", "L"],
  },
  {
    name: "Cargo Pants",
    price: "PKR 13,900",
    image: "/beige-cargo-pants-streetwear-clean-product-photogr.jpg",
    tag: "Essential",
    rating: 4.6,
    reviews: 73,
    colors: ["#d4b483", "#c19a6b", "#a67c52"],
    sizes: ["S", "M", "L", "XL"],
  },
]

export function BestSellers() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)

  return (
    <section ref={ref} className="py-24 sm:py-32 bg-gradient-to-b from-muted/30 to-background" id="shop">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with enhanced animation */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
          >
            <TrendingUp className="w-4 h-4" />
            Top Rated Collection
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4 relative"
          >
            Best Sellers
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 h-1 w-24 bg-primary origin-center"
            />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto mt-8"
          >
            Our most coveted pieces that define contemporary streetwear. Each piece is crafted for comfort and style.
          </motion.p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.95 }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
                type: "spring",
                stiffness: 100,
              }}
              whileHover={{ y: -12, transition: { duration: 0.3 } }}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredProduct(index)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-card rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500">
                {/* Tag */}
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className={`absolute top-4 left-4 z-20 px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full shadow-lg
                    ${product.tag === "Best Seller" ? "bg-amber-500 text-amber-950" :
                      product.tag === "New" ? "bg-emerald-500 text-emerald-950" :
                      product.tag === "Trending" ? "bg-rose-500 text-rose-950" :
                      "bg-blue-500 text-blue-950"
                    }`}
                >
                  {product.tag}
                </motion.div>

                {/* Discount Badge */}
                {product.originalPrice && (
                  <div className="absolute top-4 right-4 z-20 bg-red-500 text-white px-2 py-1 text-xs font-bold rounded">
                    SALE
                  </div>
                )}

                {/* Product Image */}
                <div className="relative h-full overflow-hidden">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {/* Quick Actions */}
                    <div className="absolute inset-0 flex items-center justify-center gap-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1.1 }}
                        className="relative"
                      >
                        <Button 
                          size="lg" 
                          className="gap-3 px-6 bg-background text-foreground hover:bg-primary hover:text-background shadow-xl"
                        >
                          <ShoppingBag className="h-4 w-4" />
                          Add to Cart
                        </Button>
                      </motion.div>
                      
                      <motion.div
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1.1 }}
                        transition={{ delay: 0.1 }}
                      >
                        <Button
                          variant="outline"
                          size="lg"
                          className="gap-3 px-6 border-2 bg-transparent backdrop-blur-sm"
                        >
                          <Eye className="h-4 w-4" />
                          Quick View
                        </Button>
                      </motion.div>
                    </div>

                    {/* Color Options */}
                    <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                      {product.colors.map((color, i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded-full border-2 border-white/50 shadow-lg cursor-pointer hover:scale-110 transition-transform"
                          style={{ backgroundColor: color }}
                          title={`Color ${i + 1}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <h3 className="font-bold text-xl group-hover:text-primary transition-colors duration-300">
                    {product.name}
                  </h3>
                  <motion.div
                    animate={{ rotate: hoveredProduct === index ? 360 : 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-6 h-6 opacity-0 group-hover:opacity-100"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </motion.div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"}`}
                      />
                    ))}
                    <span className="text-sm font-medium ml-1">{product.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">({product.reviews})</span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-3">
                  <p className="text-2xl font-bold">{product.price}</p>
                  {product.originalPrice && (
                    <p className="text-lg text-muted-foreground line-through">{product.originalPrice}</p>
                  )}
                </div>

                {/* Sizes */}
                <div className="flex gap-2 mt-2">
                  {product.sizes.map((size) => (
                    <span
                      key={size}
                      className="px-3 py-1 text-sm border rounded-md hover:border-primary hover:bg-primary/10 hover:text-primary cursor-pointer transition-colors"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
     
      </div>
    </section>
  )
}