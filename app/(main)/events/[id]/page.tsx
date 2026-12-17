import { EventDetailPage } from '@/pages/event-detail';
import { 
  Event, 
  EventType, 
  EventStatus, 
  EventScope, 
  EventCreatorRole,
  EventResourceType, 
  EventExternalLinkType,
  EventResource,
  EventExternalLink
} from '@/entities/event/model/types';

// Mock resources
const MOCK_RESOURCES: EventResource[] = [
  {
    id: 'RES-001',
    name: 'Training Presentation.pptx',
    type: EventResourceType.PRESENTATION,
    url: '/files/training-presentation.pptx',
    size: 2500000,
    uploadedBy: 'Thomas Mueller',
    uploadedById: 'ADM-IT-001',
    uploadedAt: '2026-01-08T09:00:00Z',
    description: 'Main training slides for cybersecurity training',
  },
  {
    id: 'RES-002',
    name: 'Training Materials.pdf',
    type: EventResourceType.DOCUMENT,
    url: '/files/training-materials.pdf',
    size: 1200000,
    uploadedBy: 'Thomas Mueller',
    uploadedById: 'ADM-IT-001',
    uploadedAt: '2026-01-09T10:00:00Z',
    description: 'Supporting documentation and exercises',
  },
  {
    id: 'RES-003',
    name: 'Security Checklist.xlsx',
    type: EventResourceType.SPREADSHEET,
    url: '/files/security-checklist.xlsx',
    size: 850000,
    uploadedBy: 'Anna Schmidt',
    uploadedById: 'HR-001',
    uploadedAt: '2026-01-10T11:00:00Z',
    description: 'Security audit checklist for participants',
  },
];

// Mock links
const MOCK_LINKS: EventExternalLink[] = [
  {
    id: 'LINK-001',
    title: 'Training Room Virtual Link',
    url: 'https://meet.company.com/cybersecurity-training',
    type: EventExternalLinkType.MEETING,
    description: 'Backup virtual meeting room',
  },
  {
    id: 'LINK-002',
    title: 'Training Registration',
    url: 'https://forms.company.com/training-cybersecurity',
    type: EventExternalLinkType.REGISTRATION,
    description: 'Please confirm attendance',
  },
  {
    id: 'LINK-003',
    title: 'IT Department Slack',
    url: 'https://slack.com/channels/it-training',
    type: EventExternalLinkType.COMMUNICATION,
    description: 'Join for training discussions',
  },
];

