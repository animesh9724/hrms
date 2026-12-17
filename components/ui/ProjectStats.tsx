interface StatCardProps {
  label: string;
  value: number;
  color?: string;
}

export default function ProjectStats({ stats }: { stats: StatCardProps[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map((s, i) => (
        <div
          key={i}
          className="bg-white dark:bg-dark-800 p-4 rounded-xl border border-dark-200 dark:border-dark-700 shadow-sm transition-colors duration-200"
        >
          <p className="text-sm text-dark-500 dark:text-dark-400">{s.label}</p>
          <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
        </div>
      ))}
    </div>
  );
}
