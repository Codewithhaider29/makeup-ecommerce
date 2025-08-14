"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search } from "lucide-react"

export default function BlogPage() {
  // Mock blog posts
  const featuredPost = {
    id: 1,
    title: "10 Makeup Tips for Summer",
    excerpt: "Stay fresh and radiant with these summer makeup tips that will keep your look flawless even in the heat.",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eu aliquam nisl nisl sit amet nisl.",
    image: "/placeholder.svg?height=400&width=800",
    date: "June 15, 2023",
    author: "Sarah Johnson",
    category: "Makeup Tips",
    readTime: "5 min read",
  }

  const blogPosts = [
    {
      id: 2,
      title: "How to Choose the Right Foundation",
      excerpt:
        "Finding your perfect foundation match is essential for a flawless makeup look. Learn how to choose the right shade and formula for your skin type.",
      image: "/placeholder.svg?height=300&width=500",
      date: "May 22, 2023",
      author: "Emily Davis",
      category: "Product Guides",
      readTime: "7 min read",
    },
    {
      id: 3,
      title: "Skincare Routine for Beginners",
      excerpt:
        "Start your skincare journey with these simple steps that will help you achieve healthy, glowing skin without overwhelming you.",
      image: "/placeholder.svg?height=300&width=500",
      date: "April 10, 2023",
      author: "Jessica Lee",
      category: "Skincare",
      readTime: "6 min read",
    },
    {
      id: 4,
      title: "The Ultimate Guide to Eye Makeup",
      excerpt:
        "Master the art of eye makeup with our comprehensive guide covering everything from eyeshadow application to eyeliner techniques.",
      image: "/placeholder.svg?height=300&width=500",
      date: "March 5, 2023",
      author: "Michelle Wong",
      category: "Makeup Tutorials",
      readTime: "8 min read",
    },
    {
      id: 5,
      title: "Natural Ingredients to Look for in Your Skincare",
      excerpt:
        "Discover the power of natural ingredients and learn which ones to look for in your skincare products for specific skin concerns.",
      image: "/placeholder.svg?height=300&width=500",
      date: "February 18, 2023",
      author: "Olivia Green",
      category: "Skincare",
      readTime: "5 min read",
    },
    {
      id: 6,
      title: "Lip Care 101: Beyond Just Lipstick",
      excerpt:
        "Proper lip care goes beyond applying lipstick. Learn how to keep your lips soft, smooth, and healthy year-round.",
      image: "/placeholder.svg?height=300&width=500",
      date: "January 30, 2023",
      author: "Sarah Johnson",
      category: "Skincare",
      readTime: "4 min read",
    },
  ]

  // Blog categories
  const categories = ["All", "Makeup Tips", "Skincare", "Product Guides", "Makeup Tutorials", "Trends"]

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 3
  const totalPages = Math.ceil(blogPosts.length / postsPerPage)

  // Get current posts based on pagination
  const indexOfLastPost = currentPage * postsPerPage
  const indexOfFirstPost = indexOfLastPost - postsPerPage
  const currentPosts = blogPosts.slice(indexOfFirstPost, indexOfLastPost)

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
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">Beauty Blog</h1>
              <p className="text-muted-foreground">Tips, tutorials, and trends for all things beauty</p>
            </div>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search articles..." className="pl-9" />
            </div>
          </div>

          {/* Categories */}
          <Tabs defaultValue="All" className="mb-8">
            <TabsList className="w-full h-auto flex flex-wrap justify-start">
              {categories.map((category) => (
                <TabsTrigger key={category} value={category} className="h-9 rounded-full">
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {/* Featured Post */}
          <div className="mb-12">
            <Card className="overflow-hidden">
              <div className="md:flex">
                <div className="md:w-2/3 relative">
                  <Image
                    src={featuredPost.image || "/placeholder.svg"}
                    alt={featuredPost.title}
                    width={800}
                    height={400}
                    className="w-full h-64 md:h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full">
                    Featured
                  </div>
                </div>
                <CardContent className="p-6 md:w-1/3 flex flex-col justify-center">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-primary font-medium">{featuredPost.category}</p>
                      <h2 className="text-2xl font-bold mt-1">
                        <Link href={`/blog/${featuredPost.id}`} className="hover:underline">
                          {featuredPost.title}
                        </Link>
                      </h2>
                    </div>
                    <p className="text-muted-foreground">{featuredPost.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        <span>{featuredPost.date}</span>
                        <span className="mx-2">•</span>
                        <span>{featuredPost.readTime}</span>
                      </div>
                      <Button variant="link" className="p-0" asChild>
                        <Link href={`/blog/${featuredPost.id}`}>Read More</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentPosts.map((post) => (
              <Card key={post.id} className="overflow-hidden flex flex-col h-full">
                <div className="relative">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    width={500}
                    height={300}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">
                    {post.category}
                  </div>
                </div>
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="space-y-3 flex-1">
                    <h3 className="text-xl font-semibold">
                      <Link href={`/blog/${post.id}`} className="hover:underline">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-muted-foreground line-clamp-3">{post.excerpt}</p>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t">
                    <div className="text-sm text-muted-foreground">
                      <span>{post.date}</span>
                      <span className="mx-2">•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <Button variant="link" className="p-0" asChild>
                      <Link href={`/blog/${post.id}`}>Read More</Link>
                    </Button>
                  </div>
                </CardContent>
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
              {[1, 2, 3, 4, 5].map((page) => (
                <Button
                  key={page}
                  variant="outline"
                  size="sm"
                  className={`h-8 w-8 font-medium ${currentPage === page ? "bg-primary text-primary-foreground" : ""}`}
                  onClick={() => setCurrentPage(page)}
                  disabled={page > totalPages}
                  aria-current={currentPage === page ? "page" : undefined}
                >
                  {page}
                </Button>
              ))}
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

          {/* Newsletter */}
          <div className="mt-16 p-8 bg-secondary rounded-lg">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl font-bold mb-2">Subscribe to Our Newsletter</h2>
              <p className="text-muted-foreground mb-6">
                Get the latest beauty tips, product recommendations, and exclusive offers delivered to your inbox.
              </p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input type="email" placeholder="Your email address" className="flex-1" />
                <Button type="submit">Subscribe</Button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

