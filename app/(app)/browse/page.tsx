import { Navbar } from "@/app/modules/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge, Star, TrendingUp } from "lucide-react";

export default function BrowserPage() {
  const prompts = [
    {
      id: 1,
      title: "SEO Blog Post Generator",
      description: "Generate SEO-optimized blog posts with engaging content",
      category: "Writing",
      price: "₹299",
      rating: 4.8,
      sales: 1234,
      creator: "Sarah Johnson",
    },
    {
      id: 2,
      title: "Logo Design Assistant",
      description: "Create unique logo concepts with detailed descriptions",
      category: "Design",
      price: "₹499",
      rating: 4.9,
      sales: 856,
      creator: "Mike Chen",
    },
    {
      id: 3,
      title: "Python Code Optimizer",
      description: "Optimize and refactor Python code for better performance",
      category: "Coding",
      price: "₹399",
      rating: 4.7,
      sales: 632,
      creator: "Alex Kumar",
    },
    {
      id: 4,
      title: "Social Media Caption Writer",
      description:
        "Craft engaging captions for Instagram, Twitter, and LinkedIn",
      category: "Marketing",
      price: "₹199",
      rating: 4.6,
      sales: 2145,
      creator: "Emma Davis",
    },
    {
      id: 5,
      title: "Email Marketing Template",
      description: "Professional email templates for marketing campaigns",
      category: "Marketing",
      price: "₹349",
      rating: 4.8,
      sales: 987,
      creator: "David Lee",
    },
    {
      id: 6,
      title: "Story Plot Generator",
      description: "Generate creative story plots and character backgrounds",
      category: "Writing",
      price: "₹249",
      rating: 4.5,
      sales: 445,
      creator: "Lisa Park",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-16">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Browse Prompts
          </h1>
          <p className="text-lg text-muted-foreground">
            Discover high-quality AI prompts from top creators
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          <Button variant="default">All</Button>
          <Button variant="outline">Writing</Button>
          <Button variant="outline">Design</Button>
          <Button variant="outline">Coding</Button>
          <Button variant="outline">Marketing</Button>
        </div>

        {/* Prompts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {prompts.map((prompt, index) => (
            <Card
              key={prompt.id}
              className="card-glow hover:scale-105 transition-all duration-300 border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <Badge className="bg-primary/20 text-primary border-primary/30">
                    {prompt.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{prompt.rating}</span>
                  </div>
                </div>
                <CardTitle className="text-xl">{prompt.title}</CardTitle>
                <CardDescription>{prompt.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <TrendingUp className="w-4 h-4" />
                  <span>{prompt.sales} sales</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  by {prompt.creator}
                </p>
              </CardContent>
              <CardFooter className="flex items-center justify-between">
                <span className="text-2xl font-bold gradient-text">
                  {prompt.price}
                </span>
                <Button className="bg-gradient-to-r from-primary to-tertiary hover:opacity-90">
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
