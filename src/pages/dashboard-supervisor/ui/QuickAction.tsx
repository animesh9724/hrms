import { Button } from "@/shared/ui/button";
import { Check, Home, Users, BarChart2, Briefcase } from "lucide-react";

const iconMap = {
  check: Check,
  home: Home,
  users: Users,
  chart: BarChart2,
  briefcase: Briefcase,
} as const;

export default function QuickAction({
  icon,
  label,
  onClick,
}: {
  icon: keyof typeof iconMap;
  label: string;
  onClick: () => void;
}) {
  const Icon = iconMap[icon] || Check;

  return (
    <Button
      variant="outline"
      onClick={onClick}
      className="h-auto flex-col gap-3 p-4 hover:bg-accent hover:text-accent-foreground"
    >
      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <span className="text-sm font-medium text-center">{label}</span>
    </Button>
  );
}
