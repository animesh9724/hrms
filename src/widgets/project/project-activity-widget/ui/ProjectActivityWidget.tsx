/**
 * Widget: Project Activity Widget
 * Displays recent project activities and changes
 */

'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Badge } from '@/shared/ui/badge';
import { 
  Activity,
  CheckCircle2,
  User,
  Clock,
  FileEdit
} from 'lucide-react';

interface ActivityItem {
  id: string;
  type: 'status_change' | 'progress_update' | 'team_change' | 'info_update';
  description: string;
  user: string;
  timestamp: string;
  field: string;
  change: string;
}

interface ProjectActivityWidgetProps {
  projectId: string;
}

// Dummy activity data
const DUMMY_ACTIVITIES: ActivityItem[] = [
  {
    id: '1',
    type: 'progress_update',
    description: 'Progress updated to 75%',
    user: 'John Smith',
    timestamp: '2 hours ago',
    field: 'Progress',
    change: 'Changed from 68% to 75%',
  },
  {
    id: '2',
    type: 'team_change',
    description: 'Added Sarah Johnson to team',
    user: 'Mike Davis',
    timestamp: '1 day ago',
    field: 'Team',
    change: 'Sarah Johnson added as Senior Developer',
  },
  {
    id: '3',
    type: 'status_change',
    description: 'Status changed to On Track',
    user: 'John Smith',
    timestamp: '2 days ago',
    field: 'Status',
    change: 'Changed from At Risk to On Track',
  },
  {
    id: '4',
    type: 'info_update',
    description: 'Updated project description',
    user: 'John Smith',
    timestamp: '3 days ago',
    field: 'Description',
    change: 'Project scope and objectives updated',
  },
];

export const ProjectActivityWidget = ({ projectId }: ProjectActivityWidgetProps) => {
  const getActivityIcon = (type: ActivityItem['type']) => {
    const iconClass = "h-4 w-4";
    switch (type) {
      case 'status_change':
        return <CheckCircle2 className={iconClass} />;
      case 'progress_update':
        return <Activity className={iconClass} />;
      case 'team_change':
        return <User className={iconClass} />;
      case 'info_update':
        return <FileEdit className={iconClass} />;
    }
  };

  return (
    <Card>
      <CardHeader className="border-b bg-muted/30">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="rounded-md bg-primary/10 p-2 text-primary">
              <Activity className="h-4 w-4" />
            </div>
            <CardTitle>Project Audit Trail</CardTitle>
          </div>
          <span className="text-sm text-muted-foreground">
            {DUMMY_ACTIVITIES.length} changes
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {DUMMY_ACTIVITIES.map((activity, index) => (
            <div
              key={activity.id}
              className="flex gap-3 rounded-md border p-3"
            >
              <div className="p-2 rounded-lg bg-primary/10 h-fit">
                {getActivityIcon(activity.type)}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <div className="text-sm font-medium">{activity.description}</div>
                  {index === 0 && (
                    <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                      Latest
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <Badge variant="secondary" className="text-xs">{activity.field}</Badge>
                  <span className="text-muted-foreground">{activity.change}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{activity.user}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {activity.timestamp}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {DUMMY_ACTIVITIES.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Activity className="h-12 w-12 text-muted-foreground/50 mb-3" />
            <div className="text-sm text-muted-foreground">
              No recent activity
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
