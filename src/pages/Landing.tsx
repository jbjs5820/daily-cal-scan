import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Camera, Sparkles, TrendingUp, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-food.jpg";
import featureCamera from "@/assets/feature-camera.png";
import featureAI from "@/assets/feature-ai.png";
import featureTracking from "@/assets/feature-tracking.png";

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Cal AI</span>
            </div>
            <Link to="/auth">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="text-sm font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary">
                  AI-Powered Nutrition Tracking
                </span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Snap, Scan,{" "}
                <span className="gradient-hero bg-clip-text text-transparent">
                  Know
                </span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Track your nutrition effortlessly with AI. Just take a photo of your meal and get instant calorie and macro insights.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/auth">
                  <Button variant="hero" size="lg" className="w-full sm:w-auto">
                    <Camera className="w-5 h-5" />
                    Start Tracking Free
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <Zap className="w-5 h-5" />
                  See How It Works
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-6">
                <div>
                  <div className="text-2xl font-bold text-primary">10K+</div>
                  <div className="text-sm text-muted-foreground">Active Users</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">50K+</div>
                  <div className="text-sm text-muted-foreground">Meals Analyzed</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">98%</div>
                  <div className="text-sm text-muted-foreground">Accuracy</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 gradient-primary opacity-20 blur-3xl rounded-full"></div>
              <img 
                src={heroImage} 
                alt="Healthy colorful food" 
                className="relative rounded-2xl shadow-lg w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Three Ways to Track
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the method that fits your lifestyle. All powered by advanced AI for accuracy you can trust.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 gradient-card border-0 shadow-soft hover:shadow-md transition-smooth">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <img src={featureCamera} alt="Camera icon" className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-semibold mb-2">📸 Photo Mode</h3>
              <p className="text-muted-foreground">
                Snap a pic of your meal. Our AI identifies food and calculates nutrition instantly.
              </p>
            </Card>

            <Card className="p-6 gradient-card border-0 shadow-soft hover:shadow-md transition-smooth">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <img src={featureAI} alt="AI icon" className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-semibold mb-2">✍️ Text/Voice Input</h3>
              <p className="text-muted-foreground">
                Simply type or speak what you ate. AI understands and logs it for you.
              </p>
            </Card>

            <Card className="p-6 gradient-card border-0 shadow-soft hover:shadow-md transition-smooth">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <img src={featureTracking} alt="Tracking icon" className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-semibold mb-2">📊 Smart Tracking</h3>
              <p className="text-muted-foreground">
                Get detailed breakdowns of calories, protein, carbs, and fats with visual insights.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Simple as 1-2-3
            </h2>
            <p className="text-lg text-muted-foreground">
              From meal to data in seconds
            </p>
          </div>

          <div className="space-y-8">
            {[
              {
                step: "01",
                title: "Capture Your Meal",
                description: "Take a photo, scan a barcode, or type what you're eating"
              },
              {
                step: "02",
                title: "AI Does the Work",
                description: "Our advanced AI analyzes your meal and calculates all nutritional values"
              },
              {
                step: "03",
                title: "Track Your Progress",
                description: "View your daily totals, trends, and reach your health goals"
              }
            ].map((item, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="w-16 h-16 rounded-xl gradient-primary flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                  {item.step}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-4xl">
          <Card className="p-12 gradient-card border-0 shadow-lg text-center">
            <TrendingUp className="w-16 h-16 mx-auto mb-6 text-primary" />
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Ready to Transform Your Nutrition Journey?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of users who are reaching their health goals with Cal AI. Start tracking today.
            </p>
            <Link to="/auth">
              <Button variant="hero" size="lg">
                <Camera className="w-5 h-5" />
                Get Started - It's Free
              </Button>
            </Link>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2025 Cal AI. Built with ❤️ for health-conscious people.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
