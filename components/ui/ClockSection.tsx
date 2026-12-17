import type { DailyAttendanceEntry } from "@/types/attendance";

interface ClockSectionProps {
  isClockedIn: boolean;
  todayEntry: DailyAttendanceEntry | null;
  isTodayNonWorking: boolean;
  onClockIn: () => void;
  onClockOut: () => void;
}

export default function ClockSection({
  isClockedIn,
  todayEntry,
  isTodayNonWorking,
  onClockIn,
  onClockOut,
}: ClockSectionProps) {
  return (
    <div className="lg:col-span-1">
      <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 p-6 transition-colors duration-200">
        <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-50 mb-6">
          Clock In/Out
        </h2>

        <StatusCard isClockedIn={isClockedIn} todayEntry={todayEntry} />

        <ActionButton
          isClockedIn={isClockedIn}
          isTodayNonWorking={isTodayNonWorking}
          onClockIn={onClockIn}
          onClockOut={onClockOut}
        />

        {todayEntry && <TodaySummary todayEntry={todayEntry} />}
      </div>
    </div>
  );
}

// Status Card Sub-component
function StatusCard({
  isClockedIn,
  todayEntry,
}: {
  isClockedIn: boolean;
  todayEntry: DailyAttendanceEntry | null;
}) {
  return (
    <div className="mb-6 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg border border-primary-200 dark:border-primary-800">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-primary-900 dark:text-primary-200">
            Current Status
          </p>
          <p
            className={`text-lg font-bold ${
              isClockedIn
                ? "text-green-600 dark:text-green-400"
                : "text-dark-600 dark:text-dark-400"
            }`}
          >
            {isClockedIn ? "🟢 Clocked In" : "⚫ Not Clocked In"}
          </p>
        </div>
        {isClockedIn && todayEntry && (
          <div className="text-right">
            <p className="text-sm text-primary-700 dark:text-primary-300">
              Since
            </p>
            <p className="text-lg font-bold text-primary-900 dark:text-primary-200">
              {todayEntry.checkIn}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// Action Button Sub-component
function ActionButton({
  isClockedIn,
  isTodayNonWorking,
  onClockIn,
  onClockOut,
}: {
  isClockedIn: boolean;
  isTodayNonWorking: boolean;
  onClockIn: () => void;
  onClockOut: () => void;
}) {
  const getButtonContent = () => {
    if (isTodayNonWorking) return <>🚫 Weekend / Holiday</>;
    if (isClockedIn) return <>⏰ Clock Out</>;
    return <>✅ Clock In</>;
  };

  const getButtonClass = () => {
    if (isTodayNonWorking)
      return "bg-dark-400 dark:bg-dark-600 cursor-not-allowed";
    if (isClockedIn)
      return "bg-orange-600 hover:bg-orange-700 dark:bg-orange-700 dark:hover:bg-orange-600";
    return "bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600";
  };

  return (
    <button
      onClick={isClockedIn ? onClockOut : onClockIn}
      disabled={isTodayNonWorking}
      className={`w-full py-4 px-6 rounded-xl font-semibold text-white text-lg transition-all duration-200 flex items-center justify-center gap-3 ${getButtonClass()}`}
    >
      {getButtonContent()}
    </button>
  );
}

// Today Summary Sub-component
function TodaySummary({ todayEntry }: { todayEntry: DailyAttendanceEntry }) {
  return (
    <div className="mt-6 p-4 bg-dark-50 dark:bg-dark-700 rounded-lg border border-dark-200 dark:border-dark-600">
      <h3 className="font-medium text-dark-900 dark:text-dark-50 mb-3">
        Today's Summary
      </h3>
      <div className="grid grid-cols-2 gap-4 text-sm">
        <SummaryItem label="Clock In" value={todayEntry.checkIn || "--:--"} />
        <SummaryItem label="Clock Out" value={todayEntry.checkOut || "--:--"} />
        <SummaryItem
          label="Total Hours"
          value={todayEntry.totalHours ? `${todayEntry.totalHours}h` : "-"}
        />
        <div>
          <p className="text-dark-600 dark:text-dark-400">Status</p>
          <span className="text-green-600 dark:text-green-400 font-medium capitalize">
            {todayEntry.status}
          </span>
        </div>
      </div>
    </div>
  );
}

// Reusable Summary Item
function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-dark-600 dark:text-dark-400">{label}</p>
      <p className="font-semibold text-dark-900 dark:text-dark-50">{value}</p>
    </div>
  );
}
