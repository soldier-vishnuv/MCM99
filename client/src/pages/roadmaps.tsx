import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, CheckCircle, Clock, BookOpen, Trophy } from "lucide-react";

export default function Roadmaps() {
  const { data: demoUser } = useQuery({
    queryKey: ["/api/demo-user"],
  });

  const { data: roadmaps, isLoading, error } = useQuery({
    queryKey: ["/api/users", demoUser?.id, "roadmaps"],
    enabled: !!demoUser?.id,
  });

  if (isLoading) {
    return (
      <div className="p-6 space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid gap-6">
          {[...Array(2)].map((_, i) => (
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
            Failed to load roadmaps. Please try again later.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Learning Roadmaps</h1>
        <p className="text-muted-foreground">
          Follow structured learning paths to achieve your career goals
        </p>
      </div>

      <div className="grid gap-6">
        {roadmaps?.map((roadmap: any) => (
          <Card key={roadmap.id} className="overflow-hidden">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">{roadmap.title}</CardTitle>
                <Badge variant={roadmap.progress > 70 ? "default" : "secondary"}>
                  {roadmap.progress}% Complete
                </Badge>
              </div>
              <Progress value={roadmap.progress} className="mt-2" />
            </CardHeader>
            
            <CardContent>
              <div className="space-y-6">
                {roadmap.phases?.map((phase: any, index: number) => (
                  <div 
                    key={phase.id} 
                    className={`border rounded-lg p-4 ${
                      index === roadmap.currentPhase 
                        ? 'border-primary bg-primary/5' 
                        : phase.completed 
                          ? 'border-secondary bg-secondary/5'
                          : 'border-border'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        phase.completed 
                          ? 'bg-secondary text-secondary-foreground'
                          : index === roadmap.currentPhase
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted border-2 border-border'
                      }`}>
                        {phase.completed ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : index === roadmap.currentPhase ? (
                          <div className="w-3 h-3 bg-primary-foreground rounded-full" />
                        ) : (
                          <div className="w-3 h-3 bg-muted-foreground rounded-full" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{phase.title}</h3>
                        <p className="text-sm text-muted-foreground">{phase.description}</p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {phase.duration}
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="mb-3">
                      <h4 className="text-sm font-medium text-foreground mb-2">Skills to develop:</h4>
                      <div className="flex flex-wrap gap-2">
                        {phase.skills?.map((skill: string) => (
                          <Badge key={skill} variant="outline">{skill}</Badge>
                        ))}
                      </div>
                    </div>

                    {/* Resources */}
                    <div className="mb-3">
                      <h4 className="text-sm font-medium text-foreground mb-2">Learning resources:</h4>
                      <div className="space-y-2">
                        {phase.resources?.slice(0, 2).map((resource: any, idx: number) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <BookOpen className="w-4 h-4 text-muted-foreground" />
                            <span className="text-foreground">{resource.title}</span>
                            <span className="text-muted-foreground">
                              ({resource.provider} • {resource.duration})
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Milestones */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-foreground mb-2">Milestones:</h4>
                      <div className="space-y-2">
                        {phase.milestones?.map((milestone: any, idx: number) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <Trophy className={`w-4 h-4 ${
                              milestone.completed ? 'text-secondary' : 'text-muted-foreground'
                            }`} />
                            <span className={milestone.completed ? 'line-through text-muted-foreground' : 'text-foreground'}>
                              {milestone.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {index === roadmap.currentPhase && (
                      <Button 
                        className="w-full"
                        data-testid={`button-continue-phase-${index}`}
                      >
                        Continue Learning
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}

        {(!roadmaps || roadmaps.length === 0) && (
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="text-muted-foreground mb-4">
                <BookOpen className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No roadmaps yet</h3>
                <p>Complete the career assessment to get personalized learning roadmaps.</p>
              </div>
              <Button 
                onClick={() => window.location.href = "/assessment"}
                data-testid="button-take-assessment"
              >
                Take Assessment
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
