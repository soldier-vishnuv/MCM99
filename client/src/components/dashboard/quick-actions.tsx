import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Search, GraduationCap } from "lucide-react";
import { Link } from "wouter";

export default function QuickActions() {
  const actions = [
    {
      icon: Brain,
      label: "Retake Assessment",
      href: "/assessment",
      color: "text-primary"
    },
    {
      icon: Search,
      label: "Explore New Careers",
      href: "/careers",
      color: "text-secondary"
    },
    {
      icon: GraduationCap,
      label: "View Progress",
      href: "/progress",
      color: "text-accent"
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.href} href={action.href}>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start gap-3 h-auto p-3"
                  data-testid={`quick-action-${action.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Icon className={`${action.color}`} />
                  <span className="text-sm font-medium text-foreground">{action.label}</span>
                </Button>
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
