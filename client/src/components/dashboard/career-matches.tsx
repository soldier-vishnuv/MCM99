import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code, BarChart3, Palette, Rocket } from "lucide-react";

interface CareerMatchesProps {
  careerMatches?: Array<{
    id: string;
    matchPercentage: number;
    career?: {
      id: string;
      title: string;
      description: string;
      icon: string;
      gradient: string;
    };
  }>;
}

const iconMap: Record<string, any> = {
  "fas fa-code": Code,
  "fas fa-chart-bar": BarChart3,
  "fas fa-palette": Palette,
  "fas fa-rocket": Rocket,
};

export default function CareerMatches({ careerMatches }: CareerMatchesProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">Top Career Matches</CardTitle>
          <Button variant="ghost" size="sm" data-testid="button-view-all-matches">
            View All
          </Button>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          {careerMatches?.slice(0, 3).map((match) => {
            const career = match.career;
            if (!career) return null;
            
            const IconComponent = iconMap[career.icon] || Code;
            
            return (
              <div 
                key={match.id} 
                className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                data-testid={`career-match-${career.id}`}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${career.gradient} rounded-lg flex items-center justify-center`}>
                  <IconComponent className="text-white text-lg" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">{career.title}</h4>
                  <p className="text-sm text-muted-foreground">{career.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-secondary">{match.matchPercentage}%</div>
                  <div className="text-xs text-muted-foreground">Match</div>
                </div>
              </div>
            );
          })}
          
          {(!careerMatches || careerMatches.length === 0) && (
            <div className="text-center py-8 text-muted-foreground">
              <Code className="w-12 h-12 mx-auto mb-4" />
              <p>No career matches yet. Complete the assessment to get personalized recommendations.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
