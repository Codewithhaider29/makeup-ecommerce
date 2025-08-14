import { CardContent } from "@/components/ui/card"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, Minus, Plus, Share2, ShoppingCart, Star, Truck } from "lucide-react"

export default function ProductPage({ params }: { params: { id: string } }) {
  // Mock product data
  const product = {
    id: params.id,
    name: "Radiance Foundation",
    price: 39.99,
    rating: 4.5,
    reviewCount: 127,
    description:
      "A lightweight, buildable foundation that provides medium to full coverage with a natural, radiant finish. Formulated with skin-loving ingredients to hydrate and nourish while you wear it.",
    features: [
      "Medium to full coverage",
      "Natural, radiant finish",
      "Hydrating formula",
      "Long-wearing (up to 12 hours)",
      "Non-comedogenic",
      "Suitable for all skin types",
    ],
    shades: ["Fair", "Light", "Medium", "Tan", "Deep"],
    images: [
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
      "/placeholder.svg?height=600&width=600",
    ],
    category: "Face",
    isNew: true,
    inStock: true,
    ingredients:
      "Aqua/Water/Eau, Cyclopentasiloxane, Dimethicone, Glycerin, PEG-10 Dimethicone, Butylene Glycol, Phenyl Trimethicone, Polymethylsilsesquioxane, Disteardimonium Hectorite, Magnesium Sulfate, Polyglyceryl-4 Isostearate, Cetyl PEG/PPG-10/1 Dimethicone, Hexyl Laurate, Tocopherol, Sodium Hyaluronate, Niacinamide, Panthenol, Allantoin, Caprylyl Glycol, Hexylene Glycol, Phenoxyethanol, Disodium EDTA, Potassium Sorbate, Sodium Dehydroacetate, [+/- May Contain/Peut Contenir: CI 77891 (Titanium Dioxide), CI 77492, CI 77491, CI 77499 (Iron Oxides)]",
    howToUse:
      "Apply to clean, moisturized skin using a foundation brush, beauty sponge, or fingertips. Start at the center of the face and blend outward. Build coverage as desired.",
    relatedProducts: [
      {
        id: 2,
        name: "Velvet Matte Lipstick",
        price: 24.99,
        image: "/placeholder.svg?height=300&width=300",
        category: "Lips",
      },
      {
        id: 3,
        name: "Shimmer Eyeshadow Palette",
        price: 49.99,
        image: "/placeholder.svg?height=300&width=300",
        category: "Eyes",
      },
      {
        id: 4,
        name: "Hydrating Facial Mist",
        price: 19.99,
        image: "/placeholder.svg?height=300&width=300",
        category: "Skincare",
      },
    ],
  }

  // Reviews data
  const reviews = [
    {
      id: 1,
      author: "Sarah J.",
      rating: 5,
      date: "2 months ago",
      title: "Best foundation I've ever used!",
      content:
        "This foundation is amazing! It gives such a natural finish while still providing good coverage. It doesn't feel heavy on my skin and lasts all day. Definitely worth the price!",
    },
    {
      id: 2,
      author: "Michelle T.",
      rating: 4,
      date: "3 weeks ago",
      title: "Great for everyday wear",
      content:
        "I love how this foundation looks on my skin. It's buildable and doesn't cake up. The only reason I'm giving 4 stars instead of 5 is because I wish it had slightly better oil control for my combination skin.",
    },
    {
      id: 3,
      author: "Emma L.",
      rating: 5,
      date: "1 month ago",
      title: "Perfect shade match!",
      content:
        "Finally found a foundation that matches my skin tone perfectly! The formula is beautiful - dewy but not greasy, and it doesn't settle into fine lines. Will definitely repurchase.",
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
          {/* Breadcrumbs */}
          <nav className="flex items-center text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/shop" className="hover:text-foreground">
              Shop
            </Link>
            <span className="mx-2">/</span>
            <Link href={`/shop?category=${product.category.toLowerCase()}`} className="hover:text-foreground">
              {product.category}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>

          {/* Product Details */}
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="relative aspect-square overflow-hidden rounded-lg border border-border">
                <Image src={product.images[0] || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
                {product.isNew && (
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">New</Badge>
                )}
              </div>
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <div key={index} className="relative aspect-square overflow-hidden rounded-md border border-border">
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${product.name} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div className="mb-6">
                <h1 className="text-2xl md:text-3xl font-bold">{product.name}</h1>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center">
                    {Array(5)
                      .fill(0)
                      .map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-primary text-primary" : "fill-muted text-muted-foreground"}`}
                        />
                      ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>
                <p className="text-2xl font-semibold mt-4">${product.price}</p>
              </div>

              <div className="space-y-6">
                <p className="text-muted-foreground">{product.description}</p>

                {/* Shade Selection */}
                <div>
                  <label htmlFor="shade-select" className="block text-sm font-medium mb-2">
                    Shade
                  </label>
                  <Select defaultValue={product.shades[2]}>
                    <SelectTrigger id="shade-select" className="w-full">
                      <SelectValue placeholder="Select shade" />
                    </SelectTrigger>
                    <SelectContent>
                      {product.shades.map((shade) => (
                        <SelectItem key={shade} value={shade}>
                          {shade}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-sm font-medium mb-2">Quantity</label>
                  <div className="flex items-center">
                    <Button variant="outline" size="icon" className="rounded-r-none">
                      <Minus className="h-4 w-4" />
                      <span className="sr-only">Decrease quantity</span>
                    </Button>
                    <div className="h-10 w-12 flex items-center justify-center border-y border-input">1</div>
                    <Button variant="outline" size="icon" className="rounded-l-none">
                      <Plus className="h-4 w-4" />
                      <span className="sr-only">Increase quantity</span>
                    </Button>
                  </div>
                </div>

                {/* Add to Cart & Wishlist */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="flex-1 gap-2">
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <Heart className="h-4 w-4" />
                    Add to Wishlist
                  </Button>
                </div>

                {/* Shipping Info */}
                <div className="flex items-start gap-2 text-sm text-muted-foreground border-t border-border pt-6">
                  <Truck className="h-5 w-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Free shipping</p>
                    <p>Free standard shipping on orders over $35</p>
                    <p>Estimated delivery: 3-5 business days</p>
                  </div>
                </div>

                {/* Share */}
                <div className="flex items-center gap-2 pt-2">
                  <span className="text-sm font-medium">Share:</span>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Share2 className="h-4 w-4" />
                    <span className="sr-only">Share product</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Product Tabs */}
          <div className="mt-12">
            <Tabs defaultValue="details">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
                <TabsTrigger value="how-to-use">How to Use</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>
              <TabsContent value="details" className="py-4">
                <h3 className="font-semibold text-lg mb-4">Product Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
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
                        className="h-5 w-5 text-primary"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </TabsContent>
              <TabsContent value="ingredients" className="py-4">
                <h3 className="font-semibold text-lg mb-4">Ingredients</h3>
                <p className="text-muted-foreground leading-relaxed">{product.ingredients}</p>
              </TabsContent>
              <TabsContent value="how-to-use" className="py-4">
                <h3 className="font-semibold text-lg mb-4">How to Use</h3>
                <p className="text-muted-foreground leading-relaxed">{product.howToUse}</p>
              </TabsContent>
              <TabsContent value="reviews" className="py-4">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-lg">Customer Reviews</h3>
                  <Button>Write a Review</Button>
                </div>
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-border pb-6">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-medium">{review.title}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex">
                              {Array(5)
                                .fill(0)
                                .map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${i < review.rating ? "fill-primary text-primary" : "fill-muted text-muted-foreground"}`}
                                  />
                                ))}
                            </div>
                            <span className="text-sm text-muted-foreground">
                              {review.author} • {review.date}
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className="text-muted-foreground mt-2">{review.content}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <Button variant="outline" className="w-full">
                    Load More Reviews
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Related Products */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {product.relatedProducts.map((relatedProduct) => (
                <Card key={relatedProduct.id} className="overflow-hidden group">
                  <Link href={`/product/${relatedProduct.id}`} className="relative block">
                    <Image
                      src={relatedProduct.image || "/placeholder.svg"}
                      alt={relatedProduct.name}
                      width={300}
                      height={300}
                      className="w-full aspect-square object-cover transition-transform group-hover:scale-105"
                    />
                  </Link>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm text-muted-foreground">{relatedProduct.category}</p>
                        <h3 className="font-semibold">
                          <Link href={`/product/${relatedProduct.id}`} className="hover:underline">
                            {relatedProduct.name}
                          </Link>
                        </h3>
                      </div>
                      <p className="font-semibold">${relatedProduct.price}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

