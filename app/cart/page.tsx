import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"

export default function CartPage() {
  // Mock cart items
  const cartItems = [
    {
      id: 1,
      name: "Radiance Foundation",
      price: 39.99,
      quantity: 1,
      image: "/placeholder.svg?height=100&width=100",
      shade: "Medium",
    },
    {
      id: 3,
      name: "Shimmer Eyeshadow Palette",
      price: 49.99,
      quantity: 1,
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      id: 7,
      name: "Nourishing Lip Oil",
      price: 18.99,
      quantity: 2,
      image: "/placeholder.svg?height=100&width=100",
      shade: "Clear",
    },
  ]

  // Calculate totals
  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  const shipping = 5.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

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
          <h1 className="text-2xl md:text-3xl font-bold mb-6">Your Shopping Cart</h1>

          {cartItems.length > 0 ? (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <Card key={item.id} className="overflow-hidden">
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <div className="w-20 h-20 rounded-md overflow-hidden shrink-0">
                            <Image
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              width={100}
                              height={100}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                              <div>
                                <h3 className="font-semibold truncate">{item.name}</h3>
                                {item.shade && <p className="text-sm text-muted-foreground">Shade: {item.shade}</p>}
                              </div>
                              <p className="font-semibold">${item.price.toFixed(2)}</p>
                            </div>
                            <div className="flex justify-between items-center mt-4">
                              <div className="flex items-center">
                                <Button variant="outline" size="icon" className="h-8 w-8 rounded-r-none">
                                  <Minus className="h-3 w-3" />
                                  <span className="sr-only">Decrease quantity</span>
                                </Button>
                                <div className="h-8 w-10 flex items-center justify-center border-y border-input text-sm">
                                  {item.quantity}
                                </div>
                                <Button variant="outline" size="icon" className="h-8 w-8 rounded-l-none">
                                  <Plus className="h-3 w-3" />
                                  <span className="sr-only">Increase quantity</span>
                                </Button>
                              </div>
                              <Button variant="ghost" size="sm" className="h-8 px-2 text-muted-foreground">
                                <Trash2 className="h-4 w-4 mr-1" />
                                Remove
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="mt-6 flex justify-between items-center">
                  <Button variant="outline" asChild>
                    <Link href="/shop">
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Continue Shopping
                    </Link>
                  </Button>
                  <Button variant="ghost" className="text-muted-foreground">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear Cart
                  </Button>
                </div>
              </div>

              {/* Order Summary */}
              <div>
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Shipping</span>
                        <span>${shipping.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tax</span>
                        <span>${tax.toFixed(2)}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between font-semibold">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Coupon Code */}
                    <div className="mt-6">
                      <label htmlFor="coupon" className="block text-sm font-medium mb-2">
                        Apply Coupon Code
                      </label>
                      <div className="flex gap-2">
                        <Input id="coupon" placeholder="Enter code" />
                        <Button variant="outline">Apply</Button>
                      </div>
                    </div>

                    {/* Checkout Button */}
                    <Button className="w-full mt-6" size="lg" asChild>
                      <Link href="/checkout">Proceed to Checkout</Link>
                    </Button>

                    {/* Secure Checkout Message */}
                    <p className="text-xs text-center text-muted-foreground mt-4">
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
                        className="h-3 w-3 inline-block mr-1"
                      >
                        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                      Secure checkout. Your data is protected.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary mb-4">
                <ShoppingBag className="h-8 w-8 text-secondary-foreground" />
              </div>
              <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground mb-6">Looks like you haven't added any products to your cart yet.</p>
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

