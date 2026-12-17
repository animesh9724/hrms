/**
 * Widget: Event Activity Widget
 * Displays recent event activities and changes
 */

'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Badge } from '@/shared/ui/badge';
import { 
  Activity,
  CheckCircle2,
  User,
  Clock,
  FileEdit,
  Calendar,
  Users
} from 'lucide-react';

interface ActivityItem {
  id: string;
  type: 'status_change' | 'details_update' | 'participant_added' | 'participant_removed' | 'resource_added' | 'link_added';
  description: string;
  user: string;
  timestamp: string;
}

interface EventActivityWidgetProps {
  eventId: string;
}

// Dummy activity data
const DUMMY_ACTIVITIES: ActivityItem[] = [
  {
    id: '1',
    type: 'participant_added',
    description: 'Added 5 new participants',
    user: 'Sarah HR',
    timestamp: '2 hours ago',
  },
  {
    id: '2',
    type: 'resource_added',
    description: 'Uploaded training materials',
    user: 'John Admin',
    timestamp: '5 hours ago',
  },
  {
    id: '3',
    type: 'details_update',
    description: 'Updated event description',
    user: 'Sarah HR',
    timestamp: '1 day ago',
  },
  {
    id: '4',
    type: 'link_added',
    description: 'Added meeting link',
    user: 'John Admin',
    timestamp: '2 days ago',
  },
  {
    id: '5',
    type: 'status_change',
    description: 'Status changed to Scheduled',
    user: 'Sarah HR',
    timestamp: '3 days ago',
  },
];

export const EventActivityWidget = ({ eventId }: EventActivityWidgetProps) => {
  const getActivityIcon = (type: ActivityItem['type']) => {
    const iconClass = "h-4 w-4";
    switch (type) {
      case 'status_change':
        return <CheckCircle2 className={iconClass} />;
      case 'details_update':
        return <FileEdit className={iconClass} />;
      case 'participant_added':
      case 'participant_removed':
        return <Users className={iconClass} />;
      case 'resource_added':
      case 'link_added':
        return <Activity className={iconClass} />;
      default:
        return <Calendar className={iconClass} />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {DUMMY_ACTIVITIES.map((activity) => (
            <div key={activity.id} className="flex gap-3">
              <div className="p-2 rounded-lg bg-primary/10 h-fit">
                {getActivityIcon(activity.type)}
              </div>
              <div className="flex-1 space-y-1">
                <div className="text-sm">{activity.description}</div>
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
      </CardContent>
    </Card>
  );
};
