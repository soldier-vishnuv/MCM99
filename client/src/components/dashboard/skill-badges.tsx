import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Database, Brain, Trophy } from "lucide-react";

interface SkillBadgesProps {
  achievements?: Array<{
    id: string;
    title: string;
    icon: string;
    color: string;
    type: string;
  }>;
}

const iconMap: Record<string, any> = {
  "fas fa-code": Code,
  "fas fa-database": Database,
  "fas fa-brain": Brain,
  "fas fa-trophy": Trophy,
};

const colorMap: Record<string, { text: string; bg: string }> = {
  "text-primary": { text: "text-primary", bg: "bg-primary/10" },
  "text-secondary": { text: "text-secondary", bg: "bg-secondary/10" },
  "text-accent": { text: "text-accent", bg: "bg-accent/10" },
  "text-orange-500": { text: "text-orange-500", bg: "bg-orange-100" },
};

export default function SkillBadges({ achievements }: SkillBadgesProps) {
  const recentAchievements = achievements?.slice(0, 4) || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Recent Achievements</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {recentAchievements.map((achievement) => {
            const IconComponent = iconMap[achievement.icon] || Trophy;
            const colors = colorMap[achievement.color] || colorMap["text-primary"];
            
            return (
              <div 
                key={achievement.id}
                className={`skill-badge ${colors.bg} border border-opacity-20 rounded-lg p-3 text-center hover:shadow-md transition-all duration-200 cursor-pointer`}
                data-testid={`achievement-${achievement.id}`}
              >
                <IconComponent className={`${colors.text} text-lg mb-2 mx-auto`} />
                <p className={`text-xs font-medium ${colors.text}`}>{achievement.title}</p>
              </div>
            );
          })}
          
          {recentAchievements.length === 0 && (
            <div className="col-span-2 text-center py-8 text-muted-foreground">
              <Trophy className="w-12 h-12 mx-auto mb-4" />
              <p>No achievements yet</p>
              <p className="text-xs">Keep learning to unlock badges!</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
