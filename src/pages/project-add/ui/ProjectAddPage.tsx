/**
 * Page: Project Add - Project Add Page Component
 */

'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card';
import { Alert, AlertDescription } from '@/shared/ui/alert';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/shared/ui/breadcrumb';
import { ProjectForm, useCreateProject } from '@/features/project/create-project';
import { AlertCircle, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import type { CreateProjectRequest } from '@/features/project/create-project';
import { useEmployeeStore } from '@/shared/store/employee-store';
import { isAdmin } from '@/entities/employee';

export function ProjectAddPage() {
  const router = useRouter();
  const currentEmployee = useEmployeeStore((state) => state.currentEmployee);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const { createProject, isLoading, error } = useCreateProject({
    onSuccess: (projectId) => {
      setSuccessMessage('Project created successfully!');
      // Navigate after a short delay to show success message
      setTimeout(() => {
        router.push(`/projects/${projectId}`);
      }, 1500);
    },
  });

  const handleSubmit = async (data: CreateProjectRequest) => {
    await createProject(data);
  };

  const handleCancel = () => {
    router.push('/projects');
  };

  if (currentEmployee && !isAdmin(currentEmployee)) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Project creation restricted</CardTitle>
            <CardDescription>Only administrators can create projects and assign project owners.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push('/projects')}>Back to Projects</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb Navigation */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/projects">Projects</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Create New Project</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Back Button */}
      <div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.back()}
          className="mb-2"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>

      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Create New Project</h1>
        <p className="text-muted-foreground">
          Fill in the details below to create a new project in the system
        </p>
      </div>

      {/* Success Alert */}
      {successMessage && (
        <Alert className="border-green-500 bg-green-50 dark:bg-green-950">
          <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
          <AlertDescription className="text-green-800 dark:text-green-200">
            {successMessage}
          </AlertDescription>
        </Alert>
      )}

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {error.message}
          </AlertDescription>
        </Alert>
      )}

      {/* Project Form Card */}
      <Card>
        <CardHeader>
          <CardTitle>Project Information</CardTitle>
          <CardDescription>
            Enter the basic information for the new project. Fields marked with * are required.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProjectForm
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            isLoading={isLoading}
          />
        </CardContent>
      </Card>
    </div>
  );
}
