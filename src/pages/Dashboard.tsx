import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Camera, History, Plus, Settings, Sparkles, TrendingUp, User, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useEffect } from "react";
import { toast } from "sonner";

const Dashboard = () => {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

  // Redirect to auth if not logged in
  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      toast.error("Failed to sign out");
    } else {
      toast.success("Signed out successfully");
      navigate("/");
    }
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-xl gradient-primary flex items-center justify-center animate-pulse">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render if no user
  if (!user) {
    return null;
  }

  // Get display name from user metadata or email
  const displayName = user.user_metadata?.display_name || user.email?.split('@')[0] || "User";

  // Mock data for demonstration
  const dailyGoal = 2000;
  const consumed = 1450;
  const percentageConsumed = (consumed / dailyGoal) * 100;

  const macros = {
    protein: { consumed: 85, goal: 150 },
    carbs: { consumed: 180, goal: 250 },
    fats: { consumed: 45, goal: 65 },
  };

  const recentMeals = [
    {
      id: 1,
      name: "Grilled Chicken Salad",
      calories: 450,
      time: "12:30 PM",
      type: "lunch",
    },
    {
      id: 2,
      name: "Greek Yogurt with Berries",
      calories: 250,
      time: "9:00 AM",
      type: "breakfast",
    },
    {
      id: 3,
      name: "Protein Shake",
      calories: 200,
      time: "3:30 PM",
      type: "snack",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Cal AI</span>
            </Link>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" title="History">
                <History className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" title="Settings">
                <Settings className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" title="Profile">
                <User className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={handleSignOut}
                title="Sign Out"
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Good afternoon, {displayName}!</h1>
          <p className="text-muted-foreground">Here's your nutrition summary for today</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Daily Summary Card */}
            <Card className="gradient-card border-0 shadow-soft">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Daily Summary</CardTitle>
                    <CardDescription>Track your calorie intake</CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">{consumed}</div>
                    <div className="text-sm text-muted-foreground">/ {dailyGoal} kcal</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Progress value={percentageConsumed} className="h-3" />
                <div className="text-sm text-muted-foreground text-center">
                  {dailyGoal - consumed} calories remaining
                </div>
              </CardContent>
            </Card>

            {/* Macros Card */}
            <Card className="gradient-card border-0 shadow-soft">
              <CardHeader>
                <CardTitle>Macronutrients</CardTitle>
                <CardDescription>Your daily macro breakdown</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {Object.entries(macros).map(([key, value]) => (
                  <div key={key} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium capitalize">{key}</span>
                      <span className="text-muted-foreground">
                        {value.consumed}g / {value.goal}g
                      </span>
                    </div>
                    <Progress 
                      value={(value.consumed / value.goal) * 100} 
                      className="h-2"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Meals */}
            <Card className="gradient-card border-0 shadow-soft">
              <CardHeader>
                <CardTitle>Recent Meals</CardTitle>
                <CardDescription>Your logged meals today</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentMeals.map((meal) => (
                  <div 
                    key={meal.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-smooth"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <span className="text-2xl">
                          {meal.type === 'breakfast' ? '🍳' : meal.type === 'lunch' ? '🥗' : '🥤'}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium">{meal.name}</div>
                        <div className="text-sm text-muted-foreground">{meal.time}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-primary">{meal.calories}</div>
                      <div className="text-xs text-muted-foreground">kcal</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="gradient-card border-0 shadow-soft">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="hero" className="w-full justify-start" size="lg">
                  <Camera className="w-5 h-5" />
                  Add Meal Photo
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Plus className="w-5 h-5" />
                  Manual Entry
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <History className="w-5 h-5" />
                  View History
                </Button>
              </CardContent>
            </Card>

            {/* Weekly Progress */}
            <Card className="gradient-card border-0 shadow-soft">
              <CardHeader>
                <CardTitle>This Week</CardTitle>
                <CardDescription>Your weekly average</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Avg Calories</span>
                  <span className="font-semibold">1,850</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Days Logged</span>
                  <span className="font-semibold">6/7</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Goal Achievement</span>
                  <span className="font-semibold text-primary">92%</span>
                </div>
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm text-primary">
                    <TrendingUp className="w-4 h-4" />
                    <span className="font-medium">Great progress this week!</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
