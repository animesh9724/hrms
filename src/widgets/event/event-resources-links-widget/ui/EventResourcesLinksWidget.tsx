/**
 * Widget: Event Resources & Links
 * Combined view for managing event files and external links
 */

'use client';

import { useMemo, useState } from 'react';
import { EventResource, EventExternalLink, EventResourceType, EventExternalLinkType } from '@/entities/event/model/types';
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
  MessageSquare,
  Figma,
  Cloud,
  Activity,
  Pencil,
  Trash2,
  PlayCircle,
  Users
} from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { format } from 'date-fns';

interface EventResourcesLinksWidgetProps {
  eventId: string;
  resources?: EventResource[];
  links?: EventExternalLink[];
  canManage?: boolean;
  onAddResource?: () => void;
  onEditResource?: (resource: EventResource) => void;
  onDeleteResource?: (resourceId: string) => void;
  onAddLink?: () => void;
  onEditLink?: (link: EventExternalLink) => void;
  onDeleteLink?: (linkId: string) => void;
  onDownload?: (resource: EventResource) => void;
}

const RESOURCE_TYPE_CONFIG = {
  [EventResourceType.DOCUMENT]: {
    icon: FileText,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  [EventResourceType.SPREADSHEET]: {
    icon: Sheet,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  [EventResourceType.PRESENTATION]: {
    icon: Presentation,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  [EventResourceType.IMAGE]: {
    icon: ImageIcon,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  [EventResourceType.VIDEO]: {
    icon: Video,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  [EventResourceType.LINK]: {
    icon: LinkIcon,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  [EventResourceType.OTHER]: {
    icon: File,
    color: 'text-muted-foreground',
    bgColor: 'bg-muted',
  },
};

const LINK_TYPE_CONFIG = {
  [EventExternalLinkType.MEETING]: {
    icon: Video,
    color: 'text-primary',
  },
  [EventExternalLinkType.REGISTRATION]: {
    icon: Users,
    color: 'text-primary',
  },
  [EventExternalLinkType.DOCUMENTATION]: {
    icon: FileText,
    color: 'text-primary',
  },
  [EventExternalLinkType.COMMUNICATION]: {
    icon: MessageSquare,
    color: 'text-primary',
  },
  [EventExternalLinkType.LIVESTREAM]: {
    icon: PlayCircle,
    color: 'text-primary',
  },
  [EventExternalLinkType.SOCIAL]: {
    icon: Users,
    color: 'text-primary',
  },
  [EventExternalLinkType.OTHER]: {
    icon: LinkIcon,
    color: 'text-muted-foreground',
  },
};

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

export function EventResourcesLinksWidget({
  eventId,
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
}: EventResourcesLinksWidgetProps) {
  const [resourceSearch, setResourceSearch] = useState('');
  const [linkSearch, setLinkSearch] = useState('');

  // Filter resources
  const filteredResources = useMemo(() => {
    if (!resourceSearch.trim()) return resources;
    const search = resourceSearch.toLowerCase();
    return resources.filter(
      (resource) =>
        resource.name.toLowerCase().includes(search) ||
        resource.description?.toLowerCase().includes(search)
    );
  }, [resources, resourceSearch]);

  // Filter links
  const filteredLinks = useMemo(() => {
    if (!linkSearch.trim()) return links;
    const search = linkSearch.toLowerCase();
    return links.filter(
      (link) =>
        link.title.toLowerCase().includes(search) ||
        link.description?.toLowerCase().includes(search) ||
        link.url.toLowerCase().includes(search)
    );
  }, [links, linkSearch]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resources & Links</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="resources" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="resources">
              <Folder className="h-4 w-4 mr-2" />
              Resources ({resources.length})
            </TabsTrigger>
            <TabsTrigger value="links">
              <LinkIcon className="h-4 w-4 mr-2" />
              Links ({links.length})
            </TabsTrigger>
          </TabsList>

          {/* Resources Tab */}
          <TabsContent value="resources" className="space-y-4 mt-4">
            {/* Search & Actions */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search resources..."
                  value={resourceSearch}
                  onChange={(e) => setResourceSearch(e.target.value)}
                  className="pl-9"
                />
              </div>
              {canManage && onAddResource && (
                <Button onClick={onAddResource} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Resource
                </Button>
              )}
            </div>

            {/* Resources List */}
            <ScrollArea className="h-[300px] pr-4">
              {filteredResources.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Folder className="h-12 w-12 text-muted-foreground/50 mb-4" />
                  <p className="text-sm text-muted-foreground">
                    {resourceSearch.trim()
                      ? 'No resources found'
                      : 'No resources added yet'}
                  </p>
                  {canManage && onAddResource && !resourceSearch.trim() && (
                    <Button
                      variant="link"
                      onClick={onAddResource}
                      className="mt-2"
                    >
                      Add your first resource
                    </Button>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredResources.map((resource) => {
                    const config = RESOURCE_TYPE_CONFIG[resource.type];
                    const Icon = config.icon;

                    return (
                      <div
                        key={resource.id}
                        className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                      >
                        {/* Icon */}
                        <div
                          className={cn(
                            'p-2 rounded-lg shrink-0',
                            config.bgColor
                          )}
                        >
                          <Icon className={cn('h-4 w-4', config.color)} />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-medium truncate">
                              {resource.name}
                            </h4>
                            {canManage && (
                              <div className="flex items-center gap-1 shrink-0">
                                {onEditResource && (
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-7 w-7"
                                    onClick={() => onEditResource(resource)}
                                  >
                                    <Pencil className="h-3 w-3" />
                                  </Button>
                                )}
                                {onDeleteResource && (
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-7 w-7 text-destructive"
                                    onClick={() => onDeleteResource(resource.id)}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                )}
                              </div>
                            )}
                          </div>

                          {resource.description && (
                            <p className="text-xs text-muted-foreground line-clamp-2">
                              {resource.description}
                            </p>
                          )}

                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            {resource.size && (
                              <span>{formatFileSize(resource.size)}</span>
                            )}
                            {resource.uploadedBy && (
                              <>
                                <span>•</span>
                                <span>{resource.uploadedBy}</span>
                              </>
                            )}
                            <span>•</span>
                            <span>
                              {format(new Date(resource.uploadedAt), 'MMM dd, yyyy')}
                            </span>
                          </div>
                        </div>

                        {/* Download Button */}
                        {onDownload && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onDownload(resource)}
                            className="shrink-0"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </ScrollArea>
          </TabsContent>

          {/* Links Tab */}
          <TabsContent value="links" className="space-y-4 mt-4">
            {/* Search & Actions */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search links..."
                  value={linkSearch}
                  onChange={(e) => setLinkSearch(e.target.value)}
                  className="pl-9"
                />
              </div>
              {canManage && onAddLink && (
                <Button onClick={onAddLink} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Link
                </Button>
              )}
            </div>

            {/* Links List */}
            <ScrollArea className="h-[300px] pr-4">
              {filteredLinks.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <LinkIcon className="h-12 w-12 text-muted-foreground/50 mb-4" />
                  <p className="text-sm text-muted-foreground">
                    {linkSearch.trim()
                      ? 'No links found'
                      : 'No external links added yet'}
                  </p>
                  {canManage && onAddLink && !linkSearch.trim() && (
                    <Button
                      variant="link"
                      onClick={onAddLink}
                      className="mt-2"
                    >
                      Add your first link
                    </Button>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredLinks.map((link) => {
                    const config = LINK_TYPE_CONFIG[link.type];
                    const Icon = config.icon;

                    return (
                      <div
                        key={link.id}
                        className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                      >
                        {/* Icon */}
                        <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                          <Icon className={cn('h-4 w-4', config.color)} />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-medium truncate">
                                {link.title}
                              </h4>
                              <a
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-primary hover:underline truncate flex items-center gap-1 mt-1"
                              >
                                {link.url}
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                            {canManage && (
                              <div className="flex items-center gap-1 shrink-0">
                                {onEditLink && (
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-7 w-7"
                                    onClick={() => onEditLink(link)}
                                  >
                                    <Pencil className="h-3 w-3" />
                                  </Button>
                                )}
                                {onDeleteLink && (
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-7 w-7 text-destructive"
                                    onClick={() => onDeleteLink(link.id)}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                )}
                              </div>
                            )}
                          </div>

                          {link.description && (
                            <p className="text-xs text-muted-foreground line-clamp-2">
                              {link.description}
                            </p>
                          )}

                          <Badge variant="secondary" className="text-xs">
                            {link.type}
                          </Badge>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
