/**
 * Widget: Project Team Widget
 * Displays team members with management capabilities
 */

'use client';

import { useState, useMemo } from 'react';
import { Project } from '@/entities/project';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { ScrollArea } from '@/shared/ui/scroll-area';
import { Users, UserPlus, Search } from 'lucide-react';

interface ProjectTeamWidgetProps {
  project: Project;
  canManage: boolean;
  onAddMember?: () => void;
  addMemberButton?: React.ReactNode;
}

export const ProjectTeamWidget = ({ 
  project, 
  canManage,
  onAddMember,
  addMemberButton
}: ProjectTeamWidgetProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter team members based on search query
  const filteredMembers = useMemo(() => {
    if (!project.teamMembers) return [];
    
    if (!searchQuery.trim()) {
      return project.teamMembers;
    }

    const query = searchQuery.toLowerCase();
    return project.teamMembers.filter(
      (member) =>
        member.name.toLowerCase().includes(query) ||
        member.role.toLowerCase().includes(query)
    );
  }, [project.teamMembers, searchQuery]);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between mb-3">
          <CardTitle>Team Members</CardTitle>
          {canManage && (addMemberButton || (
            <Button size="sm" variant="outline" onClick={onAddMember}>
              <UserPlus className="h-4 w-4 mr-2" />
              Add
            </Button>
          ))}
        </div>

        {/* Search Bar */}
        {project.teamMembers && project.teamMembers.length > 0 && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        )}
      </CardHeader>
      <CardContent>
        {project.teamMembers && project.teamMembers.length > 0 ? (
          <>
            {filteredMembers.length > 0 ? (
              <ScrollArea className="h-[400px] pr-3">
                <div className="space-y-2">
                  {filteredMembers.map((member) => (
                    <div 
                      key={member.id} 
                      className="flex items-center gap-3 p-3 rounded-lg border hover:bg-accent/50 transition-colors"
                    >
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="text-xs">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{member.name}</div>
                        <div className="text-sm text-muted-foreground truncate">{member.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <Search className="h-12 w-12 text-muted-foreground/50 mb-3" />
                <div className="text-sm text-muted-foreground mb-2">
                  No members found
                </div>
                <p className="text-xs text-muted-foreground">
                  Try adjusting your search query
                </p>
              </div>
            )}

            {/* Team Size Summary */}
            <div className="mt-4 pt-4 border-t">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {searchQuery ? `Showing ${filteredMembers.length} of ${project.team}` : 'Total Team Size'}
                </span>
                <Badge variant="outline">{project.team} members</Badge>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Users className="h-12 w-12 text-muted-foreground/50 mb-3" />
            <div className="text-sm text-muted-foreground mb-4">
              No team members assigned yet
            </div>
            {canManage && (addMemberButton || (
              <Button size="sm" variant="outline" onClick={onAddMember}>
                <UserPlus className="h-4 w-4 mr-2" />
                Add Team Member
              </Button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
