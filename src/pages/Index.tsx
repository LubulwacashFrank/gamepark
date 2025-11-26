import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { parksAPI, animalsAPI, touristsAPI, bookingsAPI, guidesAPI } from "@/services/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Trees, Squirrel, Users, Calendar, UserCog, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Index() {
  const [stats, setStats] = useState({
    parks: 0,
    animals: 0,
    tourists: 0,
    bookings: 0,
    guides: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [parks, animals, tourists, bookings, guides] = await Promise.all([
        parksAPI.getAll(),
        animalsAPI.getAll(),
        touristsAPI.getAll(),
        bookingsAPI.getAll(),
        guidesAPI.getAll(),
      ]);

      setStats({
        parks: parks.length || 0,
        animals: animals.length || 0,
        tourists: tourists.length || 0,
        bookings: bookings.length || 0,
        guides: guides.length || 0,
      });
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  };

  const statCards = [
    { title: "Parks", value: stats.parks, icon: Trees, href: "/parks", color: "text-primary" },
    { title: "Wildlife Species", value: stats.animals, icon: Squirrel, href: "/animals", color: "text-secondary" },
    { title: "Tourists", value: stats.tourists, icon: Users, href: "/tourists", color: "text-accent" },
    { title: "Bookings", value: stats.bookings, icon: Calendar, href: "/bookings", color: "text-primary" },
    { title: "Guides", value: stats.guides, icon: UserCog, href: "/guides", color: "text-secondary" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-safari-light to-muted">
      <div className="container py-12 px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Trees className="h-12 w-12 text-primary" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Game Parks Management
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive system for managing Uganda's national parks, wildlife, tourism, and conservation efforts
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <Link key={stat.title} to={stat.href}>
                <Card className="hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{stat.title}</span>
                      <Icon className={`h-8 w-8 ${stat.color}`} />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold text-foreground">{stat.value}</div>
                    <p className="text-sm text-muted-foreground mt-2">Total {stat.title.toLowerCase()}</p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Quick Actions
              </CardTitle>
              <CardDescription>Manage your park system efficiently</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link to="/parks">
                <Button variant="outline" className="w-full justify-start">
                  <Trees className="h-4 w-4 mr-2" />
                  Manage Parks
                </Button>
              </Link>
              <Link to="/bookings">
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  View Bookings
                </Button>
              </Link>
              <Link to="/animals">
                <Button variant="outline" className="w-full justify-start">
                  <Squirrel className="h-4 w-4 mr-2" />
                  Track Wildlife
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-accent/10 to-accent/5">
            <CardHeader>
              <CardTitle>System Features</CardTitle>
              <CardDescription>Complete management solution</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs text-primary">✓</span>
                  </div>
                  <span>Full CRUD operations for all entities</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs text-primary">✓</span>
                  </div>
                  <span>Real-time database synchronization</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs text-primary">✓</span>
                  </div>
                  <span>Booking management with status tracking</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs text-primary">✓</span>
                  </div>
                  <span>Wildlife population monitoring</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs text-primary">✓</span>
                  </div>
                  <span>Guide assignment and tracking</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
