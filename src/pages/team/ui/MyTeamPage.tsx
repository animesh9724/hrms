"use client";
import { Card } from "@/shared/ui/card";
import { Avatar, AvatarFallback } from "@/shared/ui/avatar";
import { Button } from "@/shared/ui/button";
import { useRouter } from "next/navigation";
import { Calendar, Home, FileText, ClipboardList } from "lucide-react";

// Dummy team data
const teamMembers = [
  { id: '1', name: 'Alice', role: 'Frontend Developer' },
  { id: '2', name: 'Bob', role: 'Backend Developer' },
  { id: '3', name: 'Charlie', role: 'QA Engineer' },
  { id: '4', name: 'Diana', role: 'UI/UX Designer' },
  { id: '5', name: 'Ethan', role: 'DevOps Engineer' },
  { id: '6', name: 'Fiona', role: 'Product Manager' },
  { id: '7', name: 'George', role: 'Scrum Master' },
  { id: '8', name: 'Hannah', role: 'Business Analyst' },
  { id: '9', name: 'Ivan', role: 'Mobile Developer' },
  { id: '10', name: 'Julia', role: 'Support Engineer' },
  { id: '11', name: 'Kevin', role: 'Cloud Architect' },
  { id: '12', name: 'Lily', role: 'Data Scientist' },
];

export default function MyTeamPage() {
  const router = useRouter();
  return (
    <div className="w-full py-8 space-y-8">
      <h1 className="text-3xl font-bold mb-4">My Team</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {teamMembers.map((member) => (
          <Card key={member.id} className="flex flex-col items-center p-6 gap-3 shadow-md">
            <Avatar className="w-16 h-16 mb-2">
              <AvatarFallback>{member.name.slice(0,2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <span className="text-lg font-semibold text-center">{member.name}</span>
            <span className="text-sm text-muted-foreground text-center mb-2">{member.role}</span>
            <div className="flex flex-wrap gap-2 justify-center mt-2">
              <Button size="sm" variant="outline" onClick={() => router.push(`/leave/${member.id}`)}>
                <Calendar className="w-4 h-4 mr-1" /> Leave
              </Button>
              <Button size="sm" variant="outline" onClick={() => router.push(`/wfh/${member.id}`)}>
                <Home className="w-4 h-4 mr-1" /> WFH
              </Button>
              <Button size="sm" variant="outline" onClick={() => router.push(`/timesheet/${member.id}`)}>
                <FileText className="w-4 h-4 mr-1" /> Timesheet
              </Button>
              <Button size="sm" variant="outline" onClick={() => router.push(`/work-plan/${member.id}`)}>
                <ClipboardList className="w-4 h-4 mr-1" /> Work Plan
              </Button>
              <Button size="sm" variant="outline" onClick={() => router.push(`/projects/${member.id}`)}>
                <FileText className="w-4 h-4 mr-1" /> Project
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