// Mock events - Must match IDs from event-list page
const MOCK_EVENTS: Event[] = [
  {
    id: 'EVT-001',
    title: 'New Year Company Celebration',
    description: 'Join us for our annual New Year celebration! Food, drinks, and entertainment for all employees.',
    scope: EventScope.ORGANIZATION,
    organizationId: 'ORG-001',
    orgUnitId: null,
    orgUnitName: null,
    type: EventType.CELEBRATION,
    status: EventStatus.COMPLETED,
    startDate: '2026-01-01',
    endDate: '2026-01-01',
    startTime: '18:00',
    endTime: '22:00',
    isAllDay: false,
    timezone: 'Europe/Vienna',
    location: 'Main Conference Hall',
    isVirtual: false,
    meetingLink: null,
    createdBy: 'HR-001',
    createdByName: 'Anna Schmidt',
    createdByRole: EventCreatorRole.HR,
    attendeeCount: 120,
    isRecurring: false,
    recurrenceRule: null,
    cancelledAt: null,
    cancelledBy: null,
    cancellationReason: null,
    createdAt: '2025-12-15T10:00:00Z',
    updatedAt: '2025-12-15T10:00:00Z',
    resources: [],
    externalLinks: [],
  },
  {
    id: 'EVT-002',
    title: 'IT Department Team Building',
    description: 'Team building activities including outdoor games, problem-solving challenges, and team dinner.',
    scope: EventScope.ORG_UNIT,
    organizationId: 'ORG-001',
    orgUnitId: 'DEPT-IT',
    orgUnitName: 'IT Department',
    type: EventType.TEAM_BUILDING,
    status: EventStatus.SCHEDULED,
    startDate: '2026-01-25',
    endDate: '2026-01-25',
    startTime: '09:00',
    endTime: '17:00',
    isAllDay: false,
    timezone: 'Europe/Vienna',
    location: 'Outdoor Adventure Park, Vienna',
    isVirtual: false,
    meetingLink: null,
    createdBy: 'ADM-IT-001',
    createdByName: 'Thomas Mueller',
    createdByRole: EventCreatorRole.ADMIN,
    attendeeCount: 25,
    isRecurring: false,
    recurrenceRule: null,
    cancelledAt: null,
    cancelledBy: null,
    cancellationReason: null,
    createdAt: '2026-01-05T09:00:00Z',
    updatedAt: '2026-01-05T09:00:00Z',
    resources: [],
    externalLinks: [],
  },
  {
    id: 'EVT-003',
    title: 'Quarterly All-Hands Meeting',
    description: 'Q1 2026 company performance review, updates from leadership, and Q&A session.',
    scope: EventScope.ORGANIZATION,
    organizationId: 'ORG-001',
    orgUnitId: null,
    orgUnitName: null,
    type: EventType.TOWN_HALL,
    status: EventStatus.SCHEDULED,
    startDate: '2026-01-15',
    endDate: '2026-01-15',
    startTime: '14:00',
    endTime: '16:00',
    isAllDay: false,
    timezone: 'Europe/Vienna',
    location: null,
    isVirtual: true,
    meetingLink: 'https://meet.company.com/q1-townhall',
    createdBy: 'HR-001',
    createdByName: 'Anna Schmidt',
    createdByRole: EventCreatorRole.HR,
    attendeeCount: null,
    isRecurring: false,
    recurrenceRule: null,
    cancelledAt: null,
    cancelledBy: null,
    cancellationReason: null,
    createdAt: '2026-01-02T10:00:00Z',
    updatedAt: '2026-01-02T10:00:00Z',
    resources: [],
    externalLinks: [MOCK_LINKS[0]!],
  },
  {
    id: 'EVT-004',
    title: 'Cybersecurity Training - IT Department',
    description: 'Mandatory cybersecurity awareness training for IT department staff.',
    scope: EventScope.ORG_UNIT,
    organizationId: 'ORG-001',
    orgUnitId: 'DEPT-IT',
    orgUnitName: 'IT Department',
    type: EventType.TRAINING,
    status: EventStatus.SCHEDULED,
    startDate: '2026-01-20',
    endDate: '2026-01-20',
    startTime: '10:00',
    endTime: '12:00',
    isAllDay: false,
    timezone: 'Europe/Vienna',
    location: 'Training Room A',
    isVirtual: false,
    meetingLink: null,
    createdBy: 'ADM-IT-001',
    createdByName: 'Thomas Mueller',
    createdByRole: EventCreatorRole.ADMIN,
    attendeeCount: 25,
    isRecurring: false,
    recurrenceRule: null,
    cancelledAt: null,
    cancelledBy: null,
    cancellationReason: null,
    createdAt: '2026-01-03T11:00:00Z',
    updatedAt: '2026-01-03T11:00:00Z',
    resources: MOCK_RESOURCES,
    externalLinks: MOCK_LINKS,
  },
  {
    id: 'EVT-005',
    title: 'Annual Performance Review Kickoff',
    description: 'Introduction to the annual performance review process and timeline for all employees.',
    scope: EventScope.ORGANIZATION,
    organizationId: 'ORG-001',
    orgUnitId: null,
    orgUnitName: null,
    type: EventType.ANNOUNCEMENT,
    status: EventStatus.SCHEDULED,
    startDate: '2026-02-01',
    endDate: '2026-02-01',
    startTime: null,
    endTime: null,
    isAllDay: true,
    timezone: 'Europe/Vienna',
    location: null,
    isVirtual: true,
    meetingLink: 'https://meet.company.com/performance-review',
    createdBy: 'HR-001',
    createdByName: 'Anna Schmidt',
    createdByRole: EventCreatorRole.HR,
    attendeeCount: null,
    isRecurring: false,
    recurrenceRule: null,
    cancelledAt: null,
    cancelledBy: null,
    cancellationReason: null,
    createdAt: '2026-01-04T14:00:00Z',
    updatedAt: '2026-01-04T14:00:00Z',
    resources: [],
    externalLinks: [MOCK_LINKS[0]!],
  },
  {
    id: 'EVT-006',
    title: 'HR Department Monthly Sync',
    description: 'Monthly sync meeting for HR department members only.',
    scope: EventScope.ORG_UNIT,
    organizationId: 'ORG-001',
    orgUnitId: 'DEPT-HR',
    orgUnitName: 'HR Department',
    type: EventType.MEETING,
    status: EventStatus.SCHEDULED,
    startDate: '2026-01-18',
    endDate: '2026-01-18',
    startTime: '09:00',
    endTime: '10:00',
    isAllDay: false,
    timezone: 'Europe/Vienna',
    location: 'HR Office',
    isVirtual: false,
    meetingLink: null,
    createdBy: 'ADM-HR-001',
    createdByName: 'Maria Weber',
    createdByRole: EventCreatorRole.ADMIN,
    attendeeCount: 8,
    isRecurring: true,
    recurrenceRule: 'FREQ=MONTHLY;BYMONTHDAY=18',
    cancelledAt: null,
    cancelledBy: null,
    cancellationReason: null,
    createdAt: '2025-12-20T10:00:00Z',
    updatedAt: '2025-12-20T10:00:00Z',
    resources: [],
    externalLinks: [],
  },
];

interface EventDetailRouteProps {
  params: {
    id: string;
  };
}

export default async function EventDetailRoutePage({
  params,
}: EventDetailRouteProps) {
  const { id: eventId } = await params;

  // Mock user role - Replace with actual auth check
  const userRole = 'HR'; // or 'ADMIN' or 'EMPLOYEE'
  const canEdit = userRole === 'HR' || userRole === 'ADMIN';

  // Find the event from mock data - Replace with actual API call
  const event = MOCK_EVENTS.find((e) => e.id === eventId);

  if (!event) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-primary mb-2">Event Not Found</h2>
          <p className="text-muted-foreground">The event you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <EventDetailPage 
      event={event} 
      canEdit={canEdit}
    />
  );
}
