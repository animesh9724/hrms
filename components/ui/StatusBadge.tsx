function StatusBadge({ status }: { status: string }) {
  const statusConfig = {
    present: { color: "bg-green-100 text-green-800", label: "Present" },
    absent: { color: "bg-red-100 text-red-800", label: "Absent" },
    leave: { color: "bg-yellow-100 text-yellow-800", label: "Leave" },
    wfh: { color: "bg-blue-100 text-blue-800", label: "WFH" },
    weekend: { color: "bg-gray-100 text-gray-800", label: "Weekend" },
    holiday: { color: "bg-purple-100 text-purple-800", label: "Holiday" },
  };

  const config =
    statusConfig[status as keyof typeof statusConfig] || statusConfig.present;

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${config.color}`}
    >
      {config.label}
    </span>
  );
}
