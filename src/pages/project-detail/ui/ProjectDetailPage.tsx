/**
 * Page: Project Detail - Main Page Component
 * Comprehensive project detail view with permission-based editing
 */

'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Project, ProjectResource, ProjectExternalLink } from '@/entities/project';
import { 
  UpdateProjectInfoInput
} from '@/entities/project/model/schemas';
import { AddTeamMemberButton } from '@/features/project/assign-team-member';
import { ResourceDialog } from '@/features/project/manage-resource';
import { LinkDialog } from '@/features/project/manage-link';
import { ProjectInfoCard } from '@/widgets/project/project-info-card';
import { ProjectTeamWidget } from '@/widgets/project/project-team-widget';
import { ProjectActivityWidget } from '@/widgets/project/project-activity-widget';
import { ProjectManagementOverview } from '@/widgets/project/project-management-overview';
import { ProjectResourcesLinksWidget } from '@/widgets/project/project-resources-links-widget';
import { Button } from '@/shared/ui/button';
import { Skeleton } from '@/shared/ui/skeleton';
import { 
  ArrowLeft
} from 'lucide-react';

interface ProjectDetailPageProps {
  project: Project;
  canEdit: boolean;
  onRefetch?: () => void;
}

export function ProjectDetailPage({ 
  project, 
  canEdit,
  onRefetch 
}: ProjectDetailPageProps) {
  const router = useRouter();
  
  // Dialog states
  const [resourceDialogOpen, setResourceDialogOpen] = useState(false);
  const [linkDialogOpen, setLinkDialogOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<ProjectResource | undefined>();
  const [editingLink, setEditingLink] = useState<ProjectExternalLink | undefined>();

  // Update handlers
  const handleUpdateInfo = async (data: UpdateProjectInfoInput) => {
    try {
      // In production: await updateProject(project.id, data);
      console.log('Updating project info:', data);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // toast.success('Project information updated successfully');
      console.log('✓ Project information updated successfully');
      
      onRefetch?.();
    } catch (error) {
      // toast.error('Failed to update project information');
      console.error('✗ Failed to update project information:', error);
    }
  };

  const handleAddTeamMember = () => {
    // Callback after team member is added successfully
    onRefetch?.();
  };

  const handleAddResource = () => {
    setEditingResource(undefined);
    setResourceDialogOpen(true);
  };

  const handleEditResource = (resource: ProjectResource) => {
    setEditingResource(resource);
    setResourceDialogOpen(true);
  };

  const handleDeleteResource = async (resourceId: string) => {
    // TODO: Implement delete confirmation and API call
    console.log('Delete resource:', resourceId);
  };

  const handleSaveResource = async (data: Omit<ProjectResource, 'id' | 'uploadedAt' | 'uploadedBy' | 'uploadedById'>) => {
    try {
      console.log('Save resource:', data);
      // In production: await saveResourceAPI(project.id, data);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('✓ Resource saved successfully');
      onRefetch?.();
    } catch (error) {
      console.error('✗ Failed to save resource:', error);
      throw error;
    }
  };

  const handleAddLink = () => {
    setEditingLink(undefined);
    setLinkDialogOpen(true);
  };

  const handleEditLink = (link: ProjectExternalLink) => {
    setEditingLink(link);
    setLinkDialogOpen(true);
  };

  const handleDeleteLink = async (linkId: string) => {
    // TODO: Implement delete confirmation and API call
    console.log('Delete link:', linkId);
  };

  const handleSaveLink = async (data: Omit<ProjectExternalLink, 'id'>) => {
    try {
      console.log('Save link:', data);
      // In production: await saveLinkAPI(project.id, data);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('✓ Link saved successfully');
      onRefetch?.();
    } catch (error) {
      console.error('✗ Failed to save link:', error);
      throw error;
    }
  };

  const handleDownloadResource = (resource: ProjectResource) => {
    console.log('Download resource:', resource);
    // In production: Trigger file download
    window.open(resource.url, '_blank');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push('/projects')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Projects
          </Button>
          <div className="h-6 w-px bg-border" />
          <div>
            <h1 className="text-3xl font-bold">{project.name}</h1>
            <p className="text-muted-foreground mt-1">
              {project.department && `${project.department} • `}
              {project.owners?.length
                ? `Owned by ${project.owners.map((owner) => owner.name).join(', ')}`
                : `Led by ${project.supervisor || 'Unassigned'}`}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Removed dropdown menu - all edit actions now in unified form */}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Project Info */}
          <ProjectInfoCard 
            project={project} 
            canEdit={canEdit}
            onUpdate={handleUpdateInfo}
          />

          <ProjectManagementOverview projectId={project.id} />
          
          {/* Resources & Links Combined */}
          <ProjectResourcesLinksWidget
            projectId={project.id}
            resources={project.resources}
            links={project.externalLinks}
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
          {/* Team Members */}
          <ProjectTeamWidget 
            project={project}
            canManage={canEdit}
            onAddMember={handleAddTeamMember}
            addMemberButton={
              canEdit ? (
                <AddTeamMemberButton
                  projectId={project.id}
                  onSuccess={handleAddTeamMember}
                  variant="default"
                  size="sm"
                />
              ) : undefined
            }
          />

          {/* Activity */}
          <ProjectActivityWidget projectId={project.id} />
        </div>
      </div>

      {/* Dialogs */}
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

// Loading Skeleton
export function ProjectDetailPageSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-48" />
        </div>
        <Skeleton className="h-10 w-32" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Skeleton className="h-96" />
          <Skeleton className="h-64" />
        </div>
        <div className="space-y-6">
          <Skeleton className="h-64" />
          <Skeleton className="h-96" />
        </div>
      </div>
    </div>
  );
}
