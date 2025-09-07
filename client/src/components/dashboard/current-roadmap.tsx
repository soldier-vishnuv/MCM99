import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock } from "lucide-react";

interface CurrentRoadmapProps {
  roadmaps?: Array<{
    id: string;
    title: string;
    phases?: Array<{
      id: string;
      title: string;
      completed: boolean;
    }>;
    currentPhase: number;
    progress: number;
  }>;
}

export default function CurrentRoadmap({ roadmaps }: CurrentRoadmapProps) {
  const currentRoadmap = roadmaps?.[0];

  if (!currentRoadmap) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Current Roadmap</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Clock className="w-12 h-12 mx-auto mb-4" />
            <p className="mb-4">No active roadmap</p>
            <Button size="sm" data-testid="button-create-roadmap">
              Create Roadmap
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Current Roadmap</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {currentRoadmap.phases?.slice(0, 3).map((phase, index) => (
            <div key={phase.id} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                phase.completed 
                  ? 'bg-secondary text-secondary-foreground'
                  : index === currentRoadmap.currentPhase
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted border-2 border-border'
              }`}>
                {phase.completed ? (
                  <CheckCircle className="w-4 h-4" />
                ) : index === currentRoadmap.currentPhase ? (
                  <div className="w-3 h-3 bg-primary-foreground rounded-full" />
                ) : (
                  <div className="w-3 h-3 bg-muted-foreground rounded-full" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{phase.title}</p>
                <p className="text-xs text-muted-foreground">
                  {phase.completed ? 'Completed' : index === currentRoadmap.currentPhase ? 'In Progress' : 'Upcoming'}
                </p>
              </div>
            </div>
          ))}
          
          <Button 
            className="w-full mt-4" 
            data-testid="button-continue-learning"
          >
            Continue Learning
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
