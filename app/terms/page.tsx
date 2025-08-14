import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export default function TermsPage() {
  // Last updated date
  const lastUpdated = "March 15, 2023"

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
          <div className="max-w-3xl mx-auto">
            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl font-bold">Terms & Conditions</h1>
              <p className="text-muted-foreground mt-2">Last updated: {lastUpdated}</p>
            </div>

            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="prose prose-sm max-w-none text-muted-foreground">
                  <p>
                    Welcome to Glow Beauty. Please read these Terms and Conditions carefully before using our website or
                    making a purchase. By accessing or using our website, you agree to be bound by these Terms and
                    Conditions.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <section>
                <h2 className="text-xl font-semibold mb-4">1. Acceptance of Terms</h2>
                <div className="text-muted-foreground space-y-4">
                  <p>
                    By accessing or using the Glow Beauty website, mobile application, or any other related services
                    (collectively, the "Services"), you agree to be bound by these Terms and Conditions. If you do not
                    agree to all of these terms, you may not use our Services.
                  </p>
                  <p>
                    We reserve the right to update or modify these Terms and Conditions at any time without prior
                    notice. Your continued use of our Services following any changes constitutes your acceptance of the
                    revised Terms and Conditions.
                  </p>
                </div>
              </section>

              <Separator />

              <section>
                <h2 className="text-xl font-semibold mb-4">2. Account Registration</h2>
                <div className="text-muted-foreground space-y-4">
                  <p>
                    To access certain features of our Services, you may be required to register for an account. You
                    agree to provide accurate, current, and complete information during the registration process and to
                    update such information to keep it accurate, current, and complete.
                  </p>
                  <p>
                    You are responsible for safeguarding your password and for all activities that occur under your
                    account. You agree to notify us immediately of any unauthorized use of your account or any other
                    breach of security.
                  </p>
                  <p>
                    We reserve the right to terminate or suspend your account at our sole discretion, without notice,
                    for conduct that we believe violates these Terms and Conditions or is harmful to other users, us, or
                    third parties, or for any other reason.
                  </p>
                </div>
              </section>

              <Separator />

              <section>
                <h2 className="text-xl font-semibold mb-4">3. Products and Purchases</h2>
                <div className="text-muted-foreground space-y-4">
                  <p>
                    All product descriptions, information, and prices are subject to change at any time without notice.
                    We reserve the right to limit the quantity of items purchased and to discontinue any product at any
                    time.
                  </p>
                  <p>
                    Colors and appearances of products may vary from those shown on our website due to differences in
                    display settings and lighting conditions.
                  </p>
                  <p>
                    By placing an order, you represent that the products ordered will be used only in a lawful manner
                    and that you are of legal age to purchase and use the products.
                  </p>
                </div>
              </section>

              <Separator />

              <section>
                <h2 className="text-xl font-semibold mb-4">4. Shipping and Delivery</h2>
                <div className="text-muted-foreground space-y-4">
                  <p>
                    We ship to the address you provide at checkout. It is your responsibility to ensure the shipping
                    address is accurate and complete. We are not responsible for orders shipped to an incorrect address
                    provided by the customer.
                  </p>
                  <p>
                    Delivery times are estimates only and are not guaranteed. Factors such as carrier delays, weather
                    conditions, and customs clearance for international orders may affect delivery times.
                  </p>
                  <p>
                    Risk of loss and title for items purchased pass to you upon delivery of the items to the carrier.
                  </p>
                </div>
              </section>

              <Separator />

              <section>
                <h2 className="text-xl font-semibold mb-4">5. Returns and Refunds</h2>
                <div className="text-muted-foreground space-y-4">
                  <p>
                    We accept returns of unused and unopened products within 30 days of purchase. Some items, such as
                    sale items or personal care products, may not be eligible for return due to hygiene reasons.
                  </p>
                  <p>
                    To initiate a return, please contact our customer service team or follow the return instructions in
                    your account. Return shipping costs are the responsibility of the customer unless the return is due
                    to our error.
                  </p>
                  <p>
                    Refunds will be issued to the original payment method used for the purchase. Processing times for
                    refunds vary depending on the payment method and financial institution.
                  </p>
                </div>
              </section>

              <Separator />

              <section>
                <h2 className="text-xl font-semibold mb-4">6. Intellectual Property</h2>
                <div className="text-muted-foreground space-y-4">
                  <p>
                    All content on our website, including text, graphics, logos, images, product descriptions, and
                    software, is the property of Glow Beauty or its content suppliers and is protected by copyright,
                    trademark, and other intellectual property laws.
                  </p>
                  <p>
                    You may not reproduce, distribute, display, sell, lease, transmit, create derivative works from,
                    translate, modify, reverse-engineer, disassemble, decompile, or otherwise exploit our website or any
                    portion of it without our explicit written consent.
                  </p>
                </div>
              </section>

              <Separator />

              <section>
                <h2 className="text-xl font-semibold mb-4">7. Privacy Policy</h2>
                <div className="text-muted-foreground space-y-4">
                  <p>
                    Your use of our Services is also governed by our Privacy Policy, which can be found{" "}
                    <Link href="/privacy-policy" className="text-primary hover:underline">
                      here
                    </Link>
                    . By using our Services, you consent to the collection, use, and sharing of your information as
                    described in our Privacy Policy.
                  </p>
                </div>
              </section>

              <Separator />

              <section>
                <h2 className="text-xl font-semibold mb-4">8. Limitation of Liability</h2>
                <div className="text-muted-foreground space-y-4">
                  <p>
                    To the fullest extent permitted by applicable law, Glow Beauty shall not be liable for any indirect,
                    incidental, special, consequential, or punitive damages, including but not limited to, damages for
                    loss of profits, goodwill, use, data, or other intangible losses resulting from the use of or
                    inability to use our Services.
                  </p>
                  <p>
                    In no event shall our total liability to you for all claims exceed the amount paid by you to us
                    during the twelve (12) months preceding the event giving rise to the liability.
                  </p>
                </div>
              </section>

              <Separator />

              <section>
                <h2 className="text-xl font-semibold mb-4">9. Governing Law</h2>
                <div className="text-muted-foreground space-y-4">
                  <p>
                    These Terms and Conditions shall be governed by and construed in accordance with the laws of the
                    State of New York, without regard to its conflict of law provisions.
                  </p>
                  <p>
                    Any dispute arising from or relating to these Terms and Conditions shall be resolved exclusively in
                    the state or federal courts located in New York County, New York.
                  </p>
                </div>
              </section>

              <Separator />

              <section>
                <h2 className="text-xl font-semibold mb-4">10. Contact Information</h2>
                <div className="text-muted-foreground space-y-4">
                  <p>If you have any questions or concerns about these Terms and Conditions, please contact us at:</p>
                  <p>
                    Glow Beauty
                    <br />
                    123 Beauty Lane
                    <br />
                    New York, NY 10001
                    <br />
                    Email: legal@glowbeauty.com
                    <br />
                    Phone: +1 (800) 123-4567
                  </p>
                </div>
              </section>
            </div>

            <div className="mt-12 text-center">
              <p className="text-sm text-muted-foreground mb-4">
                By using our website, you acknowledge that you have read, understood, and agree to be bound by these
                Terms and Conditions.
              </p>
              <Button asChild>
                <Link href="/">Return to Homepage</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

