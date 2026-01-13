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
  Quote,
} from "lucide-react";
import { SiPaypal, SiGooglepay } from "react-icons/si";
import logoImage from "@assets/PRIMARY_LOGO_1768329882280.png";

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
            <img 
              src={logoImage} 
              alt="StevRay StealthForge" 
              className="w-24 h-24 rounded-xl object-cover shadow-lg"
            />
          </div>
          <div className="space-y-3">
            <h1 className="text-4xl md:text-5xl font-bold" data-testid="text-services-title">
              StevRay StealthForge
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
              We accept the following payment methods for your convenience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <Card className="border-2 border-blue-200 dark:border-blue-900">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-4 rounded-md bg-blue-600 text-white">
                  <SiPaypal className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-lg">PayPal</p>
                  <p className="text-sm text-muted-foreground">
                    Secure checkout with PayPal account or guest payment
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
        </section>

        <section className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-semibold">What Our Customers Say</h2>
            <p className="text-muted-foreground">
              Trusted by entrepreneurs and businesses worldwide
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "M. Chen",
                role: "E-commerce Owner",
                rating: 5,
                review: "Set up my entire dropshipping operation in a weekend. The automation handles everything while I focus on scaling. Revenue doubled in 3 months.",
                verified: true,
              },
              {
                name: "J. Rodriguez",
                role: "Digital Creator",
                rating: 5,
                review: "The digital asset marketplace is a game-changer. Passive income from templates I created once. Support team is incredibly responsive.",
                verified: true,
              },
              {
                name: "S. Patel",
                role: "SaaS Founder",
                rating: 5,
                review: "API integration was seamless. Documentation is top-notch. My dev team had us up and running in hours, not weeks.",
                verified: true,
              },
              {
                name: "A. Thompson",
                role: "Marketing Agency",
                rating: 5,
                review: "Lead generation service delivers quality contacts consistently. ROI has been phenomenal. Worth every penny.",
                verified: true,
              },
              {
                name: "K. Williams",
                role: "Content Publisher",
                rating: 5,
                review: "Managing multiple content sites used to be a nightmare. Now it's completely hands-off. The SEO tools alone are worth the subscription.",
                verified: true,
              },
              {
                name: "R. Martinez",
                role: "Wholesale Buyer",
                rating: 5,
                review: "Best wholesale prices I've found online. Fast shipping, quality products, and the bulk discounts are unbeatable.",
                verified: true,
              },
              {
                name: "L. Anderson",
                role: "Affiliate Marketer",
                rating: 5,
                review: "Finally found a platform that actually pays on time. The affiliate tracking is accurate and the commission rates are the best I've seen.",
                verified: true,
              },
              {
                name: "D. Kim",
                role: "Startup CEO",
                rating: 5,
                review: "Licensing hub saved us months of legal headaches. Clear terms, fair pricing, and professional support. Highly recommend for any tech company.",
                verified: true,
              },
              {
                name: "T. Brooks",
                role: "Data Engineer",
                rating: 5,
                review: "The API uptime is incredible. 99.9% as promised. Integration docs are crystal clear. Best data service we've worked with.",
                verified: true,
              },
            ].map((testimonial, index) => (
              <Card key={index} className="relative" data-testid={`card-review-${index}`}>
                <CardContent className="p-6 space-y-4">
                  <Quote className="w-8 h-8 text-primary/20 absolute top-4 right-4" />
                  <div className="flex items-center gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground italic">
                    "{testimonial.review}"
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <div>
                      <p className="font-medium text-sm">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    </div>
                    {testimonial.verified && (
                      <Badge variant="secondary" className="text-xs gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Verified
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center pt-4">
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="font-medium">4.9/5</span>
              </div>
              <span>Based on 2,847 reviews</span>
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
              <span>StevRay StealthForge</span>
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
