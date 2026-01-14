import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
  Search,
  Sparkles,
  Rocket,
  Target,
  HelpCircle,
  BookOpen,
  MessageCircle,
  Clock,
  CreditCard,
  Headphones,
  LayoutGrid,
  Briefcase,
  Code,
  Palette,
  Calculator,
  Compass,
  PieChart,
  Play,
  DollarSign,
  Percent,
  BarChart3,
  Activity,
  Eye,
  Share2,
  Copy,
} from "lucide-react";
import { SiPaypal, SiGooglepay } from "react-icons/si";
import logoImage from "@assets/PRIMARY_LOGO_1768329882280.png";

const serviceCategories = {
  all: {
    label: "All Services",
    icon: LayoutGrid,
    description: "Browse all available services",
  },
  creators: {
    label: "For Creators",
    icon: Palette,
    description: "Tools and resources for content creators and digital artists",
  },
  businesses: {
    label: "For Businesses",
    icon: Briefcase,
    description: "Enterprise solutions for growing companies",
  },
  developers: {
    label: "For Developers",
    icon: Code,
    description: "APIs, tools, and technical resources",
  },
};

const services = [
  {
    id: "content",
    name: "Premium Content Networks",
    description: "Access exclusive articles, guides, tutorials, and premium content across multiple niche topics.",
    icon: FileText,
    features: ["Ad-free experience", "Exclusive articles", "Expert tutorials", "Weekly updates"],
    pricing: "From $9.99/mo",
    color: "bg-blue-500",
    category: "creators",
    popular: true,
  },
  {
    id: "saas",
    name: "Micro-SaaS Tools",
    description: "Powerful productivity tools and software solutions designed to streamline your workflow.",
    icon: Globe,
    features: ["Cloud-based access", "Unlimited usage", "Priority support", "Regular updates"],
    pricing: "From $19.99/mo",
    color: "bg-purple-500",
    category: "businesses",
    popular: true,
  },
  {
    id: "affiliate",
    name: "Curated Product Recommendations",
    description: "Hand-picked product recommendations with exclusive deals and honest reviews.",
    icon: TrendingUp,
    features: ["Verified reviews", "Best price alerts", "Exclusive discounts", "Comparison guides"],
    pricing: "Free to browse",
    color: "bg-green-500",
    category: "creators",
    popular: false,
  },
  {
    id: "digital",
    name: "Digital Asset Marketplace",
    description: "Templates, graphics, code snippets, and digital resources for creators and developers.",
    icon: Download,
    features: ["Instant download", "Commercial license", "Source files", "Free updates"],
    pricing: "From $4.99",
    color: "bg-orange-500",
    category: "creators",
    popular: true,
  },
  {
    id: "ecommerce",
    name: "E-Commerce Store",
    description: "Quality products with fast shipping, easy returns, and excellent customer service.",
    icon: Package,
    features: ["Fast shipping", "Easy returns", "Quality guarantee", "Order tracking"],
    pricing: "Varies by product",
    color: "bg-teal-500",
    category: "businesses",
    popular: false,
  },
  {
    id: "licensing",
    name: "IP & Licensing Hub",
    description: "License intellectual property, software, and content for your business needs.",
    icon: Key,
    features: ["Flexible terms", "Legal compliance", "Multi-use options", "Volume discounts"],
    pricing: "Custom pricing",
    color: "bg-indigo-500",
    category: "businesses",
    popular: false,
  },
  {
    id: "leads",
    name: "Business Lead Solutions",
    description: "Verified B2B leads and contact databases for your sales and marketing teams.",
    icon: Users,
    features: ["Verified contacts", "Industry targeting", "CRM integration", "Fresh data"],
    pricing: "From $99/mo",
    color: "bg-red-500",
    category: "businesses",
    popular: true,
  },
  {
    id: "wholesale",
    name: "Wholesale Marketplace",
    description: "Bulk purchasing at wholesale prices for resellers and businesses.",
    icon: Database,
    features: ["Bulk discounts", "Direct sourcing", "Quality verified", "Fast fulfillment"],
    pricing: "Wholesale rates",
    color: "bg-amber-500",
    category: "businesses",
    popular: false,
  },
  {
    id: "api",
    name: "Data & API Services",
    description: "Reliable data feeds and API access for developers and businesses.",
    icon: Zap,
    features: ["99.9% uptime", "Documentation", "Rate limiting", "Usage dashboard"],
    pricing: "From $49/mo",
    color: "bg-cyan-500",
    category: "developers",
    popular: true,
  },
];

const howItWorks = [
  {
    step: 1,
    title: "Browse Services",
    description: "Explore our range of automated business solutions and find what fits your needs.",
    icon: Search,
  },
  {
    step: 2,
    title: "Choose Your Plan",
    description: "Select the service tier that matches your requirements and budget.",
    icon: Target,
  },
  {
    step: 3,
    title: "Secure Checkout",
    description: "Complete your purchase using PayPal or Google Wallet for instant access.",
    icon: CreditCard,
  },
  {
    step: 4,
    title: "Start Growing",
    description: "Access your services immediately and let automation work for you 24/7.",
    icon: Rocket,
  },
];

