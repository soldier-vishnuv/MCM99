import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Menu, Bell, Flame } from "lucide-react";

export default function Header() {
  const { data: demoUser } = useQuery({
    queryKey: ["/api/demo-user"],
  });

  return (
    <header className="bg-card border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              Welcome back, <span className="text-primary">{demoUser?.name || "Student"}!</span>
            </h2>
            <p className="text-muted-foreground">Let's continue building your career path</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <Badge variant="secondary" className="gap-2">
            <Flame className="h-4 w-4" />
            {demoUser?.streak || 0} day streak
          </Badge>
          
          <div className="relative">
            <Button variant="ghost" size="icon" data-testid="button-notifications">
              <Bell className="h-5 w-5" />
            </Button>
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-destructive rounded-full flex items-center justify-center">
              <span className="text-xs text-destructive-foreground font-medium">3</span>
            </div>
          </div>
          
          <img 
            src={demoUser?.profileImage || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100"} 
            alt="User profile" 
            className="w-10 h-10 rounded-full object-cover border-2 border-border"
            data-testid="user-avatar"
          />
        </div>
      </div>
    </header>
  );
}
