/**
 * Page: Event Detail
 * Displays comprehensive event information with edit capabilities
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Event, EventType, EventResource, EventExternalLink } from '@/entities/event/model/types';
import { EventInfoWidget } from '@/widgets/event/event-info-widget';
import { EventParticipantsWidget } from '@/widgets/event/event-participants-widget';
import { EventResourcesLinksWidget } from '@/widgets/event/event-resources-links-widget';
import { EventActivityWidget } from '@/widgets/event/event-activity-widget';
import { EditEventDialog } from '@/features/event/edit-event';
import { ResourceDialog } from '@/features/event/manage-resource';
import { LinkDialog } from '@/features/event/manage-link';
import { AddParticipantButton } from '@/features/event/assign-participant';
import { Button } from '@/shared/ui/button';
import { ArrowLeft } from 'lucide-react';

interface EventDetailPageProps {
  event: Event;
  canEdit: boolean;
}

export function EventDetailPage({ event, canEdit }: EventDetailPageProps) {
  const router = useRouter();
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [resourceDialogOpen, setResourceDialogOpen] = useState(false);
  const [linkDialogOpen, setLinkDialogOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<EventResource | undefined>();
  const [editingLink, setEditingLink] = useState<EventExternalLink | undefined>();

  const handleEventUpdated = () => {
    console.log('Event updated successfully');
  };

  const handleAddParticipant = () => {
    // Callback after participant is added successfully
  };

  // Resource handlers
  const handleAddResource = () => {
    setEditingResource(undefined);
    setResourceDialogOpen(true);
  };

  const handleEditResource = (resource: EventResource) => {
    setEditingResource(resource);
    setResourceDialogOpen(true);
  };

  const handleDeleteResource = async (resourceId: string) => {
    console.log('Delete resource:', resourceId);
    // TODO: Implement delete confirmation and API call
  };

  const handleSaveResource = async (data: Omit<EventResource, 'id' | 'uploadedAt' | 'uploadedBy' | 'uploadedById'>) => {
    try {
      console.log('Save resource:', data);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('✓ Resource saved successfully');
    } catch (error) {
      console.error('✗ Failed to save resource:', error);
      throw error;
    }
  };

  const handleDownloadResource = (resource: EventResource) => {
    console.log('Download resource:', resource);
    window.open(resource.url, '_blank');
  };

  // Link handlers
  const handleAddLink = () => {
    setEditingLink(undefined);
    setLinkDialogOpen(true);
  };

  const handleEditLink = (link: EventExternalLink) => {
    setEditingLink(link);
    setLinkDialogOpen(true);
  };

  const handleDeleteLink = async (linkId: string) => {
    console.log('Delete link:', linkId);
    // TODO: Implement delete confirmation and API call
  };

  const handleSaveLink = async (data: Omit<EventExternalLink, 'id'>) => {
    try {
      console.log('Save link:', data);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('✓ Link saved successfully');
    } catch (error) {
      console.error('✗ Failed to save link:', error);
      throw error;
    }
  };

  // Check if event type supports participants
  const supportsParticipants = [
    EventType.TRAINING,
    EventType.MEETING,
    EventType.TEAM_BUILDING,
  ].includes(event.type);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push('/events')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Events
          </Button>
          <div className="h-6 w-px bg-border" />
          <div>
            <h1 className="text-3xl font-bold text-primary">{event.title}</h1>
            <p className="text-muted-foreground mt-1">
              {event.orgUnitName && `${event.orgUnitName} • `}
              Created by {event.createdByName}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Event Info */}
          <EventInfoWidget 
            event={event} 
            canEdit={canEdit}
            onEdit={() => setEditDialogOpen(true)}
          />
          
          {/* Resources & Links Combined */}
          <EventResourcesLinksWidget
            eventId={event.id}
            resources={event.resources}
            links={event.externalLinks}
            canManage={canEdit}
            onAddResource={handleAddResource}
            onEditResource={handleEditResource}
            onDeleteResource={handleDeleteResource}
            onAddLink={handleAddLink}
            onEditLink={handleEditLink}
            onDeleteLink={handleDeleteLink}
            onDownload={handleDownloadResource}
          />
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Participants - Only for applicable event types */}
          {supportsParticipants && (
            <EventParticipantsWidget 
              eventId={event.id}
              eventType={event.type}
              canManage={canEdit}
              addParticipantButton={
                canEdit ? (
                  <AddParticipantButton
                    eventId={event.id}
                    onSuccess={handleAddParticipant}
                    size="sm"
                  />
                ) : undefined
              }
            />
          )}

          {/* Activity */}
          <EventActivityWidget eventId={event.id} />
        </div>
      </div>

      {/* Dialogs */}
      <EditEventDialog
        event={event}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        onSuccess={handleEventUpdated}
      />

      <ResourceDialog
        open={resourceDialogOpen}
        onOpenChange={setResourceDialogOpen}
        resource={editingResource}
        onSave={handleSaveResource}
      />

      <LinkDialog
        open={linkDialogOpen}
        onOpenChange={setLinkDialogOpen}
        link={editingLink}
        onSave={handleSaveLink}
      />
    </div>
  );
}
