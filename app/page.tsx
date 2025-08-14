import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingCart, Star } from "lucide-react"

export default function Home() {
  // Featured products data
  const featuredProducts = [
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

  // Categories data
  const categories = [
    { name: "Face", image: "/placeholder.svg?height=200&width=200", href: "/shop?category=face" },
    { name: "Eyes", image: "/placeholder.svg?height=200&width=200", href: "/shop?category=eyes" },
    { name: "Lips", image: "/placeholder.svg?height=200&width=200", href: "/shop?category=lips" },
    { name: "Skincare", image: "/placeholder.svg?height=200&width=200", href: "/shop?category=skincare" },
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
        {/* Hero Banner */}
        <section className="relative h-[500px] bg-secondary">
          <div className="container h-full flex flex-col justify-center items-start gap-6 px-4 md:px-6">
            <Badge className="bg-primary text-primary-foreground">New Collection</Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-secondary-foreground max-w-2xl">
              Discover Your Perfect Beauty Routine
            </h1>
            <p className="text-lg text-secondary-foreground/80 max-w-xl">
              Explore our curated collection of premium makeup and skincare products designed to enhance your natural
              beauty.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Button size="lg" asChild>
                <Link href="/shop">Shop Now</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-12 px-4 md:px-6">
          <div className="container">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">Shop by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {categories.map((category) => (
                <Link key={category.name} href={category.href} className="group relative overflow-hidden rounded-lg">
                  <div className="aspect-square bg-secondary rounded-lg overflow-hidden">
                    <Image
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      width={200}
                      height={200}
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <h3 className="text-white text-xl font-semibold">{category.name}</h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-12 px-4 md:px-6 bg-secondary/30">
          <div className="container">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">Featured Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden group">
                  <div className="relative">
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
                  </div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-sm text-muted-foreground">{product.category}</p>
                        <h3 className="font-semibold">{product.name}</h3>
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
            <div className="flex justify-center mt-8">
              <Button variant="outline" asChild>
                <Link href="/shop">View All Products</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-16 px-4 md:px-6 bg-primary text-primary-foreground">
          <div className="container max-w-4xl text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Join Our Beauty Community</h2>
            <p className="mb-8">
              Subscribe to our newsletter for exclusive offers, beauty tips, and new product alerts.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <Button type="submit" className="shrink-0">
                Subscribe
              </Button>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border py-8 px-4 md:px-6">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="font-semibold mb-4">Glow Beauty</h3>
                <p className="text-sm text-muted-foreground">
                  Your one-stop shop for all beauty products. Discover the best in makeup, skincare, and more.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Shop</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/shop?category=face" className="text-muted-foreground hover:text-foreground">
                      Face
                    </Link>
                  </li>
                  <li>
                    <Link href="/shop?category=eyes" className="text-muted-foreground hover:text-foreground">
                      Eyes
                    </Link>
                  </li>
                  <li>
                    <Link href="/shop?category=lips" className="text-muted-foreground hover:text-foreground">
                      Lips
                    </Link>
                  </li>
                  <li>
                    <Link href="/shop?category=skincare" className="text-muted-foreground hover:text-foreground">
                      Skincare
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Account</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/account" className="text-muted-foreground hover:text-foreground">
                      My Account
                    </Link>
                  </li>
                  <li>
                    <Link href="/orders" className="text-muted-foreground hover:text-foreground">
                      Orders
                    </Link>
                  </li>
                  <li>
                    <Link href="/wishlist" className="text-muted-foreground hover:text-foreground">
                      Wishlist
                    </Link>
                  </li>
                  <li>
                    <Link href="/cart" className="text-muted-foreground hover:text-foreground">
                      Cart
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Information</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/about" className="text-muted-foreground hover:text-foreground">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="text-muted-foreground hover:text-foreground">
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/faq" className="text-muted-foreground hover:text-foreground">
                      FAQ
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms" className="text-muted-foreground hover:text-foreground">
                      Terms & Conditions
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
              <p>&copy; {new Date().getFullYear()} Glow Beauty. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

