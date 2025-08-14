"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, ShoppingCart, Trash2 } from "lucide-react"

export default function WishlistPage() {
  // Mock wishlist items
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      name: "Radiance Foundation",
      price: 39.99,
      image: "/placeholder.svg?height=200&width=200",
      category: "Face",
      inStock: true,
    },
    {
      id: 3,
      name: "Shimmer Eyeshadow Palette",
      price: 49.99,
      image: "/placeholder.svg?height=200&width=200",
      category: "Eyes",
      inStock: true,
    },
    {
      id: 5,
      name: "Volumizing Mascara",
      price: 22.99,
      image: "/placeholder.svg?height=200&width=200",
      category: "Eyes",
      inStock: false,
    },
    {
      id: 7,
      name: "Nourishing Lip Oil",
      price: 18.99,
      image: "/placeholder.svg?height=200&width=200",
      category: "Lips",
      inStock: true,
    },
  ])

  // Remove item from wishlist
  const removeFromWishlist = (id: number) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== id))
  }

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
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl md:text-3xl font-bold">My Wishlist</h1>
            <p className="text-sm text-muted-foreground">{wishlistItems.length} items</p>
          </div>

          {wishlistItems.length > 0 ? (
            <div className="space-y-6">
              {wishlistItems.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                  <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="sm:w-32 h-32 rounded-md overflow-hidden shrink-0">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          width={200}
                          height={200}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                          <div>
                            <Link href={`/product/${item.id}`} className="hover:underline">
                              <h3 className="font-semibold">{item.name}</h3>
                            </Link>
                            <p className="text-sm text-muted-foreground">{item.category}</p>
                            <p className="font-semibold mt-1">${item.price.toFixed(2)}</p>
                            <p className={`text-sm mt-2 ${item.inStock ? "text-green-600" : "text-red-600"}`}>
                              {item.inStock ? "In Stock" : "Out of Stock"}
                            </p>
                          </div>
                          <div className="flex flex-row sm:flex-col gap-2 mt-4 sm:mt-0">
                            <Button variant="outline" size="sm" className="flex-1" disabled={!item.inStock}>
                              <ShoppingCart className="h-4 w-4 mr-2" />
                              Add to Cart
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="flex-1 text-muted-foreground"
                              onClick={() => removeFromWishlist(item.id)}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Remove
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <div className="flex justify-between items-center mt-8">
                <Button variant="outline" asChild>
                  <Link href="/shop">Continue Shopping</Link>
                </Button>
                <Button variant="destructive" onClick={() => setWishlistItems([])}>
                  Clear Wishlist
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary mb-4">
                <Heart className="h-8 w-8 text-secondary-foreground" />
              </div>
              <h2 className="text-xl font-semibold mb-2">Your wishlist is empty</h2>
              <p className="text-muted-foreground mb-6">
                Items added to your wishlist will be saved here for easy access.
              </p>
              <Button asChild>
                <Link href="/shop">Start Shopping</Link>
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

