"use client";

interface RequestActionsProps {
  onView: () => void;
  onApprove: () => void;
  onReject: () => void;
}

export default function RequestActions({
  onView,
  onApprove,
  onReject,
}: RequestActionsProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={onView}
        className="text-xs text-blue-600 font-medium hover:underline"
      >
        View
      </button>
      <button
        onClick={onApprove}
        className="text-xs text-green-600 font-medium hover:underline"
      >
        Approve
      </button>
      <button
        onClick={onReject}
        className="text-xs text-red-600 font-medium hover:underline"
      >
        Reject
      </button>
    </div>
  );
}
