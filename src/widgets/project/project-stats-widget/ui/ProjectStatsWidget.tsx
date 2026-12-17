/**
 * Widget: Project Stats Widget
 * Displays quick project statistics
 */

'use client';

import { Project } from '@/entities/project';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { 
  TrendingUp, 
  Users, 
  Calendar, 
  Target 
} from 'lucide-react';

interface ProjectStatsWidgetProps {
  project: Project;
}

export const ProjectStatsWidget = ({ project }: ProjectStatsWidgetProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Stats</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Progress Stat */}
        <div className="flex items-center justify-between p-3 border rounded-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <TrendingUp className="h-4 w-4 text-primary" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Completion</div>
              <div className="font-semibold">{project.progress}%</div>
            </div>
          </div>
        </div>

        {/* Team Size Stat */}
        <div className="flex items-center justify-between p-3 border rounded-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Users className="h-4 w-4 text-primary" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Team Size</div>
              <div className="font-semibold">{project.team} members</div>
            </div>
          </div>
        </div>

        {/* Deadline Stat */}
        <div className="flex items-center justify-between p-3 border rounded-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Calendar className="h-4 w-4 text-primary" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Deadline</div>
              <div className="font-semibold">{project.deadline}</div>
            </div>
          </div>
        </div>

        {/* Priority Stat */}
        {project.priority && (
          <div className="flex items-center justify-between p-3 border rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Target className="h-4 w-4 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Priority</div>
                <div className="font-semibold capitalize">{project.priority}</div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
