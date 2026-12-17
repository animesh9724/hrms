/**
 * Widget: Event Participants
 * Displays and manages event participants/trainees
 */

'use client';

import { useState } from 'react';
import { EventType } from '@/entities/event/model/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Avatar } from '@/shared/ui/avatar';
import { Badge } from '@/shared/ui/badge';
import { ScrollArea } from '@/shared/ui/scroll-area';
import { Users, Mail, Briefcase } from 'lucide-react';

interface EventParticipantsWidgetProps {
  eventId: string;
  eventType: EventType;
  canManage: boolean;
  addParticipantButton?: React.ReactNode;
}

// Mock participants data
const MOCK_PARTICIPANTS = [
  {
    id: 'EMP-001',
    name: 'John Doe',
    position: 'Senior Developer',
    department: 'IT Department',
    email: 'john.doe@company.com',
  },
  {
    id: 'EMP-005',
    name: 'Sarah Connor',
    position: 'Frontend Developer',
    department: 'IT Department',
    email: 'sarah.connor@company.com',
  },
  {
    id: 'EMP-012',
    name: 'Michael Chen',
    position: 'Backend Developer',
    department: 'IT Department',
    email: 'michael.chen@company.com',
  },
];

export function EventParticipantsWidget({ 
  eventId, 
  eventType, 
  canManage,
  addParticipantButton
}: EventParticipantsWidgetProps) {
  const [participants] = useState(MOCK_PARTICIPANTS);

  const getParticipantLabel = () => {
    if (eventType === EventType.TRAINING) return 'Trainees';
    if (eventType === EventType.MEETING) return 'Attendees';
    return 'Participants';
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg flex items-center gap-2">
              <Users className="h-5 w-5" />
              {getParticipantLabel()}
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              {participants.length} {participants.length === 1 ? 'person' : 'people'}
            </p>
          </div>
          {canManage && addParticipantButton}
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-3">
            {participants.map((participant) => (
              <div
                key={participant.id}
                className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <Avatar className="h-10 w-10">
                  <div className="h-full w-full flex items-center justify-center bg-primary/10 text-primary font-semibold text-sm">
                    {participant.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .toUpperCase()}
                  </div>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm truncate">
                        {participant.name}
                      </p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                        <Briefcase className="h-3 w-3 flex-shrink-0" />
                        <span className="truncate">{participant.position}</span>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs flex-shrink-0">
                      {participant.id}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                    <Mail className="h-3 w-3 flex-shrink-0" />
                    <span className="truncate">{participant.email}</span>
                  </div>
                </div>
              </div>
            ))}

            {participants.length === 0 && (
              <div className="text-center py-8 text-sm text-muted-foreground">
                No {getParticipantLabel().toLowerCase()} added yet
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
