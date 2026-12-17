import { Card } from "@/shared/ui/card";
import { Avatar, AvatarFallback } from "@/shared/ui/avatar";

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

export default function TeamPage() {
  return (
    <div className="w-full py-8 space-y-8">
      <h1 className="text-3xl font-bold mb-4">My Team</h1>
      <Card className="p-8 w-full">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {teamMembers.map((member) => (
            <div key={member.id} className="flex flex-col items-center gap-2">
              <Avatar className="w-16 h-16">
                <AvatarFallback>{member.name.slice(0,2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <span className="text-base font-semibold text-center">{member.name}</span>
              <span className="text-sm text-muted-foreground text-center">{member.role}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
