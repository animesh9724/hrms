/**
 * Widget: Project Resources
 * Display and manage project files and resources
 */

'use client';

import { useMemo, useState } from 'react';
import { ProjectResource, ResourceType } from '@/entities/project/model/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { ScrollArea } from '@/shared/ui/scroll-area';
import { 
  Plus, 
  FileText, 
  Image as ImageIcon, 
  Video, 
  Link as LinkIcon,
  File,
  Sheet,
  Presentation,
  Download,
  ExternalLink,
  Search,
  Folder
} from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { format } from 'date-fns';

interface ProjectResourcesWidgetProps {
  projectId: string;
  resources?: ProjectResource[];
  canManage?: boolean;
  onAddResource?: () => void;
  onDownload?: (resource: ProjectResource) => void;
}

const RESOURCE_TYPE_CONFIG = {
  [ResourceType.DOCUMENT]: {
    icon: FileText,
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-100 dark:bg-blue-950',
  },
  [ResourceType.SPREADSHEET]: {
    icon: Sheet,
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-100 dark:bg-green-950',
  },
  [ResourceType.PRESENTATION]: {
    icon: Presentation,
    color: 'text-orange-600 dark:text-orange-400',
    bgColor: 'bg-orange-100 dark:bg-orange-950',
  },
  [ResourceType.IMAGE]: {
    icon: ImageIcon,
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-100 dark:bg-purple-950',
  },
  [ResourceType.VIDEO]: {
    icon: Video,
    color: 'text-red-600 dark:text-red-400',
    bgColor: 'bg-red-100 dark:bg-red-950',
  },
  [ResourceType.LINK]: {
    icon: LinkIcon,
    color: 'text-cyan-600 dark:text-cyan-400',
    bgColor: 'bg-cyan-100 dark:bg-cyan-950',
  },
  [ResourceType.OTHER]: {
    icon: File,
    color: 'text-muted-foreground',
    bgColor: 'bg-muted',
  },
};

function formatFileSize(bytes?: number): string {
  if (!bytes) return '';
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
}

export function ProjectResourcesWidget({
  resources = [],
  canManage = false,
  onAddResource,
  onDownload,
}: ProjectResourcesWidgetProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResources = useMemo(() => {
    if (!searchQuery) return resources;
    const query = searchQuery.toLowerCase();
    return resources.filter(
      (resource) =>
        resource.name.toLowerCase().includes(query) ||
        resource.description?.toLowerCase().includes(query) ||
        resource.uploadedBy?.toLowerCase().includes(query)
    );
  }, [resources, searchQuery]);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Resources & Files</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {resources.length} {resources.length === 1 ? 'file' : 'files'}
            </p>
          </div>
          {canManage && (
            <Button
              size="sm"
              variant="outline"
              onClick={onAddResource}
            >
              <Plus className="h-4 w-4 mr-2" />
              Upload
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {resources.length > 0 && (
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        )}

        {resources.length === 0 ? (
          <div className="text-center py-8">
            <Folder className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
            <p className="text-sm text-muted-foreground mb-1">No resources yet</p>
            <p className="text-xs text-muted-foreground">
              Upload files or add links to project resources
            </p>
            {canManage && (
              <Button
                size="sm"
                variant="outline"
                className="mt-4"
                onClick={onAddResource}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add First Resource
              </Button>
            )}
          </div>
        ) : filteredResources.length === 0 ? (
          <div className="text-center py-8">
            <Search className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
            <p className="text-sm text-muted-foreground">No resources match your search</p>
          </div>
        ) : (
          <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-2">
              {filteredResources.map((resource) => {
                const config = RESOURCE_TYPE_CONFIG[resource.type];
                const ResourceIcon = config.icon;

                return (
                  <div
                    key={resource.id}
                    className="p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors group"
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn("p-2 rounded-md flex-shrink-0", config.bgColor)}>
                        <ResourceIcon className={cn("h-4 w-4", config.color)} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h4 className="font-medium text-sm truncate">{resource.name}</h4>
                          <div className="flex items-center gap-1 flex-shrink-0">
                            {resource.type === ResourceType.LINK ? (
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-7 w-7 p-0"
                                asChild
                              >
                                <a 
                                  href={resource.url} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  aria-label={`Open ${resource.name}`}
                                >
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              </Button>
                            ) : (
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-7 w-7 p-0"
                                onClick={() => onDownload?.(resource)}
                              >
                                <Download className="h-3.5 w-3.5" />
                              </Button>
                            )}
                          </div>
                        </div>

                        {resource.description && (
                          <p className="text-xs text-muted-foreground mb-2 line-clamp-1">
                            {resource.description}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          {resource.size && (
                            <span>{formatFileSize(resource.size)}</span>
                          )}
                          {resource.uploadedBy && (
                            <>
                              {resource.size && <span>•</span>}
                              <span>{resource.uploadedBy}</span>
                            </>
                          )}
                          <span>•</span>
                          <span>{format(new Date(resource.uploadedAt), 'MMM d, yyyy')}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
