import { Link, useLocation } from "react-router-dom";
import { Trees, Squirrel, Users, Calendar, UserCog } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Parks", href: "/parks", icon: Trees },
  { name: "Animals", href: "/animals", icon: Squirrel },
  { name: "Tourists", href: "/tourists", icon: Users },
  { name: "Bookings", href: "/bookings", icon: Calendar },
  { name: "Guides", href: "/guides", icon: UserCog },
];

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-safari-light to-muted">
      <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container flex h-16 items-center px-4">
          <Link to="/" className="flex items-center space-x-2 mr-8">
            <Trees className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Game Parks
            </span>
          </Link>
          <nav className="flex gap-1 flex-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname.startsWith(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="container py-8 px-4">{children}</main>
    </div>
  );
}