const faqs = [
  {
    question: "How do I get started?",
    answer: "Simply browse our services, select the one that fits your needs, and complete the checkout process. You'll receive instant access to your purchased services via email confirmation.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept PayPal and Google Wallet for secure, hassle-free payments. Both options support one-click checkout for returning customers.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer: "Yes, all subscription-based services can be cancelled anytime. You'll continue to have access until the end of your billing period with no additional charges.",
  },
  {
    question: "Do you offer refunds?",
    answer: "We offer a 30-day money-back guarantee on most services. If you're not satisfied, contact our support team for a full refund.",
  },
  {
    question: "Is my data secure?",
    answer: "Absolutely. We use industry-standard encryption and security protocols. Your payment information is processed securely through PayPal or Google and is never stored on our servers.",
  },
  {
    question: "How can I contact support?",
    answer: "Our support team is available 24/7 via email. Premium subscribers also get access to priority live chat support with faster response times.",
  },
];

const testimonials = [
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
];

const nicheData = [
  { niche: "Health & Fitness", competition: "High", potential: "$50K-200K/mo", difficulty: 7, trending: true },
  { niche: "Personal Finance", competition: "High", potential: "$30K-150K/mo", difficulty: 8, trending: true },
  { niche: "Pet Care", competition: "Medium", potential: "$20K-80K/mo", difficulty: 5, trending: true },
  { niche: "Home Automation", competition: "Medium", potential: "$25K-100K/mo", difficulty: 6, trending: true },
  { niche: "Sustainable Living", competition: "Low", potential: "$15K-60K/mo", difficulty: 4, trending: true },
  { niche: "Remote Work Tools", competition: "High", potential: "$40K-180K/mo", difficulty: 7, trending: false },
  { niche: "Language Learning", competition: "Medium", potential: "$20K-90K/mo", difficulty: 5, trending: false },
  { niche: "Gardening", competition: "Low", potential: "$10K-40K/mo", difficulty: 3, trending: false },
  { niche: "Parenting", competition: "Medium", potential: "$25K-100K/mo", difficulty: 5, trending: false },
  { niche: "Photography", competition: "Medium", potential: "$15K-70K/mo", difficulty: 6, trending: false },
];

