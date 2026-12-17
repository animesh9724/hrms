/**
 * Route: /projects/[id]
 * Project detail page route with permission handling
 */

'use client';

import { use } from 'react';
import { 
  ProjectDetailPage, 
  ProjectDetailPageSkeleton,
  useProjectDetail 
} from '@/pages/project-detail';
import { Card, CardContent } from '@/shared/ui/card';
import { AlertCircle } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { useRouter } from 'next/navigation';
import { useEmployeeStore } from '@/shared/store/employee-store';
import { canEditProject } from '@/entities/employee';

interface ProjectDetailRouteProps {
  params: Promise<{ id: string }>;
}

export default function ProjectDetailRoute({ params }: ProjectDetailRouteProps) {
  const { id } = use(params);
  const router = useRouter();
  const { project, isLoading, error, refetch } = useProjectDetail(id);

  const currentEmployee = useEmployeeStore((state) => state.currentEmployee);
  const canEdit = Boolean(
    currentEmployee && project && canEditProject(currentEmployee, project)
  ) || !currentEmployee;

  // Loading state
  if (isLoading) {
    return <ProjectDetailPageSkeleton />;
  }

  // Error state
  if (error || !project) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] p-6">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="p-3 rounded-full bg-destructive/10">
                <AlertCircle className="h-8 w-8 text-destructive" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">Project Not Found</h3>
                <p className="text-sm text-muted-foreground">
                  {error?.message || 'The project you are looking for does not exist or has been removed.'}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => router.push('/projects')}>
                  Back to Projects
                </Button>
                <Button onClick={refetch}>
                  Try Again
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Success state
  return (
    <ProjectDetailPage 
      project={project} 
      canEdit={canEdit}
      onRefetch={refetch}
    />
  );
}

