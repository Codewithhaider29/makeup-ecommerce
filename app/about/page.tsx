import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Heart, ShieldCheck, Leaf, Award, Users } from "lucide-react"

export default function AboutPage() {
  // Team members
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      image: "/placeholder.svg?height=300&width=300",
      bio: "With over 15 years in the beauty industry, Sarah founded Glow Beauty with a vision to create accessible, high-quality beauty products for everyone.",
    },
    {
      name: "Michael Chen",
      role: "Chief Product Officer",
      image: "/placeholder.svg?height=300&width=300",
      bio: "Michael oversees product development, ensuring each item meets our high standards for quality, effectiveness, and sustainability.",
    },
    {
      name: "Jessica Lee",
      role: "Head of Marketing",
      image: "/placeholder.svg?height=300&width=300",
      bio: "Jessica brings creative vision to our brand, developing campaigns that inspire and connect with our diverse community of beauty enthusiasts.",
    },
    {
      name: "David Wilson",
      role: "Chief Operations Officer",
      image: "/placeholder.svg?height=300&width=300",
      bio: "David ensures our operations run smoothly, from ethical sourcing to eco-friendly packaging and timely delivery.",
    },
  ]

  // Values
  const values = [
    {
      icon: Heart,
      title: "Passion for Beauty",
      description: "We're driven by a genuine love for beauty and helping people feel confident in their own skin.",
    },
    {
      icon: ShieldCheck,
      title: "Quality & Safety",
      description: "We never compromise on the quality and safety of our products, using only the finest ingredients.",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description:
        "We're committed to minimizing our environmental impact through eco-friendly practices and packaging.",
    },
    {
      icon: Users,
      title: "Inclusivity",
      description:
        "We celebrate diversity and create products that cater to all skin tones, types, and beauty preferences.",
    },
    {
      icon: Award,
      title: "Innovation",
      description:
        "We continuously research and develop new formulations that combine effectiveness with the latest beauty trends.",
    },
    {
      icon: Sparkles,
      title: "Customer Delight",
      description: "We go above and beyond to create exceptional experiences for our customers at every touchpoint.",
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
        {/* Hero Section */}
        <section className="relative bg-secondary py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl md:text-5xl font-bold mb-4">About Glow Beauty</h1>
              <p className="text-lg text-muted-foreground mb-8">
                Empowering beauty through quality products, sustainability, and inclusivity since 2015.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/shop">Shop Our Products</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16">
          <div className="container px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Our Story</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Glow Beauty was founded in 2015 with a simple mission: to create high-quality, affordable beauty
                    products that make everyone feel confident and beautiful in their own skin.
                  </p>
                  <p>
                    What started as a small collection of lipsticks has grown into a comprehensive range of makeup and
                    skincare products, all developed with the same dedication to quality, inclusivity, and
                    sustainability.
                  </p>
                  <p>
                    Our founder, Sarah Johnson, began her journey in the beauty industry over 15 years ago. Frustrated
                    by the lack of affordable yet high-quality options in the market, she set out to create a brand that
                    would bridge this gap without compromising on ethics or ingredients.
                  </p>
                  <p>
                    Today, Glow Beauty is proud to serve a diverse community of beauty enthusiasts around the world,
                    offering products that enhance natural beauty and promote healthy skin for everyone.
                  </p>
                </div>
              </div>
              <div className="relative h-[400px] rounded-lg overflow-hidden">
                <Image
                  src="/placeholder.svg?height=400&width=600"
                  alt="Glow Beauty Story"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Our Values</h2>
              <p className="text-muted-foreground">
                These core principles guide everything we do, from product development to customer service.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="bg-background">
                  <CardContent className="p-6">
                    <value.icon className="h-10 w-10 text-primary mb-4" />
                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Meet the Team */}
        <section className="py-16">
          <div className="container px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Meet Our Team</h2>
              <p className="text-muted-foreground">
                The passionate individuals behind Glow Beauty who work tirelessly to bring our vision to life.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamMembers.map((member, index) => (
                <Card key={index} className="overflow-hidden">
                  <div className="aspect-square relative">
                    <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg">{member.name}</h3>
                    <p className="text-primary text-sm mb-2">{member.role}</p>
                    <p className="text-sm text-muted-foreground">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Milestones */}
        <section className="py-16 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Our Journey</h2>
              <p className="text-muted-foreground">
                Key milestones in our growth from a small startup to a beloved beauty brand.
              </p>
            </div>
            <div className="max-w-3xl mx-auto">
              <div className="space-y-8">
                <div className="relative pl-8 border-l-2 border-primary pb-8">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary"></div>
                  <div>
                    <h3 className="text-xl font-semibold">2015</h3>
                    <p className="text-muted-foreground mt-2">
                      Glow Beauty was founded with a small collection of 10 lipstick shades, selling exclusively online.
                    </p>
                  </div>
                </div>
                <div className="relative pl-8 border-l-2 border-primary pb-8">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary"></div>
                  <div>
                    <h3 className="text-xl font-semibold">2017</h3>
                    <p className="text-muted-foreground mt-2">
                      Expanded product line to include foundation in 30 shades, setting a new standard for inclusivity
                      in affordable beauty.
                    </p>
                  </div>
                </div>
                <div className="relative pl-8 border-l-2 border-primary pb-8">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary"></div>
                  <div>
                    <h3 className="text-xl font-semibold">2019</h3>
                    <p className="text-muted-foreground mt-2">
                      Launched our skincare line with a focus on clean, effective ingredients and sustainable packaging.
                    </p>
                  </div>
                </div>
                <div className="relative pl-8 border-l-2 border-primary pb-8">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary"></div>
                  <div>
                    <h3 className="text-xl font-semibold">2021</h3>
                    <p className="text-muted-foreground mt-2">
                      Opened our first flagship store and achieved carbon-neutral status across all operations.
                    </p>
                  </div>
                </div>
                <div className="relative pl-8">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary"></div>
                  <div>
                    <h3 className="text-xl font-semibold">Today</h3>
                    <p className="text-muted-foreground mt-2">
                      Serving customers in over 50 countries with a full range of beauty products, while maintaining our
                      commitment to quality, sustainability, and inclusivity.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="container px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Join Our Beauty Community</h2>
              <p className="text-muted-foreground mb-8">
                Discover our products, share your beauty journey, and become part of our growing family.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" asChild>
                  <Link href="/shop">Shop Now</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/blog">Read Our Blog</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

