import type { AttendanceRecord } from "@/types/attendance";

interface AttendanceStatsProps {
  data: AttendanceRecord[];
}

export default function AttendanceStats({ data }: AttendanceStatsProps) {
  const stats = {
    present: data.filter((record) => record.status === "present").length,
    absent: data.filter((record) => record.status === "absent").length,
    leave: data.filter((record) => record.status === "leave").length,
    wfh: data.filter((record) => record.status === "wfh").length,
    totalHours: data.reduce(
      (total, record) => total + (record.totalHours || 0),
      0
    ),
    averageHours:
      data.filter(
        (record) => record.status === "present" || record.status === "wfh"
      ).length > 0
        ? (
            data.reduce(
              (total, record) => total + (record.totalHours || 0),
              0
            ) /
            data.filter(
              (record) => record.status === "present" || record.status === "wfh"
            ).length
          ).toFixed(1)
        : "0.0",
  };

  const statCards = [
    {
      label: "Present Days",
      value: stats.present,
      color: "text-green-600 bg-green-50",
      icon: "✅",
    },
    {
      label: "Absent Days",
      value: stats.absent,
      color: "text-red-600 bg-red-50",
      icon: "❌",
    },
    {
      label: "Leave Days",
      value: stats.leave,
      color: "text-yellow-600 bg-yellow-50",
      icon: "📝",
    },
    {
      label: "WFH Days",
      value: stats.wfh,
      color: "text-blue-600 bg-blue-50",
      icon: "🏠",
    },
    {
      label: "Total Hours",
      value: `${stats.totalHours}h`,
      color: "text-purple-600 bg-purple-50",
      icon: "⏰",
    },
    {
      label: "Avg. Hours/Day",
      value: `${stats.averageHours}h`,
      color: "text-orange-600 bg-orange-50",
      icon: "📊",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
      {statCards.map((stat, index) => (
        <div
          key={index}
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {stat.value}
              </p>
            </div>
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${stat.color}`}
            >
              {stat.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
