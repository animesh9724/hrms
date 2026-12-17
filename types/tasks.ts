export type Task = {
  id: string;
  title: string;
  status: "pending" | "in-progress" | "completed" | "on-hold";
  priority: "low" | "medium" | "high" | "urgent";
  dueDate: string;
  project: string;
};
