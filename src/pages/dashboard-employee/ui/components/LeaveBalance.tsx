export default function LeaveBalanceItem({
  type,
  days,
  color,
}: {
  type: string;
  days: number;
  color: string;
}) {
  const colorClasses = {
    primary:
      "bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400",
    green:
      "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400",
    orange:
      "bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400",
  };

  return (
    <div
      className={`flex justify-between items-center p-3 rounded-lg ${
        colorClasses[color as keyof typeof colorClasses]
      }`}
    >
      <span className="font-medium text-dark-700 dark:text-dark-300">
        {type}
      </span>
      <span className="font-bold">{days} days</span>
    </div>
  );
}
