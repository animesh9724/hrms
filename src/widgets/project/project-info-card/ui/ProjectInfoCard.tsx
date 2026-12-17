/**
 * Widget: Project Info Card
 * Displays project information with edit capability
 */

'use client';

import { useState } from 'react';
import { Project } from '@/entities/project';
import { UpdateProjectInfoInput } from '@/entities/project/model/schemas';
import { ProjectDetailsView } from '@/features/project/view-project-details';
import { EditProjectInfoForm } from '@/features/project/edit-project-info';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { SquarePen } from 'lucide-react';

interface ProjectInfoCardProps {
  project: Project;
  canEdit: boolean;
  onUpdate?: (data: UpdateProjectInfoInput) => Promise<void>;
}

export const ProjectInfoCard = ({ 
  project, 
  canEdit,
  onUpdate 
}: ProjectInfoCardProps) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = async (data: UpdateProjectInfoInput) => {
    if (onUpdate) {
      await onUpdate(data);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Edit Project Details</CardTitle>
        </CardHeader>
        <CardContent>
          <EditProjectInfoForm
            project={project}
            onSave={handleSave}
            onCancel={() => setIsEditing(false)}
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <ProjectDetailsView
      project={project}
      headerAction={
        canEdit ? (
          <Button
            variant="default"
            size="sm"
            onClick={() => setIsEditing(true)}
            aria-label="Edit project details"
            title="Edit project details"
          >
            <SquarePen className="mr-2 h-4 w-4" />
            Edit
          </Button>
        ) : undefined
      }
    />
  );
};
