"use client";
import { useEffect, useState } from "react";
import { useTeamAttendanceStats } from "../model/useTeamAttendanceStats";
import { StatCard } from "@/shared/ui";
import { Home, Briefcase, Plane, Ban } from "lucide-react";


type StatKey = "present" | "leave" | "wfh" | "noShow";

const statTiles = [
	{
		key: "present" as StatKey,
		label: "Present",
		description: "Working from office today",
		icon: Briefcase,
	},
	{
		key: "leave" as StatKey,
		label: "On Leave",
		description: "Approved leave for today",
		icon: Plane,
	},
	{
		key: "wfh" as StatKey,
		label: "WFH",
		description: "Working remotely today",
		icon: Home,
	},
	{
		key: "noShow" as StatKey,
		label: "No Show",
		description: "No attendance status found",
		icon: Ban,
	},
];

export default function TeamAttendanceStats() {
	const [today, setToday] = useState<Date | null>(null);
	useEffect(() => {
		setToday(new Date());
	}, []);
	const stats = useTeamAttendanceStats(today || new Date());

	if (!today) return null;

	return (
		<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
			{statTiles.map((tile) => (
				<StatCard
					key={tile.key}
					title={tile.label}
					value={stats[tile.key]}
					subtitle={tile.description}
					icon={tile.icon}
				/>
			))}
		</div>
	);
}
