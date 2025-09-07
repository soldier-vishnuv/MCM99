import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, TrendingUp, DollarSign, Users } from "lucide-react";

export default function Careers() {
  const { data: careers, isLoading, error } = useQuery({
    queryKey: ["/api/careers"],
  });

  if (isLoading) {
    return (
      <div className="p-6 space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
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
            Failed to load careers. Please try again later.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Explore Careers</h1>
        <p className="text-muted-foreground">
          Discover different career paths and find the one that matches your interests and skills
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {careers?.map((career: any) => (
          <Card key={career.id} className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${career.gradient} rounded-lg flex items-center justify-center`}>
                  <i className={`${career.icon} text-white text-xl`}></i>
                </div>
                <div className="flex-1">
                  <CardTitle className="text-lg">{career.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{career.description}</p>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                {/* Required Skills */}
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-2">Required Skills:</h4>
                  <div className="flex flex-wrap gap-2">
                    {career.requiredSkills?.slice(0, 3).map((skill: string) => (
                      <Badge key={skill} variant="outline">{skill}</Badge>
                    ))}
                    {career.requiredSkills?.length > 3 && (
                      <Badge variant="outline">+{career.requiredSkills.length - 3} more</Badge>
                    )}
                  </div>
                </div>

                {/* Career Stats */}
                <div className="grid grid-cols-1 gap-3">
                  {career.averageSalary && (
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Avg. Salary:</span>
                      <span className="font-medium text-foreground">
                        ${career.averageSalary.toLocaleString()}
                      </span>
                    </div>
                  )}
                  
                  {career.growthRate && (
                    <div className="flex items-center gap-2 text-sm">
                      <TrendingUp className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Growth Rate:</span>
                      <span className="font-medium text-secondary">{career.growthRate}</span>
                    </div>
                  )}
                  
                  {career.demandScore && (
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Demand Score:</span>
                      <span className="font-medium text-foreground">{career.demandScore}/100</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2 mt-4">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    data-testid={`button-learn-more-${career.id}`}
                  >
                    Learn More
                  </Button>
                  <Button 
                    size="sm" 
                    className="flex-1"
                    data-testid={`button-get-roadmap-${career.id}`}
                  >
                    Get Roadmap
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {(!careers || careers.length === 0) && (
        <Card>
          <CardContent className="pt-6 text-center">
            <div className="text-muted-foreground">
              <h3 className="text-lg font-semibold mb-2">No careers available</h3>
              <p>Career information is currently being loaded.</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
