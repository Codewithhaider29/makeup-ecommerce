import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export default function FAQPage() {
  // FAQ categories and questions
  const faqCategories = [
    {
      title: "Orders & Shipping",
      questions: [
        {
          question: "How long does shipping take?",
          answer:
            "Standard shipping typically takes 3-5 business days within the continental US. Express shipping takes 1-2 business days. International shipping can take 7-14 business days depending on the destination country.",
        },
        {
          question: "Do you offer free shipping?",
          answer:
            "Yes, we offer free standard shipping on all orders over $35 within the United States. International orders and orders below $35 will have shipping calculated at checkout.",
        },
        {
          question: "How can I track my order?",
          answer:
            "Once your order ships, you'll receive a shipping confirmation email with a tracking number. You can also track your order by logging into your account and viewing your order history.",
        },
        {
          question: "Can I change or cancel my order?",
          answer:
            "You can modify or cancel your order within 1 hour of placing it. After that, please contact our customer service team, and we'll do our best to accommodate your request if the order hasn't shipped yet.",
        },
      ],
    },
    {
      title: "Returns & Refunds",
      questions: [
        {
          question: "What is your return policy?",
          answer:
            "We accept returns within 30 days of purchase. Items must be unused, unopened, and in their original packaging. Some products, like sale items or intimate products, may not be eligible for return due to hygiene reasons.",
        },
        {
          question: "How do I initiate a return?",
          answer:
            "To initiate a return, log into your account, go to your order history, select the order containing the item(s) you wish to return, and follow the return instructions. You can also contact our customer service team for assistance.",
        },
        {
          question: "How long do refunds take to process?",
          answer:
            "Once we receive your returned items, it typically takes 3-5 business days to process your refund. The funds may take an additional 3-7 business days to appear in your account, depending on your payment method and financial institution.",
        },
        {
          question: "Do you offer exchanges?",
          answer:
            "Yes, we offer exchanges for items of equal value. To request an exchange, follow the same process as a return but select 'exchange' instead of 'refund' and specify the item you'd like to receive instead.",
        },
      ],
    },
    {
      title: "Products & Ingredients",
      questions: [
        {
          question: "Are your products cruelty-free?",
          answer:
            "Yes, all our products are cruelty-free. We never test on animals and do not work with suppliers or third parties who test on animals. Many of our products are also certified by Leaping Bunny or PETA.",
        },
        {
          question: "Are your products vegan?",
          answer:
            "Many of our products are vegan, but not all. Vegan products are clearly labeled on our website with a 'Vegan' badge. Products containing ingredients like beeswax, honey, or carmine are not considered vegan.",
        },
        {
          question: "How do I find products for my skin type?",
          answer:
            "You can filter products by skin type on our website. We also offer a skin quiz that recommends products based on your specific skin concerns and needs. Additionally, product descriptions include information about which skin types the product is best suited for.",
        },
        {
          question: "Do you list all ingredients for your products?",
          answer:
            "Yes, we provide a complete list of ingredients for every product on its product page. We believe in transparency and want our customers to make informed decisions about the products they use.",
        },
      ],
    },
    {
      title: "Account & Orders",
      questions: [
        {
          question: "How do I create an account?",
          answer:
            "You can create an account by clicking on the 'Account' icon in the top navigation and selecting 'Register'. You'll need to provide your email address and create a password. You can also create an account during the checkout process.",
        },
        {
          question: "I forgot my password. How do I reset it?",
          answer:
            "To reset your password, click on the 'Account' icon, select 'Login', and then click on 'Forgot Password'. Enter your email address, and we'll send you instructions to reset your password.",
        },
        {
          question: "Can I place an order without creating an account?",
          answer:
            "Yes, we offer guest checkout. You can place an order without creating an account, but you won't be able to track your order or view your order history without an account.",
        },
        {
          question: "How can I view my order history?",
          answer:
            "To view your order history, log into your account and navigate to the 'Orders' section. There, you'll find a list of all your past orders, including details like order status, items purchased, and shipping information.",
        },
      ],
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
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Frequently Asked Questions</h1>
          <p className="text-muted-foreground mb-8">
            Find answers to common questions about our products, orders, shipping, and more.
          </p>

          {/* Search */}
          <div className="max-w-md mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search for answers..." className="pl-9" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
            {faqCategories.map((category, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-4">
                  <Button variant="link" className="p-0" asChild>
                    <a href={`#${category.title.toLowerCase().replace(/\s+/g, "-")}`}>{category.title}</a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* FAQ Categories */}
          <div className="space-y-12">
            {faqCategories.map((category, index) => (
              <section key={index} id={category.title.toLowerCase().replace(/\s+/g, "-")} className="scroll-mt-20">
                <Card>
                  <CardHeader>
                    <CardTitle>{category.title}</CardTitle>
                    <CardDescription>Common questions about {category.title.toLowerCase()}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {category.questions.map((faq, faqIndex) => (
                        <AccordionItem key={faqIndex} value={`item-${index}-${faqIndex}`}>
                          <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                          <AccordionContent>
                            <p className="text-muted-foreground">{faq.answer}</p>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </section>
            ))}
          </div>

          {/* Still Have Questions */}
          <div className="mt-16 p-8 bg-secondary rounded-lg text-center">
            <h2 className="text-xl font-semibold mb-4">Still Have Questions?</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              If you couldn't find the answer you were looking for, our customer service team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button variant="outline" asChild>
                <a href="mailto:support@glowbeauty.com">Email Support</a>
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

