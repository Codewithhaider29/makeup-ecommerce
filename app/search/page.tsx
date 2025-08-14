"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, SearchIcon, ShoppingCart, Star } from "lucide-react"

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("all")

  // Mock search results
  const allResults = [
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
  ]

  // Filter results based on search query and active tab
  const filteredResults = allResults.filter((item) => {
    const matchesSearch =
      searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = activeTab === "all" || item.category.toLowerCase() === activeTab.toLowerCase()

    return matchesSearch && matchesCategory
  })

  // Pagination logic
  const [currentPage, setCurrentPage] = useState(1)
  const resultsPerPage = 6
  const totalPages = Math.ceil(filteredResults.length / resultsPerPage)

  // Get current results based on pagination
  const indexOfLastResult = currentPage * resultsPerPage
  const indexOfFirstResult = indexOfLastResult - resultsPerPage
  const currentResults = filteredResults.slice(indexOfFirstResult, indexOfLastResult)

  // Blog posts for search results
  const blogResults = [
    {
      id: 1,
      title: "10 Makeup Tips for Summer",
      excerpt: "Stay fresh and radiant with these summer makeup tips...",
      image: "/placeholder.svg?height=200&width=300",
      date: "June 15, 2023",
    },
    {
      id: 2,
      title: "How to Choose the Right Foundation",
      excerpt: "Finding your perfect foundation match is essential...",
      image: "/placeholder.svg?height=200&width=300",
      date: "May 22, 2023",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-center h-14 border-b border-border sticky top-0 bg-background z-10 px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
          <span className="text-primary">Glow Beauty</span>
        </Link>
      </header>

      <main className="flex-1 md:ml-[var(--sidebar-width)]">
        <div className="container px-4 md:px-6 py-6 md:py-10">
          <h1 className="text-2xl md:text-3xl font-bold mb-6">Search</h1>

          {/* Search Input */}
          <div className="relative max-w-2xl mx-auto mb-8">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for products, brands, or categories..."
              className="pl-10 h-12"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Search Results */}
          <div className="max-w-5xl mx-auto">
            <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="face">Face</TabsTrigger>
                <TabsTrigger value="eyes">Eyes</TabsTrigger>
                <TabsTrigger value="lips">Lips</TabsTrigger>
                <TabsTrigger value="skincare">Skincare</TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className="mt-6">
                {searchQuery && (
                  <p className="text-sm text-muted-foreground mb-6">
                    {filteredResults.length} results for "{searchQuery}"
                  </p>
                )}

                {filteredResults.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {currentResults.map((product) => (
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
                ) : (
                  <div className="text-center py-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary mb-4">
                      <SearchIcon className="h-8 w-8 text-secondary-foreground" />
                    </div>
                    <h2 className="text-xl font-semibold mb-2">No results found</h2>
                    <p className="text-muted-foreground mb-6">We couldn't find any products matching your search.</p>
                    <Button
                      onClick={() => {
                        setSearchQuery("")
                        setActiveTab("all")
                      }}
                    >
                      Clear Search
                    </Button>
                  </div>
                )}

                {/* Blog Results */}
                {activeTab === "all" && searchQuery && blogResults.length > 0 && (
                  <div className="mt-12">
                    <h2 className="text-xl font-semibold mb-6">Related Articles</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {blogResults.map((post) => (
                        <Card key={post.id} className="overflow-hidden">
                          <div className="flex flex-col sm:flex-row">
                            <div className="sm:w-1/3">
                              <Image
                                src={post.image || "/placeholder.svg"}
                                alt={post.title}
                                width={300}
                                height={200}
                                className="w-full h-full object-cover aspect-video sm:aspect-square"
                              />
                            </div>
                            <CardContent className="p-4 sm:w-2/3">
                              <p className="text-sm text-muted-foreground">{post.date}</p>
                              <h3 className="font-semibold mt-1">
                                <Link href={`/blog/${post.id}`} className="hover:underline">
                                  {post.title}
                                </Link>
                              </h3>
                              <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{post.excerpt}</p>
                              <Button variant="link" className="px-0 mt-2" asChild>
                                <Link href={`/blog/${post.id}`}>Read More</Link>
                              </Button>
                            </CardContent>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
        {/* Pagination */}
        <div className="flex justify-center mt-12">
          <nav className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1 || filteredResults.length === 0}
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
            {[1, 2, 3, 4, 5].map((page) => (
              <Button
                key={page}
                variant="outline"
                size="sm"
                className={`h-8 w-8 font-medium ${currentPage === page ? "bg-primary text-primary-foreground" : ""}`}
                onClick={() => setCurrentPage(page)}
                disabled={page > Math.ceil(filteredResults.length / resultsPerPage)}
                aria-current={currentPage === page ? "page" : undefined}
              >
                {page}
              </Button>
            ))}
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages || filteredResults.length === 0}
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
      </main>
    </div>
  )
}

