import { Card, CardContent } from "@/components/ui/card";
import { Target, TrendingUp, Map, Trophy } from "lucide-react";

interface StatsCardsProps {
  stats?: {
    careerMatches: number;
    skillsDeveloped: number;
    roadmapProgress: number;
    achievements: number;
  };
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: "Career Matches",
      value: stats?.careerMatches || 0,
      icon: Target,
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      title: "Skills Developed", 
      value: stats?.skillsDeveloped || 0,
      icon: TrendingUp,
      color: "text-secondary",
      bgColor: "bg-secondary/10"
    },
    {
      title: "Roadmap Progress",
      value: `${stats?.roadmapProgress || 0}%`,
      icon: Map,
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      title: "Achievements",
      value: stats?.achievements || 0,
      icon: Trophy,
      color: "text-orange-500",
      bgColor: "bg-orange-100"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.title}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 ${card.bgColor} rounded-lg flex items-center justify-center`}>
                  <Icon className={`${card.color} text-xl`} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{card.title}</p>
                  <p className="text-2xl font-bold text-foreground" data-testid={`stat-${card.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    {card.value}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
