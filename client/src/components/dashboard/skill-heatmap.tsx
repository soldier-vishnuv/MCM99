import { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

interface SkillHeatmapProps {
  userSkills?: Array<{
    id: string;
    proficiency: number;
    skill?: {
      name: string;
      category: string;
    };
  }>;
}

export default function SkillHeatmap({ userSkills }: SkillHeatmapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !userSkills || userSkills.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const width = rect.width;
    const height = rect.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 40;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Prepare data
    const skills = userSkills.slice(0, 6).map(us => ({
      label: us.skill?.name || 'Unknown',
      current: us.proficiency,
      target: Math.min(100, us.proficiency + 10) // Target slightly higher
    }));

    if (skills.length === 0) return;

    const angleStep = (2 * Math.PI) / skills.length;

    // Draw grid lines
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 5; i++) {
      const r = (radius * i) / 5;
      ctx.beginPath();
      ctx.arc(centerX, centerY, r, 0, 2 * Math.PI);
      ctx.stroke();
    }

    // Draw axes
    for (let i = 0; i < skills.length; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);
      
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(x, y);
      ctx.stroke();

      // Draw labels
      ctx.fillStyle = '#374151';
      ctx.font = '12px Inter, sans-serif';
      ctx.textAlign = 'center';
      const labelX = centerX + (radius + 20) * Math.cos(angle);
      const labelY = centerY + (radius + 20) * Math.sin(angle);
      ctx.fillText(skills[i].label, labelX, labelY);
    }

    // Draw current skills area
    ctx.beginPath();
    for (let i = 0; i < skills.length; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const value = skills[i].current / 100;
      const x = centerX + radius * value * Math.cos(angle);
      const y = centerY + radius * value * Math.sin(angle);
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(59, 130, 246, 0.2)';
    ctx.fill();
    ctx.strokeStyle = 'rgb(59, 130, 246)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw target skills area
    ctx.beginPath();
    for (let i = 0; i < skills.length; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const value = skills[i].target / 100;
      const x = centerX + radius * value * Math.cos(angle);
      const y = centerY + radius * value * Math.sin(angle);
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(34, 197, 94, 0.2)';
    ctx.fill();
    ctx.strokeStyle = 'rgb(34, 197, 94)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw points
    for (let i = 0; i < skills.length; i++) {
      const angle = i * angleStep - Math.PI / 2;
      
      // Current skill point
      const currentValue = skills[i].current / 100;
      const currentX = centerX + radius * currentValue * Math.cos(angle);
      const currentY = centerY + radius * currentValue * Math.sin(angle);
      
      ctx.beginPath();
      ctx.arc(currentX, currentY, 4, 0, 2 * Math.PI);
      ctx.fillStyle = 'rgb(59, 130, 246)';
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Target skill point
      const targetValue = skills[i].target / 100;
      const targetX = centerX + radius * targetValue * Math.cos(angle);
      const targetY = centerY + radius * targetValue * Math.sin(angle);
      
      ctx.beginPath();
      ctx.arc(targetX, targetY, 4, 0, 2 * Math.PI);
      ctx.fillStyle = 'rgb(34, 197, 94)';
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

  }, [userSkills]);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">Skill Assessment Heatmap</CardTitle>
          <Link href="/assessment">
            <Button variant="ghost" size="sm" data-testid="button-take-assessment">
              Take Assessment
            </Button>
          </Link>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="relative h-64">
          <canvas 
            ref={canvasRef} 
            className="w-full h-full"
            style={{ width: '100%', height: '100%' }}
          />
          
          {(!userSkills || userSkills.length === 0) && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <p>No skill data available</p>
                <p className="text-sm">Complete the assessment to see your skill heatmap</p>
              </div>
            </div>
          )}
        </div>
        
        {userSkills && userSkills.length > 0 && (
          <div className="flex justify-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span>Current Skills</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-secondary rounded-full"></div>
              <span>Target Skills</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
