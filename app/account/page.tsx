"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { Eye, EyeOff, Facebook, Mail } from "lucide-react"

export default function AccountPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  // Mock login function
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you would validate credentials and make an API call
    setIsLoggedIn(true)
  }

  // Mock register function
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you would validate and submit the registration
    setIsLoggedIn(true)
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
          <h1 className="text-2xl md:text-3xl font-bold mb-6">My Account</h1>

          {isLoggedIn ? (
            // Logged in user dashboard
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle>Account Navigation</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <nav className="flex flex-col">
                      <Link
                        href="/account"
                        className="px-4 py-2 border-l-2 border-primary bg-secondary text-secondary-foreground font-medium"
                      >
                        Dashboard
                      </Link>
                      <Link href="/orders" className="px-4 py-2 border-l-2 border-transparent hover:bg-secondary/50">
                        Orders
                      </Link>
                      <Link href="/wishlist" className="px-4 py-2 border-l-2 border-transparent hover:bg-secondary/50">
                        Wishlist
                      </Link>
                      <Link
                        href="/account/addresses"
                        className="px-4 py-2 border-l-2 border-transparent hover:bg-secondary/50"
                      >
                        Addresses
                      </Link>
                      <Link
                        href="/account/settings"
                        className="px-4 py-2 border-l-2 border-transparent hover:bg-secondary/50"
                      >
                        Account Settings
                      </Link>
                      <button
                        onClick={() => setIsLoggedIn(false)}
                        className="px-4 py-2 text-left border-l-2 border-transparent hover:bg-secondary/50 text-destructive"
                      >
                        Logout
                      </button>
                    </nav>
                  </CardContent>
                </Card>
              </div>

              <div className="md:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Dashboard</CardTitle>
                    <CardDescription>Welcome back! View your recent orders and manage your account.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-medium">Account Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                          <div>
                            <p className="text-sm font-medium">Name</p>
                            <p className="text-sm text-muted-foreground">Jane Doe</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium">Email</p>
                            <p className="text-sm text-muted-foreground">jane.doe@example.com</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="mt-4" asChild>
                          <Link href="/account/settings">Edit Information</Link>
                        </Button>
                      </div>

                      <Separator />

                      <div>
                        <h3 className="text-lg font-medium">Recent Orders</h3>
                        <div className="mt-4 space-y-4">
                          <div className="border rounded-md p-4">
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="font-medium">Order #12345</p>
                                <p className="text-sm text-muted-foreground">Placed on March 15, 2023</p>
                                <p className="text-sm mt-2">3 items - $108.97</p>
                              </div>
                              <span className="px-2 py-1 text-xs rounded-full bg-secondary text-secondary-foreground">
                                Delivered
                              </span>
                            </div>
                            <div className="flex justify-between items-center mt-4">
                              <Button variant="outline" size="sm" asChild>
                                <Link href="/orders/12345">View Order</Link>
                              </Button>
                              <Button variant="ghost" size="sm">
                                Reorder
                              </Button>
                            </div>
                          </div>

                          <div className="border rounded-md p-4">
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="font-medium">Order #12346</p>
                                <p className="text-sm text-muted-foreground">Placed on February 28, 2023</p>
                                <p className="text-sm mt-2">2 items - $64.98</p>
                              </div>
                              <span className="px-2 py-1 text-xs rounded-full bg-secondary text-secondary-foreground">
                                Delivered
                              </span>
                            </div>
                            <div className="flex justify-between items-center mt-4">
                              <Button variant="outline" size="sm" asChild>
                                <Link href="/orders/12346">View Order</Link>
                              </Button>
                              <Button variant="ghost" size="sm">
                                Reorder
                              </Button>
                            </div>
                          </div>
                        </div>
                        <Button variant="link" className="mt-4 px-0" asChild>
                          <Link href="/orders">View All Orders</Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : (
            // Login/Register form
            <div className="max-w-md mx-auto">
              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Login</TabsTrigger>
                  <TabsTrigger value="register">Register</TabsTrigger>
                </TabsList>

                <TabsContent value="login">
                  <Card>
                    <CardHeader>
                      <CardTitle>Login to Your Account</CardTitle>
                      <CardDescription>Enter your email and password to access your account</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleLogin}>
                        <div className="grid gap-4">
                          <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" placeholder="name@example.com" required />
                          </div>
                          <div className="grid gap-2">
                            <div className="flex items-center justify-between">
                              <Label htmlFor="password">Password</Label>
                              <Link href="/account/forgot-password" className="text-sm text-primary hover:underline">
                                Forgot password?
                              </Link>
                            </div>
                            <div className="relative">
                              <Input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                required
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="absolute right-0 top-0 h-full px-3"
                                onClick={togglePasswordVisibility}
                              >
                                {showPassword ? (
                                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                                ) : (
                                  <Eye className="h-4 w-4 text-muted-foreground" />
                                )}
                                <span className="sr-only">{showPassword ? "Hide password" : "Show password"}</span>
                              </Button>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="remember" />
                            <label
                              htmlFor="remember"
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              Remember me
                            </label>
                          </div>
                          <Button type="submit" className="w-full">
                            Login
                          </Button>
                        </div>
                      </form>
                      <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                          <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                          <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <Button variant="outline" className="w-full">
                          <Facebook className="mr-2 h-4 w-4" />
                          Facebook
                        </Button>
                        <Button variant="outline" className="w-full">
                          <Mail className="mr-2 h-4 w-4" />
                          Google
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="register">
                  <Card>
                    <CardHeader>
                      <CardTitle>Create an Account</CardTitle>
                      <CardDescription>Enter your details to create a new account</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleRegister}>
                        <div className="grid gap-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                              <Label htmlFor="first-name">First name</Label>
                              <Input id="first-name" type="text" placeholder="Jane" required />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="last-name">Last name</Label>
                              <Input id="last-name" type="text" placeholder="Doe" required />
                            </div>
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="register-email">Email</Label>
                            <Input id="register-email" type="email" placeholder="name@example.com" required />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="register-password">Password</Label>
                            <div className="relative">
                              <Input
                                id="register-password"
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                required
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="absolute right-0 top-0 h-full px-3"
                                onClick={togglePasswordVisibility}
                              >
                                {showPassword ? (
                                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                                ) : (
                                  <Eye className="h-4 w-4 text-muted-foreground" />
                                )}
                                <span className="sr-only">{showPassword ? "Hide password" : "Show password"}</span>
                              </Button>
                            </div>
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="confirm-password">Confirm Password</Label>
                            <Input id="confirm-password" type="password" placeholder="••••••••" required />
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="terms" required />
                            <label
                              htmlFor="terms"
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              I agree to the{" "}
                              <Link href="/terms" className="text-primary hover:underline">
                                terms and conditions
                              </Link>
                            </label>
                          </div>
                          <Button type="submit" className="w-full">
                            Create Account
                          </Button>
                        </div>
                      </form>
                      <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                          <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                          <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <Button variant="outline" className="w-full">
                          <Facebook className="mr-2 h-4 w-4" />
                          Facebook
                        </Button>
                        <Button variant="outline" className="w-full">
                          <Mail className="mr-2 h-4 w-4" />
                          Google
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

