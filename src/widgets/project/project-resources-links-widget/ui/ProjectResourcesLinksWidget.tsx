/**
 * Widget: Project Resources & Links
 * Combined view for managing project files and external links
 */

'use client';

import { useMemo, useState } from 'react';
import { ProjectResource, ProjectExternalLink, ResourceType, ExternalLinkType } from '@/entities/project/model/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { ScrollArea } from '@/shared/ui/scroll-area';
import { Badge } from '@/shared/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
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
  Folder,
  Github,
  GitBranch,
  MessageSquare,
  Figma,
  Cloud,
  Activity,
  Pencil,
  Trash2
} from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { format } from 'date-fns';

interface ProjectResourcesLinksWidgetProps {
  projectId: string;
  resources?: ProjectResource[];
  links?: ProjectExternalLink[];
  canManage?: boolean;
  onAddResource?: () => void;
  onEditResource?: (resource: ProjectResource) => void;
  onDeleteResource?: (resourceId: string) => void;
  onAddLink?: () => void;
  onEditLink?: (link: ProjectExternalLink) => void;
  onDeleteLink?: (linkId: string) => void;
  onDownload?: (resource: ProjectResource) => void;
}

const RESOURCE_TYPE_CONFIG = {
  [ResourceType.DOCUMENT]: {
    icon: FileText,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  [ResourceType.SPREADSHEET]: {
    icon: Sheet,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  [ResourceType.PRESENTATION]: {
    icon: Presentation,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  [ResourceType.IMAGE]: {
    icon: ImageIcon,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  [ResourceType.VIDEO]: {
    icon: Video,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  [ResourceType.LINK]: {
    icon: LinkIcon,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  [ResourceType.OTHER]: {
    icon: File,
    color: 'text-muted-foreground',
    bgColor: 'bg-muted',
  },
};

const LINK_TYPE_CONFIG = {
  [ExternalLinkType.REPOSITORY]: {
    icon: Github,
    color: 'text-foreground',
  },
  [ExternalLinkType.ISSUE_TRACKER]: {
    icon: GitBranch,
    color: 'text-primary',
  },
  [ExternalLinkType.DOCUMENTATION]: {
    icon: FileText,
    color: 'text-primary',
  },
  [ExternalLinkType.COMMUNICATION]: {
    icon: MessageSquare,
    color: 'text-primary',
  },
  [ExternalLinkType.DESIGN]: {
    icon: Figma,
    color: 'text-primary',
  },
  [ExternalLinkType.DEPLOYMENT]: {
    icon: Cloud,
    color: 'text-primary',
  },
  [ExternalLinkType.MONITORING]: {
    icon: Activity,
    color: 'text-primary',
  },
  [ExternalLinkType.OTHER]: {
    icon: LinkIcon,
    color: 'text-muted-foreground',
  },
};

function formatFileSize(bytes?: number): string {
  if (!bytes) return '';
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
}

export function ProjectResourcesLinksWidget({
  resources = [],
  links = [],
  canManage = false,
  onAddResource,
  onEditResource,
  onDeleteResource,
  onAddLink,
  onEditLink,
  onDeleteLink,
  onDownload,
}: ProjectResourcesLinksWidgetProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('resources');

  const filteredResources = useMemo(() => {
    if (!searchQuery) return resources;
    const query = searchQuery.toLowerCase();
    return resources.filter(
      (resource) =>
        resource.name.toLowerCase().includes(query) ||
        resource.description?.toLowerCase().includes(query)
    );
  }, [resources, searchQuery]);

  const filteredLinks = useMemo(() => {
    if (!searchQuery) return links;
    const query = searchQuery.toLowerCase();
    return links.filter(
      (link) =>
        link.title.toLowerCase().includes(query) ||
        link.description?.toLowerCase().includes(query) ||
        link.url.toLowerCase().includes(query)
    );
  }, [links, searchQuery]);

  const totalCount = resources.length + links.length;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Resources & Links</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {totalCount} {totalCount === 1 ? 'item' : 'items'}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="resources">
              Files ({resources.length})
            </TabsTrigger>
            <TabsTrigger value="links">
              Links ({links.length})
            </TabsTrigger>
          </TabsList>

          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={`Search ${activeTab}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <TabsContent value="resources" className="mt-0">
            <div className="flex justify-end mb-3">
              {canManage && (
                <Button size="sm" onClick={onAddResource}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add File
                </Button>
              )}
            </div>

            {resources.length === 0 ? (
              <div className="text-center py-8">
                <Folder className="h-10 w-10 mx-auto text-muted-foreground/50 mb-2" />
                <p className="text-sm text-muted-foreground">No files yet</p>
              </div>
            ) : filteredResources.length === 0 ? (
              <div className="text-center py-8">
                <Search className="h-10 w-10 mx-auto text-muted-foreground/50 mb-2" />
                <p className="text-sm text-muted-foreground">No files match your search</p>
              </div>
            ) : (
              <ScrollArea className="h-[400px] pr-3">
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
                              <div className="flex-1 min-w-0">
                                <h4 className="font-medium text-sm truncate">{resource.name}</h4>
                                {resource.description && (
                                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                    {resource.description}
                                  </p>
                                )}
                              </div>
                              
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
                                    aria-label={`Download ${resource.name}`}
                                  >
                                    <Download className="h-3.5 w-3.5" />
                                  </Button>
                                )}
                                {canManage && (
                                  <>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100"
                                      onClick={() => onEditResource?.(resource)}
                                      aria-label={`Edit ${resource.name}`}
                                    >
                                      <Pencil className="h-3.5 w-3.5" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 text-destructive hover:text-destructive"
                                      onClick={() => onDeleteResource?.(resource.id)}
                                      aria-label={`Delete ${resource.name}`}
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </Button>
                                  </>
                                )}
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mt-2">
                              {resource.size && (
                                <Badge variant="secondary" className="text-xs">
                                  {formatFileSize(resource.size)}
                                </Badge>
                              )}
                              {resource.uploadedBy && (
                                <span>{resource.uploadedBy}</span>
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
          </TabsContent>

          <TabsContent value="links" className="mt-0">
            <div className="flex justify-end mb-3">
              {canManage && (
                <Button size="sm" variant="outline" onClick={onAddLink}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Link
                </Button>
              )}
            </div>

            {links.length === 0 ? (
              <div className="text-center py-8">
                <LinkIcon className="h-10 w-10 mx-auto text-muted-foreground/50 mb-2" />
                <p className="text-sm text-muted-foreground">No external links yet</p>
              </div>
            ) : filteredLinks.length === 0 ? (
              <div className="text-center py-8">
                <Search className="h-10 w-10 mx-auto text-muted-foreground/50 mb-2" />
                <p className="text-sm text-muted-foreground">No links match your search</p>
              </div>
            ) : (
              <ScrollArea className="h-[400px] pr-3">
                <div className="space-y-2">
                  {filteredLinks.map((link) => {
                    const config = LINK_TYPE_CONFIG[link.type];
                    const LinkTypeIcon = config.icon;

                    return (
                      <div
                        key={link.id}
                        className="p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors group"
                      >
                        <div className="flex items-start gap-3">
                          <LinkTypeIcon className={cn("h-5 w-5 mt-0.5 flex-shrink-0", config.color)} />
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-medium text-sm truncate">{link.title}</h4>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    className="h-6 w-6 p-0"
                                    asChild
                                  >
                                    <a
                                      href={link.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={`Open ${link.title}`}
                                    >
                                      <ExternalLink className="h-3 w-3" />
                                    </a>
                                  </Button>
                                </div>
                                {link.description && (
                                  <p className="text-xs text-muted-foreground line-clamp-2">
                                    {link.description}
                                  </p>
                                )}
                                <p className="text-xs text-muted-foreground mt-1 truncate">
                                  {link.url}
                                </p>
                              </div>

                              {canManage && (
                                <div className="flex items-center gap-1 flex-shrink-0">
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100"
                                    onClick={() => onEditLink?.(link)}
                                    aria-label={`Edit ${link.title}`}
                                  >
                                    <Pencil className="h-3.5 w-3.5" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 text-destructive hover:text-destructive"
                                    onClick={() => onDeleteLink?.(link.id)}
                                    aria-label={`Delete ${link.title}`}
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </Button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
