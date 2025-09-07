import { useQuery } from "@tanstack/react-query";
import StatsCards from "@/components/dashboard/stats-cards";
import CareerMatches from "@/components/dashboard/career-matches";
import SkillHeatmap from "@/components/dashboard/skill-heatmap";
import CurrentRoadmap from "@/components/dashboard/current-roadmap";
import SkillBadges from "@/components/dashboard/skill-badges";
import QuickActions from "@/components/dashboard/quick-actions";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

export default function Dashboard() {
  const { data: demoUser } = useQuery({
    queryKey: ["/api/demo-user"],
  });

  const { data: dashboardData, isLoading, error } = useQuery({
    queryKey: ["/api/users", demoUser?.id, "dashboard"],
    enabled: !!demoUser?.id,
  });

  if (isLoading) {
    return (
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-64" />
            <Skeleton className="h-64" />
          </div>
          <div className="space-y-6">
            <Skeleton className="h-48" />
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to load dashboard data. Please try again later.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Quick Stats Row */}
      <StatsCards stats={dashboardData?.stats} />
      
      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Career Matches Section */}
        <div className="lg:col-span-2 space-y-6">
          <CareerMatches careerMatches={dashboardData?.careerMatches} />
          <SkillHeatmap userSkills={dashboardData?.userSkills} />
        </div>
        
        {/* Sidebar Content */}
        <div className="space-y-6">
          <CurrentRoadmap roadmaps={dashboardData?.roadmaps} />
          <SkillBadges achievements={dashboardData?.achievements} />
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
