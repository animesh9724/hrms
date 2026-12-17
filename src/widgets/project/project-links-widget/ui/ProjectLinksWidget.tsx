/**
 * Widget: Project External Links
 * Quick access to external tools and services
 */

'use client';

import { ProjectExternalLink, ExternalLinkType } from '@/entities/project/model/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { 
  Plus, 
  ExternalLink as ExternalLinkIcon,
  Github,
  GitBranch,
  FileText,
  MessageSquare,
  Figma,
  Cloud,
  Activity,
  Link as LinkIcon
} from 'lucide-react';
import { cn } from '@/shared/lib/utils';

interface ProjectLinksWidgetProps {
  projectId: string;
  links?: ProjectExternalLink[];
  canManage?: boolean;
  onAddLink?: () => void;
}

const LINK_TYPE_CONFIG = {
  [ExternalLinkType.REPOSITORY]: {
    icon: Github,
    color: 'text-slate-700 dark:text-slate-300',
    label: 'Repository',
  },
  [ExternalLinkType.ISSUE_TRACKER]: {
    icon: GitBranch,
    color: 'text-blue-600 dark:text-blue-400',
    label: 'Issue Tracker',
  },
  [ExternalLinkType.DOCUMENTATION]: {
    icon: FileText,
    color: 'text-orange-600 dark:text-orange-400',
    label: 'Documentation',
  },
  [ExternalLinkType.COMMUNICATION]: {
    icon: MessageSquare,
    color: 'text-purple-600 dark:text-purple-400',
    label: 'Communication',
  },
  [ExternalLinkType.DESIGN]: {
    icon: Figma,
    color: 'text-pink-600 dark:text-pink-400',
    label: 'Design',
  },
  [ExternalLinkType.DEPLOYMENT]: {
    icon: Cloud,
    color: 'text-cyan-600 dark:text-cyan-400',
    label: 'Deployment',
  },
  [ExternalLinkType.MONITORING]: {
    icon: Activity,
    color: 'text-green-600 dark:text-green-400',
    label: 'Monitoring',
  },
  [ExternalLinkType.OTHER]: {
    icon: LinkIcon,
    color: 'text-muted-foreground',
    label: 'Other',
  },
};

export function ProjectLinksWidget({
  links = [],
  canManage = false,
  onAddLink,
}: ProjectLinksWidgetProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>External Links</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Quick access to tools & services
            </p>
          </div>
          {canManage && (
            <Button
              size="sm"
              variant="outline"
              onClick={onAddLink}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {links.length === 0 ? (
          <div className="text-center py-6">
            <LinkIcon className="h-10 w-10 mx-auto text-muted-foreground/50 mb-2" />
            <p className="text-sm text-muted-foreground mb-1">No external links yet</p>
            <p className="text-xs text-muted-foreground">
              Add links to GitHub, Jira, Figma, and other tools
            </p>
            {canManage && (
              <Button
                size="sm"
                variant="outline"
                className="mt-3"
                onClick={onAddLink}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add First Link
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2">
            {links.map((link) => {
              const config = LINK_TYPE_CONFIG[link.type];
              const LinkTypeIcon = config.icon;

              return (
                <Button
                  key={link.id}
                  variant="outline"
                  className="h-auto p-3 justify-start hover:bg-accent"
                  asChild
                >
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3"
                  >
                    <LinkTypeIcon className={cn("h-5 w-5 mt-0.5 flex-shrink-0", config.color)} />
                    <div className="flex-1 text-left min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm truncate">{link.title}</span>
                        <ExternalLinkIcon className="h-3 w-3 flex-shrink-0 text-muted-foreground" />
                      </div>
                      {link.description && (
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                          {link.description}
                        </p>
                      )}
                    </div>
                  </a>
                </Button>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
