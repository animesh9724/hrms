// "use client";

// import { useState } from "react";
// import { projects } from "@/data/projects";

// interface ProjectSelectorProps {
//   onProjectSelect: (projectId: string) => void;
// }

// export default function ProjectSelector({
//   onProjectSelect,
// }: ProjectSelectorProps) {
//   const [selected, setSelected] = useState("all");

//   const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     const value = e.target.value;
//     setSelected(value);
//     onProjectSelect(value);
//   };

//   const supervisorProjects = projects.filter((p) => p.supervisor === "S-102");

//   return (
//     <div className="mb-6">
//       <label className="block text-sm font-medium mb-2">Select Project</label>
//       <select
//         className="border border-gray-300 rounded-lg px-4 py-2 w-full"
//         value={selected}
//         onChange={handleSelect}
//       >
//         <option value="all">All Projects</option>
//         {supervisorProjects.map((p) => (
//           <option key={p.id} value={p.id}>
//             {p.name}
//           </option>
//         ))}
//       </select>
//     </div>
//   );
// }


"use client";

import { projects } from "data/projects";
import { useState } from "react";

interface ProjectSelectorProps {
  onProjectSelect: (projectId: string) => void;
}

export default function ProjectSelector({
  onProjectSelect,
}: ProjectSelectorProps) {
  const [selected, setSelected] = useState("all");

  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelected(value);
    onProjectSelect(value);
  };

  const supervisorProjects = projects.filter((p) => p.supervisor === "S-102");

  return (
    <div className="w-full max-w-xs">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        Filter by Project
      </label>
      <select
        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"
        value={selected}
        onChange={handleSelect}
      >
        <option value="all">All Projects</option>
        {supervisorProjects.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>
    </div>
  );
}