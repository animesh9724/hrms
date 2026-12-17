import { Card } from "@/shared/ui/card";
import { Avatar, AvatarFallback } from "@/shared/ui/avatar";
import { teamMembers } from "@/features/team/calendar/model/dummyTeamCalendarData";

export default function MyTeamWidget() {
  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-4">My Team</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {teamMembers.map((member) => (
          <div key={member.id} className="flex flex-col items-center gap-2">
            <Avatar className="w-12 h-12">
              <AvatarFallback>{member.name.slice(0,2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium text-center">{member.name}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