const demoStats = {
  totalRevenue: 847592,
  monthlyGrowth: 23.5,
  activeStreams: 9,
  automationTasks: 156,
  vaTeamSize: 12,
  uptimePercent: 99.97,
  revenueStreams: [
    { name: "Content Sites", revenue: 182450, growth: 18 },
    { name: "Micro-SaaS", revenue: 156320, growth: 32 },
    { name: "Affiliate", revenue: 124890, growth: 15 },
    { name: "Digital Assets", revenue: 98760, growth: 28 },
    { name: "E-Commerce", revenue: 87430, growth: 12 },
    { name: "API Services", revenue: 76540, growth: 45 },
    { name: "Lead Gen", revenue: 65430, growth: 22 },
    { name: "Licensing", revenue: 34560, growth: 8 },
    { name: "Wholesale", revenue: 21212, growth: 5 },
  ],
  recentActivity: [
    { type: "sale", message: "New API subscription: Enterprise Plan", time: "2 min ago", amount: 499 },
    { type: "automation", message: "Content published: 15 articles syndicated", time: "15 min ago" },
    { type: "payment", message: "Affiliate commission received", time: "1 hour ago", amount: 1250 },
    { type: "va", message: "VA completed: Customer support batch", time: "2 hours ago" },
    { type: "backup", message: "System backup completed successfully", time: "3 hours ago" },
  ],
};

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  
  const { data: healthStatus } = useQuery<{
    status: string;
    uptime: number;
    uptimeFormatted: string;
    timestamp: string;
    checks: { server: string; database: string; automation: string };
  }>({
    queryKey: ["/health"],
    refetchInterval: 60000,
  });
  
  const [revenueModel, setRevenueModel] = useState({
    type: "saas",
    monthlyPrice: 29,
    customers: 100,
    churnRate: 5,
    growthRate: 10,
  });
  const [revenueResult, setRevenueResult] = useState<null | { monthly: number; yearly: number; projectedYear2: number }>(null);

  const [nicheFilters, setNicheFilters] = useState({ competition: "all", trending: false });
  
  const [affiliateCalc, setAffiliateCalc] = useState({
    traffic: 10000,
    conversionRate: 2,
    averageCommission: 50,
    cookieDays: 30,
  });
  const [affiliateResult, setAffiliateResult] = useState<null | { monthly: number; yearly: number; roi: number }>(null);

  const [copiedLink, setCopiedLink] = useState(false);

  const calculateRevenue = () => {
    const { monthlyPrice, customers, churnRate, growthRate } = revenueModel;
    const monthly = monthlyPrice * customers;
    const yearlyChurn = 1 - (churnRate / 100);
    const yearlyGrowth = 1 + (growthRate / 100);
    const yearly = monthly * 12 * Math.pow(yearlyChurn, 12) * Math.pow(yearlyGrowth, 12) * 0.85;
    const projectedYear2 = yearly * Math.pow(yearlyGrowth, 12) * 1.15;
    setRevenueResult({ monthly, yearly: Math.round(yearly), projectedYear2: Math.round(projectedYear2) });
  };

  const calculateAffiliateROI = () => {
    const { traffic, conversionRate, averageCommission } = affiliateCalc;
    const conversions = (traffic * conversionRate) / 100;
    const monthly = conversions * averageCommission;
    const yearly = monthly * 12;
    const roi = ((monthly - 500) / 500) * 100;
    setAffiliateResult({ monthly: Math.round(monthly), yearly: Math.round(yearly), roi: Math.round(roi) });
  };

  const filteredNiches = nicheData.filter((niche) => {
    const matchesCompetition = nicheFilters.competition === "all" || niche.competition.toLowerCase() === nicheFilters.competition;
    const matchesTrending = !nicheFilters.trending || niche.trending;
    return matchesCompetition && matchesTrending;
  });

  const copyDemoLink = () => {
    navigator.clipboard.writeText(window.location.href + "?demo=true");
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const shareRevenueResult = () => {
    if (!revenueResult) return;
    const shareText = `Revenue Calculator Results:\n` +
      `Business Model: ${revenueModel.type}\n` +
      `Monthly: $${revenueResult.monthly.toLocaleString()}\n` +
      `Year 1: $${revenueResult.yearly.toLocaleString()}\n` +
      `Year 2: $${revenueResult.projectedYear2.toLocaleString()}\n\n` +
      `Calculate yours: ${window.location.origin}/services`;
    navigator.clipboard.writeText(shareText);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const shareAffiliateResult = () => {
    if (!affiliateResult) return;
    const shareText = `Affiliate ROI Calculator Results:\n` +
      `Monthly Traffic: ${affiliateCalc.traffic.toLocaleString()}\n` +
      `Monthly Earnings: $${affiliateResult.monthly.toLocaleString()}\n` +
      `Yearly Earnings: $${affiliateResult.yearly.toLocaleString()}\n` +
      `ROI: ${affiliateResult.roi}%\n\n` +
      `Calculate yours: ${window.location.origin}/services`;
    navigator.clipboard.writeText(shareText);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  useEffect(() => {
    const previousTitle = document.title;
    const metaDescription = document.querySelector('meta[name="description"]');
    const previousDescription = metaDescription?.getAttribute("content") || "";
    
    document.title = "StevRay StealthForge - Premium Automated Business Solutions";
    
    if (metaDescription) {
      metaDescription.setAttribute("content", "Discover premium automated business solutions including content networks, SaaS tools, digital assets, e-commerce, and API services. Start growing your business on autopilot today.");
    }

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    };

    const existingFaqScript = document.getElementById("faq-schema");
    if (existingFaqScript) {
      existingFaqScript.remove();
    }

    const script = document.createElement("script");
    script.id = "faq-schema";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(faqSchema);
    document.head.appendChild(script);

    return () => {
      document.title = previousTitle;
      if (metaDescription) {
        metaDescription.setAttribute("content", previousDescription);
      }
      const scriptToRemove = document.getElementById("faq-schema");
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, []);

  const filteredServices = services.filter((service) => {
    const matchesCategory = activeCategory === "all" || service.category === activeCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img 
                src={logoImage} 
                alt="StevRay StealthForge" 
                className="w-10 h-10 rounded-lg object-cover"
              />
              <span className="font-semibold text-lg hidden sm:block">StevRay StealthForge</span>
              <a 
                href="https://stats.uptimerobot.com/stevray-stealthforge" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`hidden lg:flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium transition-colors ${
                  healthStatus?.status === "healthy" 
                    ? "bg-green-500/10 text-green-600 hover:bg-green-500/20" 
                    : healthStatus 
                      ? "bg-yellow-500/10 text-yellow-600 hover:bg-yellow-500/20"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
                data-testid="link-uptime-status"
              >
                <span className={`w-2 h-2 rounded-full ${
                  healthStatus?.status === "healthy" 
                    ? "bg-green-500 animate-pulse" 
                    : healthStatus 
                      ? "bg-yellow-500 animate-pulse"
                      : "bg-muted-foreground"
                }`} />
                {healthStatus?.status === "healthy" 
                  ? "All Systems Operational" 
                  : healthStatus 
                    ? "Degraded Performance"
                    : "Checking Status..."}
              </a>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-services">Services</a>
              <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-how-it-works">How It Works</a>
              <a href="#payment" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-payment">Payment</a>
              <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-testimonials">Reviews</a>
              <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-faq">FAQ</a>
            </nav>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="gap-2" data-testid="button-support">
                <Headphones className="w-4 h-4" />
                <span className="hidden sm:inline">Support</span>
              </Button>
              <Button 
                size="sm" 
                className="gap-2" 
                onClick={() => document.getElementById('payment')?.scrollIntoView({ behavior: 'smooth' })}
                data-testid="button-get-started"
              >
                <Sparkles className="w-4 h-4" />
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <section className="py-16 text-center space-y-6">
          <Badge variant="secondary" className="gap-1">
            <Sparkles className="w-3 h-3" />
            Trusted by 10,000+ customers worldwide
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight" data-testid="text-hero-title">
            Automated Business Solutions
            <br />
            <span className="text-primary">Built for Success</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover premium tools, services, and resources designed to help you 
            build and scale your business on autopilot.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>24/7 Automation</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Instant Access</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>30-Day Guarantee</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>Secure Payments</span>
            </div>
          </div>
        </section>

        <section id="services" className="py-12 space-y-8">
          <Tabs defaultValue="browse" className="space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <TabsList className="grid grid-cols-5 w-full sm:w-auto">
                <TabsTrigger value="browse" className="gap-2" data-testid="tab-browse">
                  <LayoutGrid className="w-4 h-4" />
                  <span className="hidden sm:inline">Browse</span>
                </TabsTrigger>
                <TabsTrigger value="popular" className="gap-2" data-testid="tab-popular">
                  <Star className="w-4 h-4" />
                  <span className="hidden sm:inline">Popular</span>
                </TabsTrigger>
                <TabsTrigger value="tools" className="gap-2" data-testid="tab-tools">
                  <Calculator className="w-4 h-4" />
                  <span className="hidden sm:inline">Free Tools</span>
                </TabsTrigger>
                <TabsTrigger value="demo" className="gap-2" data-testid="tab-demo">
                  <Play className="w-4 h-4" />
                  <span className="hidden sm:inline">Demo</span>
                </TabsTrigger>
                <TabsTrigger value="pricing" className="gap-2" data-testid="tab-pricing">
                  <CreditCard className="w-4 h-4" />
                  <span className="hidden sm:inline">Pricing</span>
                </TabsTrigger>
              </TabsList>
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-md border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  data-testid="input-search"
                />
              </div>
            </div>

            <TabsContent value="browse" className="space-y-6">
              <div className="flex flex-wrap gap-2">
                {Object.entries(serviceCategories).map(([key, category]) => (
                  <Button
                    key={key}
                    variant={activeCategory === key ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveCategory(key)}
                    className="gap-2"
                    data-testid={`button-category-${key}`}
                  >
                    <category.icon className="w-4 h-4" />
                    {category.label}
                  </Button>
                ))}
              </div>
              
              {activeCategory !== "all" && (
                <p className="text-muted-foreground">
                  {serviceCategories[activeCategory as keyof typeof serviceCategories].description}
                </p>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredServices.map((service) => (
                  <Card 
                    key={service.id} 
                    className="hover-elevate transition-all relative"
                    data-testid={`card-service-${service.id}`}
                  >
                    {service.popular && (
                      <Badge className="absolute -top-2 -right-2 gap-1">
                        <Star className="w-3 h-3" />
                        Popular
                      </Badge>
                    )}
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
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          className="flex-1"
                          data-testid={`button-learn-more-${service.id}`}
                        >
                          Details
                        </Button>
                        <Button 
                          className="flex-1 gap-1"
                          onClick={() => document.getElementById('payment')?.scrollIntoView({ behavior: 'smooth' })}
                          data-testid={`button-buy-${service.id}`}
                        >
                          Buy Now
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredServices.length === 0 && (
                <div className="text-center py-12">
                  <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No services found matching your criteria.</p>
                  <Button 
                    variant="ghost" 
                    onClick={() => { setActiveCategory("all"); setSearchQuery(""); }}
                    className="text-primary underline-offset-4 hover:underline"
                    data-testid="button-clear-filters"
                  >
                    Clear filters
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="popular" className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-semibold">Most Popular Services</h2>
                <p className="text-muted-foreground">Our top-rated services chosen by customers like you</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.filter(s => s.popular).map((service) => (
                  <Card 
                    key={service.id} 
                    className="hover-elevate transition-all border-2 border-primary/20"
                    data-testid={`card-popular-${service.id}`}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-md ${service.color} text-white`}>
                          <service.icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1 space-y-1">
                          <CardTitle className="text-lg">{service.name}</CardTitle>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              {service.pricing}
                            </Badge>
                            <div className="flex items-center gap-0.5">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">
                        {service.description}
                      </p>
                      <ul className="space-y-1">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button 
                        className="w-full gap-2" 
                        onClick={() => document.getElementById('payment')?.scrollIntoView({ behavior: 'smooth' })}
                        data-testid={`button-get-${service.id}`}
                      >
                        Get Started
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="pricing" className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-semibold">Simple, Transparent Pricing</h2>
                <p className="text-muted-foreground">No hidden fees. Cancel anytime.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4 font-medium">Service</th>
                      <th className="text-left p-4 font-medium">Category</th>
                      <th className="text-left p-4 font-medium">Starting Price</th>
                      <th className="text-left p-4 font-medium">Features</th>
                      <th className="text-right p-4 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {services.map((service) => (
                      <tr key={service.id} className="border-b hover:bg-muted/50" data-testid={`row-pricing-${service.id}`}>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-md ${service.color} text-white`}>
                              <service.icon className="w-4 h-4" />
                            </div>
                            <span className="font-medium">{service.name}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge variant="secondary" className="capitalize">
                            {serviceCategories[service.category as keyof typeof serviceCategories]?.label || service.category}
                          </Badge>
                        </td>
                        <td className="p-4 font-semibold">{service.pricing}</td>
                        <td className="p-4">
                          <div className="flex flex-wrap gap-1">
                            {service.features.slice(0, 2).map((f) => (
                              <Badge key={f} variant="outline" className="text-xs">{f}</Badge>
                            ))}
                            {service.features.length > 2 && (
                              <Badge variant="outline" className="text-xs">+{service.features.length - 2} more</Badge>
                            )}
                          </div>
                        </td>
                        <td className="p-4 text-right">
                          <Button 
                            size="sm" 
                            onClick={() => document.getElementById('payment')?.scrollIntoView({ behavior: 'smooth' })}
                            data-testid={`button-select-${service.id}`}
                          >
                            Select
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="tools" className="space-y-8">
              <div className="text-center space-y-2">
                <Badge variant="secondary" className="gap-1">
                  <Sparkles className="w-3 h-3" />
                  100% Free
                </Badge>
                <h2 className="text-2xl font-semibold">Free Business Tools</h2>
                <p className="text-muted-foreground">Calculate, plan, and optimize your business - no signup required</p>
              </div>

              <Tabs defaultValue="revenue" className="space-y-6">
                <TabsList className="grid grid-cols-3 w-full max-w-md mx-auto">
                  <TabsTrigger value="revenue" className="gap-2" data-testid="tool-revenue">
                    <DollarSign className="w-4 h-4" />
                    Revenue
                  </TabsTrigger>
                  <TabsTrigger value="niche" className="gap-2" data-testid="tool-niche">
                    <Compass className="w-4 h-4" />
                    Niche Finder
                  </TabsTrigger>
                  <TabsTrigger value="affiliate" className="gap-2" data-testid="tool-affiliate">
                    <Percent className="w-4 h-4" />
                    Affiliate ROI
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="revenue">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Calculator className="w-5 h-5 text-primary" />
                        Revenue Model Calculator
                      </CardTitle>
                      <CardDescription>
                        Estimate your potential revenue across different business models
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Business Model</label>
                            <select
                              value={revenueModel.type}
                              onChange={(e) => setRevenueModel({...revenueModel, type: e.target.value})}
                              className="w-full p-2 rounded-md border bg-background"
                              data-testid="select-model-type"
                            >
                              <option value="saas">SaaS / Subscription</option>
                              <option value="ecommerce">E-Commerce</option>
                              <option value="content">Content / Ads</option>
                              <option value="affiliate">Affiliate Marketing</option>
                              <option value="digital">Digital Products</option>
                            </select>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Monthly Price / Average Order ($)</label>
                            <input
                              type="number"
                              value={revenueModel.monthlyPrice}
                              onChange={(e) => setRevenueModel({...revenueModel, monthlyPrice: Number(e.target.value)})}
                              className="w-full p-2 rounded-md border bg-background"
                              data-testid="input-monthly-price"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Number of Customers / Orders per Month</label>
                            <input
                              type="number"
                              value={revenueModel.customers}
                              onChange={(e) => setRevenueModel({...revenueModel, customers: Number(e.target.value)})}
                              className="w-full p-2 rounded-md border bg-background"
                              data-testid="input-customers"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label className="text-sm font-medium">Monthly Churn Rate (%)</label>
                              <input
                                type="number"
                                value={revenueModel.churnRate}
                                onChange={(e) => setRevenueModel({...revenueModel, churnRate: Number(e.target.value)})}
                                className="w-full p-2 rounded-md border bg-background"
                                data-testid="input-churn"
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-medium">Monthly Growth (%)</label>
                              <input
                                type="number"
                                value={revenueModel.growthRate}
                                onChange={(e) => setRevenueModel({...revenueModel, growthRate: Number(e.target.value)})}
                                className="w-full p-2 rounded-md border bg-background"
                                data-testid="input-growth"
                              />
                            </div>
                          </div>
                          <Button onClick={calculateRevenue} className="w-full gap-2" data-testid="button-calculate-revenue">
                            <Calculator className="w-4 h-4" />
                            Calculate Revenue
                          </Button>
                        </div>
                        <div className="space-y-4">
                          {revenueResult ? (
                            <div className="space-y-4">
                              <Card className="bg-primary/5 border-primary/20">
                                <CardContent className="p-4 text-center">
                                  <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                                  <p className="text-3xl font-bold text-primary" data-testid="text-monthly-revenue">
                                    ${revenueResult.monthly.toLocaleString()}
                                  </p>
                                </CardContent>
                              </Card>
                              <Card className="bg-green-500/5 border-green-500/20">
                                <CardContent className="p-4 text-center">
                                  <p className="text-sm text-muted-foreground">Projected Year 1</p>
                                  <p className="text-3xl font-bold text-green-600" data-testid="text-yearly-revenue">
                                    ${revenueResult.yearly.toLocaleString()}
                                  </p>
                                </CardContent>
                              </Card>
                              <Card className="bg-blue-500/5 border-blue-500/20">
                                <CardContent className="p-4 text-center">
                                  <p className="text-sm text-muted-foreground">Projected Year 2</p>
                                  <p className="text-3xl font-bold text-blue-600" data-testid="text-year2-revenue">
                                    ${revenueResult.projectedYear2.toLocaleString()}
                                  </p>
                                </CardContent>
                              </Card>
                              <Button variant="outline" className="w-full gap-2" onClick={shareRevenueResult} data-testid="button-share-result">
                                {copiedLink ? <CheckCircle className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                                {copiedLink ? "Results Copied!" : "Share Results"}
                              </Button>
                            </div>
                          ) : (
                            <div className="h-full flex items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
                              <div className="space-y-2">
                                <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto" />
                                <p className="text-muted-foreground">Enter your business metrics and click calculate to see projections</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="niche">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Compass className="w-5 h-5 text-primary" />
                        Niche Finder
                      </CardTitle>
                      <CardDescription>
                        Discover profitable niches based on competition level and market potential
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex flex-wrap gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Competition Level</label>
                          <select
                            value={nicheFilters.competition}
                            onChange={(e) => setNicheFilters({...nicheFilters, competition: e.target.value})}
                            className="p-2 rounded-md border bg-background"
                            data-testid="select-competition"
                          >
                            <option value="all">All Levels</option>
                            <option value="low">Low Competition</option>
                            <option value="medium">Medium Competition</option>
                            <option value="high">High Competition</option>
                          </select>
                        </div>
                        <div className="flex items-end gap-2">
                          <Button
                            variant={nicheFilters.trending ? "default" : "outline"}
                            onClick={() => setNicheFilters({...nicheFilters, trending: !nicheFilters.trending})}
                            className="gap-2"
                            data-testid="button-trending"
                          >
                            <TrendingUp className="w-4 h-4" />
                            Trending Only
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filteredNiches.map((niche) => (
                          <Card key={niche.niche} className="hover-elevate" data-testid={`card-niche-${niche.niche.toLowerCase().replace(/\s+/g, "-")}`}>
                            <CardContent className="p-4 space-y-3">
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="font-semibold">{niche.niche}</h3>
                                {niche.trending && (
                                  <Badge className="gap-1 bg-green-500">
                                    <TrendingUp className="w-3 h-3" />
                                    Trending
                                  </Badge>
                                )}
                              </div>
                              <div className="grid grid-cols-2 gap-2 text-sm">
                                <div>
                                  <p className="text-muted-foreground">Competition</p>
                                  <Badge variant={niche.competition === "Low" ? "secondary" : niche.competition === "Medium" ? "outline" : "destructive"}>
                                    {niche.competition}
                                  </Badge>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Potential</p>
                                  <p className="font-semibold text-green-600">{niche.potential}</p>
                                </div>
                              </div>
                              <div className="space-y-1">
                                <div className="flex justify-between text-sm">
                                  <span className="text-muted-foreground">Difficulty Score</span>
                                  <span>{niche.difficulty}/10</span>
                                </div>
                                <div className="w-full bg-muted rounded-full h-2">
                                  <div
                                    className={`h-2 rounded-full ${niche.difficulty <= 4 ? "bg-green-500" : niche.difficulty <= 6 ? "bg-yellow-500" : "bg-red-500"}`}
                                    style={{ width: `${niche.difficulty * 10}%` }}
                                  />
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                      {filteredNiches.length === 0 && (
                        <div className="text-center py-8">
                          <Compass className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                          <p className="text-muted-foreground">No niches match your filters. Try adjusting the criteria.</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="affiliate">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Percent className="w-5 h-5 text-primary" />
                        Affiliate ROI Estimator
                      </CardTitle>
                      <CardDescription>
                        Calculate your potential affiliate marketing returns based on traffic and conversion rates
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Monthly Traffic (visitors)</label>
                            <input
                              type="number"
                              value={affiliateCalc.traffic}
                              onChange={(e) => setAffiliateCalc({...affiliateCalc, traffic: Number(e.target.value)})}
                              className="w-full p-2 rounded-md border bg-background"
                              data-testid="input-traffic"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Conversion Rate (%)</label>
                            <input
                              type="number"
                              step="0.1"
                              value={affiliateCalc.conversionRate}
                              onChange={(e) => setAffiliateCalc({...affiliateCalc, conversionRate: Number(e.target.value)})}
                              className="w-full p-2 rounded-md border bg-background"
                              data-testid="input-conversion"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Average Commission ($)</label>
                            <input
                              type="number"
                              value={affiliateCalc.averageCommission}
                              onChange={(e) => setAffiliateCalc({...affiliateCalc, averageCommission: Number(e.target.value)})}
                              className="w-full p-2 rounded-md border bg-background"
                              data-testid="input-commission"
                            />
                          </div>
                          <Button onClick={calculateAffiliateROI} className="w-full gap-2" data-testid="button-calculate-affiliate">
                            <Calculator className="w-4 h-4" />
                            Calculate ROI
                          </Button>
                        </div>
                        <div className="space-y-4">
                          {affiliateResult ? (
                            <div className="space-y-4">
                              <Card className="bg-primary/5 border-primary/20">
                                <CardContent className="p-4 text-center">
                                  <p className="text-sm text-muted-foreground">Monthly Earnings</p>
                                  <p className="text-3xl font-bold text-primary" data-testid="text-affiliate-monthly">
                                    ${affiliateResult.monthly.toLocaleString()}
                                  </p>
                                </CardContent>
                              </Card>
                              <Card className="bg-green-500/5 border-green-500/20">
                                <CardContent className="p-4 text-center">
                                  <p className="text-sm text-muted-foreground">Yearly Earnings</p>
                                  <p className="text-3xl font-bold text-green-600" data-testid="text-affiliate-yearly">
                                    ${affiliateResult.yearly.toLocaleString()}
                                  </p>
                                </CardContent>
                              </Card>
                              <Card className={`${affiliateResult.roi > 0 ? "bg-blue-500/5 border-blue-500/20" : "bg-red-500/5 border-red-500/20"}`}>
                                <CardContent className="p-4 text-center">
                                  <p className="text-sm text-muted-foreground">ROI (vs $500/mo ad spend)</p>
                                  <p className={`text-3xl font-bold ${affiliateResult.roi > 0 ? "text-blue-600" : "text-red-600"}`} data-testid="text-affiliate-roi">
                                    {affiliateResult.roi}%
                                  </p>
                                </CardContent>
                              </Card>
                              <Button variant="outline" className="w-full gap-2" onClick={shareAffiliateResult} data-testid="button-share-affiliate">
                                {copiedLink ? <CheckCircle className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                                {copiedLink ? "Results Copied!" : "Share Results"}
                              </Button>
                            </div>
                          ) : (
                            <div className="h-full flex items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
                              <div className="space-y-2">
                                <PieChart className="w-12 h-12 text-muted-foreground mx-auto" />
                                <p className="text-muted-foreground">Enter your affiliate metrics to calculate potential ROI</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </TabsContent>

            <TabsContent value="demo" className="space-y-8">
              <div className="text-center space-y-2">
                <Badge variant="secondary" className="gap-1">
                  <Eye className="w-3 h-3" />
                  Read-Only Demo
                </Badge>
                <h2 className="text-2xl font-semibold">Live Dashboard Demo</h2>
                <p className="text-muted-foreground">See how our platform looks with sample data - no login required</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="bg-gradient-to-br from-primary/10 to-primary/5">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-2xl font-bold" data-testid="demo-total-revenue">${demoStats.totalRevenue.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Total Revenue</p>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5">
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-green-600" data-testid="demo-growth">+{demoStats.monthlyGrowth}%</p>
                    <p className="text-sm text-muted-foreground">Monthly Growth</p>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5">
                  <CardContent className="p-4 text-center">
                    <Activity className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-blue-600" data-testid="demo-streams">{demoStats.activeStreams}</p>
                    <p className="text-sm text-muted-foreground">Revenue Streams</p>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-purple-500/10 to-purple-500/5">
                  <CardContent className="p-4 text-center">
                    <Zap className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-purple-600" data-testid="demo-automation">{demoStats.automationTasks}</p>
                    <p className="text-sm text-muted-foreground">Active Automations</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <BarChart3 className="w-5 h-5 text-primary" />
                      Revenue by Stream
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {demoStats.revenueStreams.map((stream) => (
                      <div key={stream.name} className="space-y-1" data-testid={`demo-stream-${stream.name.toLowerCase().replace(/\s+/g, "-")}`}>
                        <div className="flex justify-between text-sm">
                          <span>{stream.name}</span>
                          <span className="font-medium">${stream.revenue.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-muted rounded-full h-2">
                            <div
                              className="h-2 rounded-full bg-primary"
                              style={{ width: `${(stream.revenue / demoStats.revenueStreams[0].revenue) * 100}%` }}
                            />
                          </div>
                          <Badge variant="secondary" className="text-xs gap-1">
                            <TrendingUp className="w-3 h-3" />
                            +{stream.growth}%
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Activity className="w-5 h-5 text-primary" />
                      Recent Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {demoStats.recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-start gap-3" data-testid={`demo-activity-${index}`}>
                        <div className={`p-2 rounded-md ${
                          activity.type === "sale" ? "bg-green-500/10 text-green-500" :
                          activity.type === "payment" ? "bg-blue-500/10 text-blue-500" :
                          activity.type === "automation" ? "bg-purple-500/10 text-purple-500" :
                          activity.type === "va" ? "bg-orange-500/10 text-orange-500" :
                          "bg-muted text-muted-foreground"
                        }`}>
                          {activity.type === "sale" && <DollarSign className="w-4 h-4" />}
                          {activity.type === "payment" && <CreditCard className="w-4 h-4" />}
                          {activity.type === "automation" && <Zap className="w-4 h-4" />}
                          {activity.type === "va" && <Users className="w-4 h-4" />}
                          {activity.type === "backup" && <Database className="w-4 h-4" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm truncate">{activity.message}</p>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                        {activity.amount && (
                          <Badge variant="secondary" className="text-green-600">+${activity.amount}</Badge>
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="flex items-center justify-center gap-2">
                    <Rocket className="w-6 h-6 text-primary" />
                    <h3 className="text-lg font-semibold">Ready to build your own dashboard?</h3>
                  </div>
                  <p className="text-muted-foreground">
                    Start your journey to automated business income with our complete platform
                  </p>
                  <div className="flex flex-wrap justify-center gap-4">
                    <Button 
                      size="lg" 
                      className="gap-2"
                      onClick={() => document.getElementById('payment')?.scrollIntoView({ behavior: 'smooth' })}
                      data-testid="button-demo-get-started"
                    >
                      <Sparkles className="w-4 h-4" />
                      Get Started Now
                    </Button>
                    <Button variant="outline" size="lg" className="gap-2" onClick={copyDemoLink} data-testid="button-share-demo">
                      {copiedLink ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copiedLink ? "Link Copied!" : "Share Demo"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        <section id="how-it-works" className="py-16 space-y-8">
          <div className="text-center space-y-2">
            <Badge variant="secondary" className="gap-1">
              <BookOpen className="w-3 h-3" />
              Getting Started
            </Badge>
            <h2 className="text-3xl font-semibold">How It Works</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Get up and running in minutes with our simple 4-step process
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((step, index) => (
              <Card key={step.step} className="relative" data-testid={`card-step-${step.step}`}>
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                  {step.step}
                </div>
                <CardContent className="pt-8 pb-6 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-muted-foreground" />
                  </div>
                )}
              </Card>
            ))}
          </div>
        </section>

        <section id="payment" className="py-12 space-y-6">
          <div className="text-center space-y-2">
            <Badge variant="secondary" className="gap-1">
              <Shield className="w-3 h-3" />
              Secure Checkout
            </Badge>
            <h2 className="text-2xl font-semibold">Secure Payment Options</h2>
            <p className="text-muted-foreground">Fast, secure checkout with your preferred payment method</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <Card className="border-2 border-blue-200 dark:border-blue-900">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-4 rounded-md bg-blue-600 text-white">
                    <SiPaypal className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-lg">PayPal</p>
                    <p className="text-sm text-muted-foreground">
                      Secure checkout with PayPal account or guest payment
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Button 
                    className="w-full gap-2 bg-blue-600 hover:bg-blue-700"
                    onClick={() => window.open('https://www.paypal.com/checkoutnow', '_blank')}
                    data-testid="button-pay-paypal"
                  >
                    <SiPaypal className="w-5 h-5" />
                    Pay with PayPal
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    You'll be redirected to PayPal to complete your payment
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-2 border-gray-200 dark:border-gray-700">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-4 rounded-md bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-800">
                    <SiGooglepay className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-lg">Google Wallet</p>
                    <p className="text-sm text-muted-foreground">
                      Fast one-tap payments with saved cards
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Button 
                    className="w-full gap-2 bg-gray-800 hover:bg-gray-900 dark:bg-gray-100 dark:hover:bg-gray-200 dark:text-gray-900"
                    onClick={() => window.open('https://pay.google.com', '_blank')}
                    data-testid="button-pay-google"
                  >
                    <SiGooglepay className="w-5 h-5" />
                    Pay with Google
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    You'll be redirected to Google Pay to complete your payment
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground pt-4">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-500" />
              <span>256-bit SSL Encryption</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>PCI Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-green-500" />
              <span>Instant Confirmation</span>
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-16 space-y-8">
          <div className="text-center space-y-2">
            <Badge variant="secondary" className="gap-1">
              <MessageCircle className="w-3 h-3" />
              Customer Reviews
            </Badge>
            <h2 className="text-3xl font-semibold">What Our Customers Say</h2>
            <p className="text-muted-foreground">Join thousands of satisfied customers worldwide</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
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

          <div className="flex justify-center">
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

        <section id="faq" className="py-16 space-y-8">
          <div className="text-center space-y-2">
            <Badge variant="secondary" className="gap-1">
              <HelpCircle className="w-3 h-3" />
              FAQ
            </Badge>
            <h2 className="text-3xl font-semibold">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Everything you need to know before getting started</p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-2">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`} className="border rounded-md px-4" data-testid={`accordion-faq-${index}`}>
                  <AccordionTrigger className="text-left hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="text-center">
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <Button variant="outline" className="gap-2" data-testid="button-contact-support">
              <Headphones className="w-4 h-4" />
              Contact Support
            </Button>
          </div>
        </section>

        <section className="py-12">
          <Card className="bg-primary text-primary-foreground overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80" />
            <CardContent className="p-8 md:p-12 text-center space-y-6 relative z-10">
              <Sparkles className="w-12 h-12 mx-auto opacity-80" />
              <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
              <p className="text-primary-foreground/80 max-w-xl mx-auto text-lg">
                Join thousands of satisfied customers using our automated business solutions. 
                Start building your success story today.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="gap-2" 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  data-testid="button-cta-browse"
                >
                  Browse Services
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" 
                  onClick={() => document.getElementById('payment')?.scrollIntoView({ behavior: 'smooth' })}
                  data-testid="button-cta-contact"
                >
                  <CreditCard className="w-4 h-4" />
                  Pay Now
                </Button>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-4 text-sm text-primary-foreground/70">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  24/7 Automated
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Instant Access
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Secure & Private
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <footer className="border-t py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img 
                src={logoImage} 
                alt="StevRay StealthForge" 
                className="w-8 h-8 rounded-lg object-cover"
              />
              <span className="font-semibold">StevRay StealthForge</span>
            </div>
            <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact Support</a>
              <a href="#" className="hover:text-foreground transition-colors">Refund Policy</a>
              <a 
                href="https://stats.uptimerobot.com/stevray-stealthforge" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-foreground transition-colors flex items-center gap-1.5"
                data-testid="link-status-page"
              >
                <span className={`w-2 h-2 rounded-full ${
                  healthStatus?.status === "healthy" 
                    ? "bg-green-500" 
                    : healthStatus 
                      ? "bg-yellow-500"
                      : "bg-muted-foreground"
                }`} />
                System Status
              </a>
            </nav>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="w-4 h-4" />
                <span>Secure Payments</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground" data-testid="text-uptime">
                <Activity className={`w-4 h-4 ${
                  healthStatus?.status === "healthy" 
                    ? "text-green-500" 
                    : healthStatus 
                      ? "text-yellow-500" 
                      : "text-muted-foreground"
                }`} />
                <span>
                  {healthStatus?.uptimeFormatted 
                    ? `Up: ${healthStatus.uptimeFormatted}` 
                    : "Checking..."}
                </span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
