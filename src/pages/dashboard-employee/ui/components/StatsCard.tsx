import { Card, CardContent } from "@/shared/ui/card";
import { CheckCircle2, Calendar, FileBarChart2, Award, Clock, AlertCircle } from "lucide-react";

const iconMap = {
  check: CheckCircle2,
  calendar: Calendar,
  project: FileBarChart2,
  award: Award,
  clock: Clock,
  alert: AlertCircle,
} as const;

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: keyof typeof iconMap;
}) {
  const Icon = iconMap[icon] || Calendar;

  return (
    <Card className="py-0 hover:shadow-md transition-shadow duration-200">
      <CardContent className="px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground">
              {title}
            </p>
            <p className="text-2xl font-bold mt-1">
              {value}
            </p>
            <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
          </div>
          <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
            <Icon className="w-7 h-7 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
