"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, ShoppingCart, Star, SlidersHorizontal } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function ShopPage() {
  // Products data
  const products = [
    {
      id: 1,
      name: "Radiance Foundation",
      price: 39.99,
      rating: 4.5,
      image: "/placeholder.svg?height=300&width=300",
      category: "Face",
      isNew: true,
    },
    {
      id: 2,
      name: "Velvet Matte Lipstick",
      price: 24.99,
      rating: 4.8,
      image: "/placeholder.svg?height=300&width=300",
      category: "Lips",
      isNew: false,
    },
    {
      id: 3,
      name: "Shimmer Eyeshadow Palette",
      price: 49.99,
      rating: 4.7,
      image: "/placeholder.svg?height=300&width=300",
      category: "Eyes",
      isNew: true,
    },
    {
      id: 4,
      name: "Hydrating Facial Mist",
      price: 19.99,
      rating: 4.6,
      image: "/placeholder.svg?height=300&width=300",
      category: "Skincare",
      isNew: false,
    },
    {
      id: 5,
      name: "Volumizing Mascara",
      price: 22.99,
      rating: 4.4,
      image: "/placeholder.svg?height=300&width=300",
      category: "Eyes",
      isNew: false,
    },
    {
      id: 6,
      name: "Dewy Highlighter",
      price: 29.99,
      rating: 4.9,
      image: "/placeholder.svg?height=300&width=300",
      category: "Face",
      isNew: true,
    },
    {
      id: 7,
      name: "Nourishing Lip Oil",
      price: 18.99,
      rating: 4.3,
      image: "/placeholder.svg?height=300&width=300",
      category: "Lips",
      isNew: false,
    },
    {
      id: 8,
      name: "Vitamin C Serum",
      price: 54.99,
      rating: 4.8,
      image: "/placeholder.svg?height=300&width=300",
      category: "Skincare",
      isNew: true,
    },
    {
      id: 9,
      name: "Matte Liquid Eyeliner",
      price: 17.99,
      rating: 4.6,
      image: "/placeholder.svg?height=300&width=300",
      category: "Eyes",
      isNew: false,
    },
    {
      id: 10,
      name: "Hydrating Lip Balm",
      price: 12.99,
      rating: 4.7,
      image: "/placeholder.svg?height=300&width=300",
      category: "Lips",
      isNew: true,
    },
    {
      id: 11,
      name: "Brightening Eye Cream",
      price: 34.99,
      rating: 4.5,
      image: "/placeholder.svg?height=300&width=300",
      category: "Skincare",
      isNew: false,
    },
    {
      id: 12,
      name: "Creamy Blush Stick",
      price: 21.99,
      rating: 4.4,
      image: "/placeholder.svg?height=300&width=300",
      category: "Face",
      isNew: true,
    },
    {
      id: 13,
      name: "Waterproof Brow Pencil",
      price: 16.99,
      rating: 4.3,
      image: "/placeholder.svg?height=300&width=300",
      category: "Eyes",
      isNew: false,
    },
    {
      id: 14,
      name: "Hyaluronic Acid Moisturizer",
      price: 42.99,
      rating: 4.9,
      image: "/placeholder.svg?height=300&width=300",
      category: "Skincare",
      isNew: true,
    },
    {
      id: 15,
      name: "Matte Bronzer Powder",
      price: 28.99,
      rating: 4.6,
      image: "/placeholder.svg?height=300&width=300",
      category: "Face",
      isNew: false,
    },
    {
      id: 16,
      name: "Tinted Lip Gloss",
      price: 15.99,
      rating: 4.2,
      image: "/placeholder.svg?height=300&width=300",
      category: "Lips",
      isNew: true,
    },
    {
      id: 17,
      name: "Exfoliating Face Scrub",
      price: 23.99,
      rating: 4.7,
      image: "/placeholder.svg?height=300&width=300",
      category: "Skincare",
      isNew: false,
    },
    {
      id: 18,
      name: "Setting Powder",
      price: 32.99,
      rating: 4.8,
      image: "/placeholder.svg?height=300&width=300",
      category: "Face",
      isNew: true,
    },
    {
      id: 19,
      name: "Eyebrow Gel",
      price: 18.99,
      rating: 4.5,
      image: "/placeholder.svg?height=300&width=300",
      category: "Eyes",
      isNew: false,
    },
    {
      id: 20,
      name: "Overnight Sleeping Mask",
      price: 27.99,
      rating: 4.9,
      image: "/placeholder.svg?height=300&width=300",
      category: "Skincare",
      isNew: true,
    },
    {
      id: 21,
      name: "Cream Contour Palette",
      price: 36.99,
      rating: 4.4,
      image: "/placeholder.svg?height=300&width=300",
      category: "Face",
      isNew: false,
    },
    {
      id: 22,
      name: "Metallic Liquid Lipstick",
      price: 22.99,
      rating: 4.3,
      image: "/placeholder.svg?height=300&width=300",
      category: "Lips",
      isNew: true,
    },
    {
      id: 23,
      name: "Colorful Eyeliner Set",
      price: 29.99,
      rating: 4.6,
      image: "/placeholder.svg?height=300&width=300",
      category: "Eyes",
      isNew: false,
    },
    {
      id: 24,
      name: "Retinol Night Cream",
      price: 48.99,
      rating: 4.8,
      image: "/placeholder.svg?height=300&width=300",
      category: "Skincare",
      isNew: true,
    },
    {
      id: 25,
      name: "Illuminating Primer",
      price: 31.99,
      rating: 4.7,
      image: "/placeholder.svg?height=300&width=300",
      category: "Face",
      isNew: false,
    },
    {
      id: 26,
      name: "Lip Liner Set",
      price: 19.99,
      rating: 4.5,
      image: "/placeholder.svg?height=300&width=300",
      category: "Lips",
      isNew: true,
    },
    {
      id: 27,
      name: "Glitter Eyeshadow Topper",
      price: 17.99,
      rating: 4.4,
      image: "/placeholder.svg?height=300&width=300",
      category: "Eyes",
      isNew: false,
    },
    {
      id: 28,
      name: "Clay Face Mask",
      price: 25.99,
      rating: 4.6,
      image: "/placeholder.svg?height=300&width=300",
      category: "Skincare",
      isNew: true,
    },
    {
      id: 29,
      name: "Makeup Setting Spray",
      price: 26.99,
      rating: 4.8,
      image: "/placeholder.svg?height=300&width=300",
      category: "Face",
      isNew: false,
    },
    {
      id: 30,
      name: "Lip Scrub",
      price: 14.99,
      rating: 4.3,
      image: "/placeholder.svg?height=300&width=300",
      category: "Lips",
      isNew: true,
    },
  ]

  // Pagination logic
  const [currentPage, setCurrentPage] = useState(1)
  const productsPerPage = 6
  const totalPages = Math.ceil(products.length / productsPerPage)

  // Get current products based on pagination
  const indexOfLastProduct = currentPage * productsPerPage
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct)

  // Filter categories
  const categories = ["Face", "Eyes", "Lips", "Skincare"]
  const brands = ["Glow Beauty", "Luxe Cosmetics", "Natural Essence", "Pure Radiance"]
  const skinTypes = ["All Skin Types", "Dry", "Oily", "Combination", "Sensitive"]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-center h-14 border-b border-border sticky top-0 bg-background z-10 px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
          <span className="text-primary">Glow Beauty</span>
        </Link>
      </header>

      <main className="flex-1 md:ml-[var(--sidebar-width)]">
        {/* Shop Header */}
        <div className="border-b border-border">
          <div className="container py-6 px-4 md:px-6">
            <h1 className="text-2xl md:text-3xl font-bold">Shop All Products</h1>
            <p className="text-muted-foreground mt-1">Discover our collection of premium beauty products</p>
          </div>
        </div>

        <div className="container px-4 md:px-6 py-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Mobile Filter Button */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="md:hidden flex items-center gap-2 mb-4">
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <div className="py-4">
                  <h2 className="font-semibold mb-6">Filters</h2>
                  {/* Mobile Filters - same as desktop filters */}
                  <div className="space-y-6">
                    {/* Category Filter */}
                    <div>
                      <h3 className="font-medium mb-4">Category</h3>
                      <div className="space-y-3">
                        {categories.map((category) => (
                          <div key={category} className="flex items-center space-x-2">
                            <Checkbox id={`category-${category}-mobile`} />
                            <label
                              htmlFor={`category-${category}-mobile`}
                              className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              {category}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Brand Filter */}
                    <div>
                      <h3 className="font-medium mb-4">Brand</h3>
                      <div className="space-y-3">
                        {brands.map((brand) => (
                          <div key={brand} className="flex items-center space-x-2">
                            <Checkbox id={`brand-${brand}-mobile`} />
                            <label
                              htmlFor={`brand-${brand}-mobile`}
                              className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              {brand}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Price Range Filter */}
                    <div>
                      <h3 className="font-medium mb-4">Price Range</h3>
                      <Slider defaultValue={[0, 100]} max={100} step={1} className="mb-6" />
                      <div className="flex items-center justify-between">
                        <span className="text-sm">$0</span>
                        <span className="text-sm">$100+</span>
                      </div>
                    </div>

                    {/* Skin Type Filter */}
                    <div>
                      <h3 className="font-medium mb-4">Skin Type</h3>
                      <div className="space-y-3">
                        {skinTypes.map((type) => (
                          <div key={type} className="flex items-center space-x-2">
                            <Checkbox id={`skin-${type}-mobile`} />
                            <label
                              htmlFor={`skin-${type}-mobile`}
                              className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              {type}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            {/* Desktop Filters */}
            <div className="hidden md:block w-64 shrink-0 space-y-6">
              <h2 className="font-semibold">Filters</h2>

              {/* Category Filter */}
              <div>
                <h3 className="font-medium mb-4">Category</h3>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <div key={category} className="flex items-center space-x-2">
                      <Checkbox id={`category-${category}`} />
                      <label
                        htmlFor={`category-${category}`}
                        className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        {category}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Brand Filter */}
              <div>
                <h3 className="font-medium mb-4">Brand</h3>
                <div className="space-y-3">
                  {brands.map((brand) => (
                    <div key={brand} className="flex items-center space-x-2">
                      <Checkbox id={`brand-${brand}`} />
                      <label
                        htmlFor={`brand-${brand}`}
                        className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        {brand}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div>
                <h3 className="font-medium mb-4">Price Range</h3>
                <Slider defaultValue={[0, 100]} max={100} step={1} className="mb-6" />
                <div className="flex items-center justify-between">
                  <span className="text-sm">$0</span>
                  <span className="text-sm">$100+</span>
                </div>
              </div>

              {/* Skin Type Filter */}
              <div>
                <h3 className="font-medium mb-4">Skin Type</h3>
                <div className="space-y-3">
                  {skinTypes.map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox id={`skin-${type}`} />
                      <label
                        htmlFor={`skin-${type}`}
                        className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        {type}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Sort and Results Count */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <p className="text-sm text-muted-foreground">
                  Showing {indexOfFirstProduct + 1}-{Math.min(indexOfLastProduct, products.length)} of {products.length}{" "}
                  products
                </p>
                <Select defaultValue="featured">
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Top Rated</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Products */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentProducts.map((product) => (
                  <Card key={product.id} className="overflow-hidden group">
                    <Link href={`/product/${product.id}`} className="relative block">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        width={300}
                        height={300}
                        className="w-full aspect-square object-cover transition-transform group-hover:scale-105"
                      />
                      <Button
                        size="icon"
                        variant="ghost"
                        className="absolute top-2 right-2 rounded-full bg-white/80 hover:bg-white"
                      >
                        <Heart className="h-5 w-5 text-primary" />
                        <span className="sr-only">Add to wishlist</span>
                      </Button>
                      {product.isNew && (
                        <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">New</Badge>
                      )}
                    </Link>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-sm text-muted-foreground">{product.category}</p>
                          <h3 className="font-semibold">
                            <Link href={`/product/${product.id}`} className="hover:underline">
                              {product.name}
                            </Link>
                          </h3>
                        </div>
                        <p className="font-semibold">${product.price}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array(5)
                          .fill(0)
                          .map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-primary text-primary" : "fill-muted text-muted-foreground"}`}
                            />
                          ))}
                        <span className="text-xs text-muted-foreground ml-1">{product.rating}</span>
                      </div>
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <Button className="w-full gap-2">
                        <ShoppingCart className="h-4 w-4" />
                        Add to Cart
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex justify-center mt-12">
                <nav className="flex items-center gap-1">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                  >
                    <span className="sr-only">Previous page</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </Button>
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    // For many pages, show a window of pages around the current page
                    let pageNum = i + 1
                    if (totalPages > 5) {
                      if (currentPage > 3) {
                        pageNum = currentPage - 3 + i
                      }
                      if (currentPage > totalPages - 2) {
                        pageNum = totalPages - 4 + i
                      }
                    }
                    return (
                      <Button
                        key={pageNum}
                        variant="outline"
                        size="sm"
                        className={`h-8 w-8 font-medium ${currentPage === pageNum ? "bg-primary text-primary-foreground" : ""}`}
                        onClick={() => setCurrentPage(pageNum)}
                        aria-current={currentPage === pageNum ? "page" : undefined}
                      >
                        {pageNum}
                      </Button>
                    )
                  })}
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                  >
                    <span className="sr-only">Next page</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </Button>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

