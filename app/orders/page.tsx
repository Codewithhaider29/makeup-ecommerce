import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Package, Search } from "lucide-react"

export default function OrdersPage() {
  // Mock orders data
  const orders = [
    {
      id: "12345",
      date: "March 15, 2023",
      status: "Delivered",
      total: 108.97,
      items: [
        {
          id: 1,
          name: "Radiance Foundation",
          price: 39.99,
          quantity: 1,
          image: "/placeholder.svg?height=80&width=80",
        },
        {
          id: 3,
          name: "Shimmer Eyeshadow Palette",
          price: 49.99,
          quantity: 1,
          image: "/placeholder.svg?height=80&width=80",
        },
        {
          id: 7,
          name: "Nourishing Lip Oil",
          price: 18.99,
          quantity: 1,
          image: "/placeholder.svg?height=80&width=80",
        },
      ],
    },
    {
      id: "12346",
      date: "February 28, 2023",
      status: "Delivered",
      total: 64.98,
      items: [
        {
          id: 2,
          name: "Velvet Matte Lipstick",
          price: 24.99,
          quantity: 1,
          image: "/placeholder.svg?height=80&width=80",
        },
        {
          id: 4,
          name: "Hydrating Facial Mist",
          price: 19.99,
          quantity: 2,
          image: "/placeholder.svg?height=80&width=80",
        },
      ],
    },
    {
      id: "12347",
      date: "January 10, 2023",
      status: "Delivered",
      total: 92.97,
      items: [
        {
          id: 5,
          name: "Volumizing Mascara",
          price: 22.99,
          quantity: 1,
          image: "/placeholder.svg?height=80&width=80",
        },
        {
          id: 6,
          name: "Dewy Highlighter",
          price: 29.99,
          quantity: 1,
          image: "/placeholder.svg?height=80&width=80",
        },
        {
          id: 8,
          name: "Vitamin C Serum",
          price: 39.99,
          quantity: 1,
          image: "/placeholder.svg?height=80&width=80",
        },
      ],
    },
  ]

  // Get status badge color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Processing":
        return "bg-blue-100 text-blue-800"
      case "Shipped":
        return "bg-purple-100 text-purple-800"
      case "Delivered":
        return "bg-green-100 text-green-800"
      case "Cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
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
          <h1 className="text-2xl md:text-3xl font-bold mb-6">My Orders</h1>

          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search orders..." className="pl-9" />
            </div>
            <Tabs defaultValue="all" className="w-full sm:w-auto">
              <TabsList>
                <TabsTrigger value="all">All Orders</TabsTrigger>
                <TabsTrigger value="processing">Processing</TabsTrigger>
                <TabsTrigger value="shipped">Shipped</TabsTrigger>
                <TabsTrigger value="delivered">Delivered</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {orders.length > 0 ? (
            <div className="space-y-6">
              {orders.map((order) => (
                <Card key={order.id} className="overflow-hidden">
                  <CardContent className="p-0">
                    {/* Order Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border-b">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">Order #{order.id}</h3>
                          <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">Placed on {order.date}</p>
                      </div>
                      <div className="mt-2 sm:mt-0 flex gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/orders/${order.id}`}>View Details</Link>
                        </Button>
                        <Button variant="ghost" size="sm">
                          Track Order
                        </Button>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="p-4">
                      <div className="space-y-4">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex gap-4">
                            <div className="w-16 h-16 rounded-md overflow-hidden shrink-0">
                              <Image
                                src={item.image || "/placeholder.svg"}
                                alt={item.name}
                                width={80}
                                height={80}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between">
                                <div>
                                  <h4 className="font-medium">{item.name}</h4>
                                  <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                                </div>
                                <p className="font-medium">${item.price.toFixed(2)}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-between items-center mt-4 pt-4 border-t">
                        <p className="text-sm text-muted-foreground">
                          {order.items.length} {order.items.length === 1 ? "item" : "items"}
                        </p>
                        <p className="font-semibold">Total: ${order.total.toFixed(2)}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary mb-4">
                <Package className="h-8 w-8 text-secondary-foreground" />
              </div>
              <h2 className="text-xl font-semibold mb-2">No orders yet</h2>
              <p className="text-muted-foreground mb-6">
                You haven't placed any orders yet. Start shopping to see your orders here.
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

