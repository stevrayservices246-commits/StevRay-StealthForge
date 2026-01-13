import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Search,
  Globe,
  ShoppingCart,
  CreditCard,
  Package,
  CheckCircle,
  ArrowRight,
  Eye,
  Shield,
  Zap,
  FileText,
  Database,
  Users,
  TrendingUp,
  Mail,
  Key,
  Download,
} from "lucide-react";
import { SiPaypal, SiGooglepay } from "react-icons/si";

const journeySteps = [
  {
    step: 1,
    title: "Discovery",
    subtitle: "Customer finds your business",
    icon: Search,
    color: "bg-blue-500",
    channels: [
      { name: "SEO Content", desc: "Blog articles, guides, tutorials" },
      { name: "Affiliate Links", desc: "Partner referrals, review sites" },
      { name: "API Docs", desc: "Developer documentation portal" },
      { name: "Marketplace", desc: "Product listings, wholesale catalogs" },
    ],
    customerSees: "Anonymized brand, clear value proposition, no personal identity",
  },
  {
    step: 2,
    title: "Engagement",
    subtitle: "Customer explores offerings",
    icon: Eye,
    color: "bg-purple-500",
    channels: [
      { name: "Product Pages", desc: "Detailed descriptions, pricing" },
      { name: "Landing Pages", desc: "Lead capture, email signup" },
      { name: "Demo Access", desc: "Free trials, sample downloads" },
      { name: "API Sandbox", desc: "Test endpoints, rate limits" },
    ],
    customerSees: "Pricing tables, feature lists, testimonials, CTAs",
  },
  {
    step: 3,
    title: "Selection",
    subtitle: "Customer chooses product/service",
    icon: ShoppingCart,
    color: "bg-orange-500",
    channels: [
      { name: "Plan Selection", desc: "Subscription tiers, one-time" },
      { name: "Cart Review", desc: "Order summary, quantity" },
      { name: "Upsells", desc: "Related products, bundles" },
      { name: "Discounts", desc: "Coupon codes, promotions" },
    ],
    customerSees: "Order summary, total price, terms & privacy policy",
  },
  {
    step: 4,
    title: "Payment",
    subtitle: "Secure checkout process",
    icon: CreditCard,
    color: "bg-green-500",
    channels: [
      { name: "PayPal", desc: "Account or guest checkout" },
      { name: "Google Wallet", desc: "Saved cards, one-tap pay" },
    ],
    customerSees: "Payment provider's secure hosted page",
    isPayment: true,
  },
  {
    step: 5,
    title: "Delivery",
    subtitle: "Automated fulfillment",
    icon: Package,
    color: "bg-teal-500",
    channels: [
      { name: "Digital Download", desc: "Instant file access" },
      { name: "License Key", desc: "Unique activation code" },
      { name: "API Credentials", desc: "Keys & documentation" },
      { name: "Account Access", desc: "Portal login details" },
    ],
    customerSees: "Confirmation page, email receipt, access instructions",
  },
  {
    step: 6,
    title: "Follow-up",
    subtitle: "Automated engagement",
    icon: Mail,
    color: "bg-indigo-500",
    channels: [
      { name: "Thank You Email", desc: "Order confirmation" },
      { name: "Onboarding", desc: "Getting started guide" },
      { name: "Support", desc: "Help resources, FAQ" },
      { name: "Upsell Sequence", desc: "Related products" },
    ],
    customerSees: "Welcome emails, tutorials, support contacts",
  },
];

const revenueStreamDelivery = [
  { stream: "Content Sites", delivery: "Ad-free access, premium content", icon: FileText },
  { stream: "Micro-SaaS", delivery: "Account credentials, dashboard access", icon: Globe },
  { stream: "Affiliate Marketing", delivery: "Redirect to partner product", icon: TrendingUp },
  { stream: "Digital Assets", delivery: "Instant download links", icon: Download },
  { stream: "E-commerce", delivery: "Order tracking, shipping updates", icon: Package },
  { stream: "Licensing", delivery: "License key + documentation", icon: Key },
  { stream: "Lead Generation", delivery: "Lead data export, notifications", icon: Users },
  { stream: "Wholesale Arbitrage", delivery: "Bulk order fulfillment", icon: Database },
  { stream: "Data/API", delivery: "API keys + usage dashboard", icon: Zap },
];

