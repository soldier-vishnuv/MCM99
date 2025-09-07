import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, TrendingUp, Target, BookOpen, Trophy } from "lucide-react";

export default function ProgressPage() {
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-64" />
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
            Failed to load progress data. Please try again later.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const userSkills = dashboardData?.userSkills || [];
  const roadmaps = dashboardData?.roadmaps || [];
  const achievements = dashboardData?.achievements || [];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Your Progress</h1>
        <p className="text-muted-foreground">
          Track your learning journey and skill development
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skill Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Skill Development
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {userSkills.map((userSkill: any) => (
                <div key={userSkill.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">
                      {userSkill.skill?.name || "Unknown Skill"}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {userSkill.proficiency}%
                    </span>
                  </div>
                  <Progress value={userSkill.proficiency} className="h-2" />
                  <Badge 
                    variant={userSkill.proficiency >= 80 ? "default" : userSkill.proficiency >= 60 ? "secondary" : "outline"}
                    className="text-xs"
                  >
                    {userSkill.proficiency >= 80 ? "Expert" : userSkill.proficiency >= 60 ? "Intermediate" : "Beginner"}
                  </Badge>
                </div>
              ))}
              
              {userSkills.length === 0 && (
                <div className="text-center text-muted-foreground py-8">
                  <Target className="w-12 h-12 mx-auto mb-4" />
                  <p>No skills assessed yet. Take the assessment to see your progress.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Roadmap Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Learning Roadmaps
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {roadmaps.map((roadmap: any) => (
                <div key={roadmap.id} className="p-4 border border-border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-foreground">{roadmap.title}</h4>
                    <Badge variant="outline">{roadmap.progress}%</Badge>
                  </div>
                  <Progress value={roadmap.progress} className="mb-2" />
                  <div className="text-sm text-muted-foreground">
                    Phase {roadmap.currentPhase + 1} of {roadmap.phases?.length || 0}
                  </div>
                </div>
              ))}
              
              {roadmaps.length === 0 && (
                <div className="text-center text-muted-foreground py-8">
                  <BookOpen className="w-12 h-12 mx-auto mb-4" />
                  <p>No active roadmaps. Complete the assessment to get personalized roadmaps.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5" />
              Recent Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {achievements.slice(0, 6).map((achievement: any) => (
                <div key={achievement.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    achievement.color === 'text-primary' ? 'bg-primary/10' :
                    achievement.color === 'text-secondary' ? 'bg-secondary/10' :
                    achievement.color === 'text-accent' ? 'bg-accent/10' :
                    'bg-orange-100'
                  }`}>
                    <i className={`${achievement.icon} ${achievement.color} text-lg`}></i>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{achievement.title}</h4>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(achievement.earnedAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
              
              {achievements.length === 0 && (
                <div className="text-center text-muted-foreground py-8">
                  <Trophy className="w-12 h-12 mx-auto mb-4" />
                  <p>No achievements yet. Keep learning to unlock your first achievement!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Overall Progress Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Progress Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 border border-border rounded-lg">
                  <div className="text-2xl font-bold text-primary">{userSkills.length}</div>
                  <div className="text-sm text-muted-foreground">Skills Assessed</div>
                </div>
                <div className="text-center p-4 border border-border rounded-lg">
                  <div className="text-2xl font-bold text-secondary">{achievements.length}</div>
                  <div className="text-sm text-muted-foreground">Achievements</div>
                </div>
              </div>
              
              <div className="text-center p-4 border border-border rounded-lg">
                <div className="text-2xl font-bold text-accent">
                  {roadmaps[0]?.progress || 0}%
                </div>
                <div className="text-sm text-muted-foreground">Current Roadmap Progress</div>
              </div>
              
              <div className="text-center p-4 border border-border rounded-lg">
                <div className="text-2xl font-bold text-orange-500">
                  {dashboardData?.user?.streak || 0}
                </div>
                <div className="text-sm text-muted-foreground">Day Learning Streak</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
