import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FileText,
  Globe,
  TrendingUp,
  Download,
  Package,
  Key,
  Users,
  Database,
  Zap,
  Shield,
  CheckCircle,
  ArrowRight,
  Star,
  CreditCard,
} from "lucide-react";
import { SiPaypal, SiGooglepay, SiVisa, SiMastercard } from "react-icons/si";

const services = [
  {
    id: "content",
    name: "Premium Content Networks",
    description: "Access exclusive articles, guides, tutorials, and premium content across multiple niche topics.",
    icon: FileText,
    features: ["Ad-free experience", "Exclusive articles", "Expert tutorials", "Weekly updates"],
    pricing: "From $9.99/mo",
    color: "bg-blue-500",
  },
  {
    id: "saas",
    name: "Micro-SaaS Tools",
    description: "Powerful productivity tools and software solutions designed to streamline your workflow.",
    icon: Globe,
    features: ["Cloud-based access", "Unlimited usage", "Priority support", "Regular updates"],
    pricing: "From $19.99/mo",
    color: "bg-purple-500",
  },
  {
    id: "affiliate",
    name: "Curated Product Recommendations",
    description: "Hand-picked product recommendations with exclusive deals and honest reviews.",
    icon: TrendingUp,
    features: ["Verified reviews", "Best price alerts", "Exclusive discounts", "Comparison guides"],
    pricing: "Free to browse",
    color: "bg-green-500",
  },
  {
    id: "digital",
    name: "Digital Asset Marketplace",
    description: "Templates, graphics, code snippets, and digital resources for creators and developers.",
    icon: Download,
    features: ["Instant download", "Commercial license", "Source files", "Free updates"],
    pricing: "From $4.99",
    color: "bg-orange-500",
  },
  {
    id: "ecommerce",
    name: "E-Commerce Store",
    description: "Quality products with fast shipping, easy returns, and excellent customer service.",
    icon: Package,
    features: ["Fast shipping", "Easy returns", "Quality guarantee", "Order tracking"],
    pricing: "Varies by product",
    color: "bg-teal-500",
  },
  {
    id: "licensing",
    name: "IP & Licensing Hub",
    description: "License intellectual property, software, and content for your business needs.",
    icon: Key,
    features: ["Flexible terms", "Legal compliance", "Multi-use options", "Volume discounts"],
    pricing: "Custom pricing",
    color: "bg-indigo-500",
  },
  {
    id: "leads",
    name: "Business Lead Solutions",
    description: "Verified B2B leads and contact databases for your sales and marketing teams.",
    icon: Users,
    features: ["Verified contacts", "Industry targeting", "CRM integration", "Fresh data"],
    pricing: "From $99/mo",
    color: "bg-red-500",
  },
  {
    id: "wholesale",
    name: "Wholesale Marketplace",
    description: "Bulk purchasing at wholesale prices for resellers and businesses.",
    icon: Database,
    features: ["Bulk discounts", "Direct sourcing", "Quality verified", "Fast fulfillment"],
    pricing: "Wholesale rates",
    color: "bg-amber-500",
  },
  {
    id: "api",
    name: "Data & API Services",
    description: "Reliable data feeds and API access for developers and businesses.",
    icon: Zap,
    features: ["99.9% uptime", "Documentation", "Rate limiting", "Usage dashboard"],
    pricing: "From $49/mo",
    color: "bg-cyan-500",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto p-6 space-y-12">
        <header className="text-center space-y-6 py-12">
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-xl bg-primary flex items-center justify-center shadow-lg">
              <Shield className="w-10 h-10 text-primary-foreground" />
            </div>
          </div>
          <div className="space-y-3">
            <h1 className="text-4xl md:text-5xl font-bold" data-testid="text-services-title">
              AutoBiz Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Premium automated business solutions designed to help you succeed. 
              Browse our services and find the perfect solution for your needs.
            </p>
          </div>
          <div className="flex items-center justify-center gap-4 pt-4">
            <Badge variant="secondary" className="gap-1">
              <CheckCircle className="w-3 h-3" />
              Trusted by thousands
            </Badge>
            <Badge variant="secondary" className="gap-1">
              <Star className="w-3 h-3" />
              4.9/5 rating
            </Badge>
            <Badge variant="secondary" className="gap-1">
              <Shield className="w-3 h-3" />
              Secure payments
            </Badge>
          </div>
        </header>

        <section className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-semibold">Our Services</h2>
            <p className="text-muted-foreground">
              Explore our range of automated business solutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card 
                key={service.id} 
                className="hover-elevate transition-all"
                data-testid={`card-service-${service.id}`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-md ${service.color} text-white`}>
                      <service.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <CardTitle className="text-lg">{service.name}</CardTitle>
                      <Badge variant="outline" className="text-xs">
                        {service.pricing}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {service.description}
                  </p>
                  <ul className="grid grid-cols-2 gap-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-1 text-xs">
                        <CheckCircle className="w-3 h-3 text-green-500 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full gap-2" data-testid={`button-learn-more-${service.id}`}>
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-semibold">Secure Payment Options</h2>
            <p className="text-muted-foreground">
              Multiple payment methods for your convenience - all processed securely
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              <Card className="border hover-elevate">
                <CardContent className="p-4 flex flex-col items-center gap-2">
                  <div className="p-3 rounded-md bg-blue-700 text-white">
                    <SiVisa className="w-8 h-8" />
                  </div>
                  <p className="font-medium text-sm">Visa</p>
                </CardContent>
              </Card>
              <Card className="border hover-elevate">
                <CardContent className="p-4 flex flex-col items-center gap-2">
                  <div className="p-3 rounded-md bg-red-600 text-white">
                    <SiMastercard className="w-8 h-8" />
                  </div>
                  <p className="font-medium text-sm">Mastercard</p>
                </CardContent>
              </Card>
              <Card className="border hover-elevate">
                <CardContent className="p-4 flex flex-col items-center gap-2">
                  <div className="p-3 rounded-md bg-orange-500 text-white">
                    <CreditCard className="w-8 h-8" />
                  </div>
                  <p className="font-medium text-sm">Discover</p>
                </CardContent>
              </Card>
              <Card className="border hover-elevate">
                <CardContent className="p-4 flex flex-col items-center gap-2">
                  <div className="p-3 rounded-md bg-blue-600 text-white">
                    <SiPaypal className="w-8 h-8" />
                  </div>
                  <p className="font-medium text-sm">PayPal</p>
                </CardContent>
              </Card>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <Card className="border-2 border-blue-200 dark:border-blue-900">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="p-4 rounded-md bg-blue-600 text-white">
                    <SiPaypal className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-lg">PayPal Checkout</p>
                    <p className="text-sm text-muted-foreground">
                      Pay with PayPal, Visa, Mastercard, or Discover
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-2 border-gray-200 dark:border-gray-700">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="p-4 rounded-md bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-800">
                    <SiGooglepay className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-lg">Google Wallet</p>
                    <p className="text-sm text-muted-foreground">
                      Fast one-tap payments with saved cards
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="text-center">
              <p className="text-xs text-muted-foreground">
                All payments processed securely via PayPal & Google Wallet with automatic settlement to CIBC Barbados
              </p>
            </div>
          </div>
        </section>

        <section className="pb-12">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8 text-center space-y-4">
              <h2 className="text-2xl font-semibold">Ready to Get Started?</h2>
              <p className="text-primary-foreground/80 max-w-xl mx-auto">
                Join thousands of satisfied customers using our automated business solutions. 
                Browse our services above and find the perfect fit for your needs.
              </p>
              <div className="flex items-center justify-center gap-3 pt-2">
                <Badge variant="secondary" className="bg-primary-foreground/20 text-primary-foreground border-0">
                  24/7 Automated
                </Badge>
                <Badge variant="secondary" className="bg-primary-foreground/20 text-primary-foreground border-0">
                  Instant Delivery
                </Badge>
                <Badge variant="secondary" className="bg-primary-foreground/20 text-primary-foreground border-0">
                  Secure Checkout
                </Badge>
              </div>
            </CardContent>
          </Card>
        </section>

        <footer className="border-t pt-8 pb-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>AutoBiz Services</span>
            </div>
            <div className="flex items-center gap-6">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Contact Support</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
