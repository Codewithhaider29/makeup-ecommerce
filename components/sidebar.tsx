"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { useSidebar } from "@/components/sidebar-provider"
import {
  Heart,
  Home,
  Menu,
  Package,
  Search,
  ShoppingBag,
  ShoppingCart,
  User,
  Sparkles,
  Newspaper,
  HelpCircle,
  Info,
  Phone,
  FileText,
} from "lucide-react"

export function Sidebar() {
  const pathname = usePathname()
  const { isMobile, openMobile, setOpenMobile } = useSidebar()

  const mainNavItems = [
    {
      title: "Home",
      href: "/",
      icon: Home,
    },
    {
      title: "Shop",
      href: "/shop",
      icon: ShoppingBag,
    },
    {
      title: "Search",
      href: "/search",
      icon: Search,
    },
    {
      title: "Cart",
      href: "/cart",
      icon: ShoppingCart,
    },
  ]

  const accountNavItems = [
    {
      title: "My Account",
      href: "/account",
      icon: User,
    },
    {
      title: "Wishlist",
      href: "/wishlist",
      icon: Heart,
    },
    {
      title: "Orders",
      href: "/orders",
      icon: Package,
    },
  ]

  const infoNavItems = [
    {
      title: "Blog",
      href: "/blog",
      icon: Newspaper,
    },
    {
      title: "About Us",
      href: "/about",
      icon: Info,
    },
    {
      title: "Contact Us",
      href: "/contact",
      icon: Phone,
    },
    {
      title: "FAQ",
      href: "/faq",
      icon: HelpCircle,
    },
    {
      title: "Terms & Conditions",
      href: "/terms",
      icon: FileText,
    },
  ]

  if (isMobile) {
    return (
      <>
        <Button
          variant="ghost"
          size="icon"
          className="fixed top-4 left-4 z-40 md:hidden"
          onClick={() => setOpenMobile(true)}
        >
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
        <Sheet open={openMobile} onOpenChange={setOpenMobile}>
          <SheetContent side="left" className="w-[280px] bg-sidebar p-0 text-sidebar-foreground">
            <div className="flex h-full w-full flex-col">
              <div className="flex items-center h-14 px-4 border-b border-sidebar-border">
                <Link
                  href="/"
                  className="flex items-center gap-2 font-semibold text-lg"
                  onClick={() => setOpenMobile(false)}
                >
                  <Sparkles className="h-5 w-5 text-primary" />
                  <span>Glow Beauty</span>
                </Link>
              </div>
              <div className="flex-1 overflow-auto py-2">
                <nav className="grid gap-2 px-2">
                  <h2 className="px-4 text-xs font-semibold text-sidebar-foreground/70 pt-2">Main</h2>
                  {mainNavItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenMobile(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                        pathname === item.href ? "bg-sidebar-accent text-sidebar-accent-foreground" : "transparent",
                      )}
                    >
                      <item.icon className="h-4 w-4" />
                      {item.title}
                    </Link>
                  ))}
                  <Separator className="my-2 bg-sidebar-border" />
                  <h2 className="px-4 text-xs font-semibold text-sidebar-foreground/70 pt-2">Account</h2>
                  {accountNavItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenMobile(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                        pathname === item.href ? "bg-sidebar-accent text-sidebar-accent-foreground" : "transparent",
                      )}
                    >
                      <item.icon className="h-4 w-4" />
                      {item.title}
                    </Link>
                  ))}
                  <Separator className="my-2 bg-sidebar-border" />
                  <h2 className="px-4 text-xs font-semibold text-sidebar-foreground/70 pt-2">Information</h2>
                  {infoNavItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenMobile(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                        pathname === item.href ? "bg-sidebar-accent text-sidebar-accent-foreground" : "transparent",
                      )}
                    >
                      <item.icon className="h-4 w-4" />
                      {item.title}
                    </Link>
                  ))}
                </nav>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </>
    )
  }

  return (
    <div className="hidden md:flex h-screen w-[var(--sidebar-width)] flex-col fixed inset-y-0 z-30 bg-sidebar border-r border-sidebar-border">
      <div className="flex items-center h-14 px-4 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
          <Sparkles className="h-5 w-5 text-primary" />
          <span>Glow Beauty</span>
        </Link>
      </div>
      <div className="flex-1 overflow-auto py-2">
        <nav className="grid gap-2 px-2">
          <h2 className="px-4 text-xs font-semibold text-sidebar-foreground/70 pt-2">Main</h2>
          {mainNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                pathname === item.href ? "bg-sidebar-accent text-sidebar-accent-foreground" : "transparent",
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.title}
            </Link>
          ))}
          <Separator className="my-2 bg-sidebar-border" />
          <h2 className="px-4 text-xs font-semibold text-sidebar-foreground/70 pt-2">Account</h2>
          {accountNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                pathname === item.href ? "bg-sidebar-accent text-sidebar-accent-foreground" : "transparent",
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.title}
            </Link>
          ))}
          <Separator className="my-2 bg-sidebar-border" />
          <h2 className="px-4 text-xs font-semibold text-sidebar-foreground/70 pt-2">Information</h2>
          {infoNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                pathname === item.href ? "bg-sidebar-accent text-sidebar-accent-foreground" : "transparent",
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.title}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}

