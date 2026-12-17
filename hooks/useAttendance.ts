import { useState, useEffect } from "react";
import { attendanceService } from "@/services";
import type { AttendanceStatus, DailyAttendanceEntry } from "@/types/new-attendance";
import type { AttendanceRecordWithDetails } from "@/services/attendance.service";

export function useAttendance(employeeId: string) {
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [todayEntry, setTodayEntry] = useState<DailyAttendanceEntry | null>(
    null
  );
  const [attendanceData, setAttendanceData] =
    useState<AttendanceRecordWithDetails[]>([]);
  const [statusFilter, setStatusFilter] = useState<AttendanceStatus | "all">(
    "all"
  );

  // Load attendance data
  useEffect(() => {
    attendanceService.getByEmployeeId(employeeId).then((response) => {
      if (response.success) {
        setAttendanceData(response.data);
      }
    });
  }, [employeeId]);

  // Initialize clock status
  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    const todayData = attendanceData.find((entry) => entry.date === today);

    if (todayData?.checkIn && !todayData.checkOut) {
      setIsClockedIn(true);
      setTodayEntry({
        date: todayData.date,
        status: todayData.status,
        checkIn: todayData.checkIn,
        checkOut: todayData.checkOut,
        totalHours: todayData.totalHours,
      });
    }
  }, [employeeId]);

  const handleClockIn = () => {
    const now = new Date();
    const today = now.toISOString().split("T")[0];
    const timeString = now.toTimeString().slice(0, 5);

    const newEntry: DailyAttendanceEntry = {
      date: today,
      status: "present",
      checkIn: timeString,
      totalHours: 0,
    };

    setTodayEntry(newEntry);
    setIsClockedIn(true);

    const updatedEntry: AttendanceRecordWithDetails = {
      employeeId,
      companyId: attendanceData[0]?.companyId || "",
      departmentId: attendanceData[0]?.departmentId || "",
      ...newEntry,
    };

    setAttendanceData((prev) => {
      const filtered = prev.filter(
        (entry) => !(entry.date === today && entry.employeeId === employeeId)
      );
      return [updatedEntry, ...filtered];
    });
  };

  const handleClockOut = () => {
    if (!todayEntry?.checkIn) return;

    const now = new Date();
    const timeString = now.toTimeString().slice(0, 5);

    const [hoursIn, minutesIn] = todayEntry.checkIn.split(":").map(Number);
    const [hoursOut, minutesOut] = timeString.split(":").map(Number);

    const totalHours = hoursOut - hoursIn + (minutesOut - minutesIn) / 60;

    const updatedEntry: DailyAttendanceEntry = {
      ...todayEntry,
      checkOut: timeString,
      totalHours: Math.round(totalHours * 100) / 100,
    };

    setTodayEntry(updatedEntry);
    setIsClockedIn(false);

    const fullEntry: AttendanceRecordWithDetails = {
      employeeId,
      companyId: attendanceData[0]?.companyId || "",
      departmentId: attendanceData[0]?.departmentId || "",
      ...updatedEntry,
    };

    setAttendanceData((prev) =>
      prev.map((entry) =>
        entry.date === updatedEntry.date && entry.employeeId === employeeId
          ? fullEntry
          : entry
      )
    );
  };

  // Filter data for current employee and status
  const filteredData = attendanceData
    .filter((record) => record.employeeId === employeeId)
    .filter(
      (record) => statusFilter === "all" || record.status === statusFilter
    );

  // Check if today is weekend/holiday
  const today = new Date().toISOString().split("T")[0];
  const isTodayNonWorking = attendanceData.some(
    (record) =>
      record.date === today &&
      record.employeeId === employeeId &&
      (record.status === "weekend" || record.status === "holiday")
  );

  return {
    isClockedIn,
    todayEntry,
    attendanceData,
    statusFilter,
    setStatusFilter,
    handleClockIn,
    handleClockOut,
    filteredData,
    isTodayNonWorking,
  };
}