export default function CustomerJourney() {
  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold" data-testid="text-page-title">Step by Step Guide</h1>
        <p className="text-muted-foreground">
          Your behind-the-scenes blueprint for effortless customer acquisition. While you sleep, 
          we work. While you vacation, we convert. It's not magic—it's just really good automation.
        </p>
      </div>

      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-primary" />
            <div>
              <span className="font-medium">Stealth Mode Activated:</span>
              <span className="text-muted-foreground ml-2">
                Zero personal branding, maximum professional presence. Your customers see a polished business, not a bedroom operation.
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Customer Flow</h2>
        <div className="grid gap-6">
          {journeySteps.map((step, index) => (
            <div key={step.step} className="relative">
              <Card data-testid={`card-journey-step-${step.step}`}>
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-md ${step.color} text-white`}>
                      <step.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          Step {step.step}
                        </Badge>
                        <CardTitle className="text-lg">{step.title}</CardTitle>
                      </div>
                      <p className="text-sm text-muted-foreground">{step.subtitle}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {step.isPayment ? (
                    <div className="space-y-4">
                      <p className="text-sm font-medium">Payment Methods Available:</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="border-2 border-blue-200 dark:border-blue-900">
                          <CardContent className="p-4 flex items-center gap-4">
                            <div className="p-3 rounded-md bg-blue-600 text-white">
                              <SiPaypal className="w-6 h-6" />
                            </div>
                            <div>
                              <p className="font-semibold">PayPal</p>
                              <p className="text-sm text-muted-foreground">
                                Account login or guest checkout
                              </p>
                            </div>
                            <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />
                          </CardContent>
                        </Card>
                        <Card className="border-2 border-gray-200 dark:border-gray-700">
                          <CardContent className="p-4 flex items-center gap-4">
                            <div className="p-3 rounded-md bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-800">
                              <SiGooglepay className="w-6 h-6" />
                            </div>
                            <div>
                              <p className="font-semibold">Google Wallet</p>
                              <p className="text-sm text-muted-foreground">
                                Saved cards, one-tap payment
                              </p>
                            </div>
                            <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />
                          </CardContent>
                        </Card>
                      </div>
                      <div className="p-3 rounded-md bg-muted/50 text-sm">
                        <span className="font-medium">Customer Experience:</span>{" "}
                        <span className="text-muted-foreground">{step.customerSees}</span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {step.channels.map((channel) => (
                          <div
                            key={channel.name}
                            className="p-3 rounded-md bg-muted/50 space-y-1"
                          >
                            <p className="text-sm font-medium">{channel.name}</p>
                            <p className="text-xs text-muted-foreground">{channel.desc}</p>
                          </div>
                        ))}
                      </div>
                      <div className="p-3 rounded-md bg-muted/50 text-sm">
                        <span className="font-medium">Customer Sees:</span>{" "}
                        <span className="text-muted-foreground">{step.customerSees}</span>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
              {index < journeySteps.length - 1 && (
                <div className="absolute left-1/2 -translate-x-1/2 -bottom-5 z-10">
                  <div className="w-10 h-10 rounded-full bg-background border flex items-center justify-center">
                    <ArrowRight className="w-5 h-5 text-muted-foreground rotate-90" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Delivery by Revenue Stream</h2>
        <p className="text-sm text-muted-foreground">
          What customers receive after payment for each of your 9 revenue streams
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {revenueStreamDelivery.map((item) => (
            <Card key={item.stream} data-testid={`card-delivery-${item.stream.toLowerCase().replace(/[\s\/]/g, "-")}`}>
              <CardContent className="p-4 flex items-start gap-3">
                <div className="p-2 rounded-md bg-primary/10 text-primary">
                  <item.icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-medium text-sm">{item.stream}</p>
                  <p className="text-xs text-muted-foreground">{item.delivery}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Card className="border-green-200 dark:border-green-900 bg-green-50 dark:bg-green-950/20">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-md bg-green-500 text-white">
              <Zap className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">100% Automated Operation</h3>
              <p className="text-sm text-muted-foreground">
                The entire customer journey runs 24/7 without manual intervention. 
                Your 20 automation bots handle discovery, engagement, payment processing, 
                and delivery while your 10 VAs manage exceptions and optimization.
              </p>
              <div className="flex gap-2 pt-2">
                <Badge variant="secondary">20 Bots Active</Badge>
                <Badge variant="secondary">10 VAs Assigned</Badge>
                <Badge variant="secondary">9 Revenue Streams</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
