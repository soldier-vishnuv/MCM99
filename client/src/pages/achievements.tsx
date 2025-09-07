import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Trophy, Star, Award, Target } from "lucide-react";

export default function Achievements() {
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
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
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
            Failed to load achievements. Please try again later.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const achievements = dashboardData?.achievements || [];
  const stats = dashboardData?.stats || {};

  const achievementCategories = {
    skill: { icon: Target, color: "text-primary", bgColor: "bg-primary/10" },
    assessment: { icon: Star, color: "text-accent", bgColor: "bg-accent/10" },
    milestone: { icon: Trophy, color: "text-orange-500", bgColor: "bg-orange-100" },
    default: { icon: Award, color: "text-secondary", bgColor: "bg-secondary/10" }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Achievements</h1>
        <p className="text-muted-foreground">
          Celebrate your learning milestones and accomplishments
        </p>
      </div>

      {/* Achievement Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="pt-6 text-center">
            <Trophy className="w-8 h-8 text-orange-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">{achievements.length}</div>
            <div className="text-sm text-muted-foreground">Total Achievements</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6 text-center">
            <Target className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {achievements.filter((a: any) => a.type === 'skill').length}
            </div>
            <div className="text-sm text-muted-foreground">Skill Badges</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6 text-center">
            <Star className="w-8 h-8 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {achievements.filter((a: any) => a.type === 'assessment').length}
            </div>
            <div className="text-sm text-muted-foreground">Assessment Rewards</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6 text-center">
            <Award className="w-8 h-8 text-secondary mx-auto mb-2" />
            <div className="text-2xl font-bold text-foreground">
              {achievements.filter((a: any) => a.type === 'milestone').length}
            </div>
            <div className="text-sm text-muted-foreground">Milestones</div>
          </CardContent>
        </Card>
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((achievement: any) => {
          const category = achievementCategories[achievement.type as keyof typeof achievementCategories] || achievementCategories.default;
          const IconComponent = category.icon;
          
          return (
            <Card key={achievement.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${category.bgColor}`}>
                    <IconComponent className={`w-6 h-6 ${category.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{achievement.title}</h3>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="capitalize">
                    {achievement.type}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {new Date(achievement.earnedAt).toLocaleDateString()}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {achievements.length === 0 && (
        <Card>
          <CardContent className="pt-6 text-center">
            <div className="text-muted-foreground">
              <Trophy className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No achievements yet</h3>
              <p className="mb-4">Start learning and complete assessments to unlock your first achievements!</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Upcoming Achievements */}
      {achievements.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Upcoming Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border border-dashed border-border rounded-lg text-center">
                <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Trophy className="w-6 h-6 text-muted-foreground" />
                </div>
                <h4 className="font-medium text-foreground mb-1">Roadmap Master</h4>
                <p className="text-sm text-muted-foreground mb-2">Complete your first learning roadmap</p>
                <div className="text-xs text-muted-foreground">
                  Progress: {stats.roadmapProgress || 0}%
                </div>
              </div>
              
              <div className="p-4 border border-dashed border-border rounded-lg text-center">
                <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Star className="w-6 h-6 text-muted-foreground" />
                </div>
                <h4 className="font-medium text-foreground mb-1">Skill Collector</h4>
                <p className="text-sm text-muted-foreground mb-2">Develop 5 different skills</p>
                <div className="text-xs text-muted-foreground">
                  Progress: {stats.skillsDeveloped || 0}/5
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
