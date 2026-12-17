/**
 * Page: Attendance List
 * Custom hook for managing attendance data
 */

'use client';

import { useMemo, useState } from 'react';
import { 
  AttendanceRecord, 
  AttendanceStatus, 
  DayType,
  FlexBalanceType,
  CoreHoursStatus,
  DataSource,
} from '@/entities/attendance/model/types';

export function useAttendance() {
  const [selectedMonth, setSelectedMonth] = useState<number>(1); // January
  const [selectedYear, setSelectedYear] = useState<number>(2026);

  // Generate mock attendance records for January 2026
  const generateMockRecords = (): AttendanceRecord[] => {
    const records: AttendanceRecord[] = [];
    const daysInMonth = 31;
    
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(2026, 0, day); // January is month 0
      const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'long' });
      const isWeekend = date.getDay() === 0 || date.getDay() === 6;
      const isHoliday = day === 1; // New Year's Day
      const isWfh = day === 20; // One WFH day
      const isMissingPunch = day === 15; // Missing punch on 15th
      const isAbsent = day === 22; // Absent on 22nd
      
      let status = AttendanceStatus.PRESENT;
      let timeIn: string | null = '09:00';
      let timeOut: string | null = '18:00';
      let netWorkingHours = 8.5;
      let dailyDebitCredit = 0.5;
      
      if (isWeekend) {
        status = AttendanceStatus.WEEKEND;
        timeIn = null;
        timeOut = null;
        netWorkingHours = 0;
        dailyDebitCredit = 0;
      } else if (isHoliday) {
        status = AttendanceStatus.HOLIDAY;
        timeIn = null;
        timeOut = null;
        netWorkingHours = 0;
        dailyDebitCredit = 0;
      } else if (isWfh) {
        status = AttendanceStatus.WFH;
        timeIn = '09:00';
        timeOut = '17:30';
        netWorkingHours = 8;
        dailyDebitCredit = 0;
      } else if (isMissingPunch) {
        status = AttendanceStatus.INCOMPLETE;
        timeIn = '09:15';
        timeOut = null;
        netWorkingHours = 0;
        dailyDebitCredit = 0;
      } else if (isAbsent) {
        status = AttendanceStatus.ABSENT;
        timeIn = null;
        timeOut = null;
        netWorkingHours = 0;
        dailyDebitCredit = -8;
      } else {
        // Vary the times slightly
        const inMinutes = 9 * 60 + (day % 15);
        const outMinutes = 18 * 60 + (day % 30);
        timeIn = `${Math.floor(inMinutes / 60).toString().padStart(2, '0')}:${(inMinutes % 60).toString().padStart(2, '0')}`;
        timeOut = `${Math.floor(outMinutes / 60).toString().padStart(2, '0')}:${(outMinutes % 60).toString().padStart(2, '0')}`;
        
        const workMinutes = outMinutes - inMinutes - 60; // 1 hour break
        netWorkingHours = workMinutes / 60;
        dailyDebitCredit = netWorkingHours - 8;
      }
      
      // Add multiple breaks for some days to demonstrate UI
      const hasMultipleBreaks = day % 5 === 0; // Every 5th day (5, 10, 15, 20, 25, 30)
      const hasThreeBreaks = day % 10 === 0; // Every 10th day (10, 20, 30)
      
      const record: AttendanceRecord = {
        id: `ATT-2026-01-${day.toString().padStart(2, '0')}`,
        employeeId: 'EMP-001',
        date: `2026-01-${day.toString().padStart(2, '0')}`,
        dateDisplay: date.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
        dayOfWeek,
        dayType: isWeekend ? DayType.WEEKEND : isHoliday ? DayType.HOLIDAY : isWfh ? DayType.WFH : DayType.WORKING_DAY,
        isWeekend,
        isHoliday,
        isWorkingDay: !isWeekend && !isHoliday,
        timeIn,
        timeOut,
        breaks: [],
        break1Out: isWeekend || isHoliday ? null : (hasMultipleBreaks ? '10:30' : null),
        break1In: isWeekend || isHoliday ? null : (hasMultipleBreaks ? '10:45' : null),
        break1Type: hasMultipleBreaks ? 'Coffee' : null,
        break2Out: isWeekend || isHoliday ? null : '13:00',
        break2In: isWeekend || isHoliday ? null : '14:00',
        break2Type: 'Lunch',
        break3Out: isWeekend || isHoliday ? null : (hasThreeBreaks ? '15:30' : null),
        break3In: isWeekend || isHoliday ? null : (hasThreeBreaks ? '15:45' : null),
        break3Type: hasThreeBreaks ? 'Tea' : null,
        grossWorkingMinutes: netWorkingHours ? (netWorkingHours + 1) * 60 : null,
        totalBreakMinutes: isWeekend || isHoliday ? 0 : (hasThreeBreaks ? 90 : hasMultipleBreaks ? 75 : 60),
        netWorkingMinutes: netWorkingHours ? netWorkingHours * 60 : null,
        netWorkingHours,
        requiredHoursForDay: isWeekend || isHoliday ? 0 : 8,
        dailyDebitCredit,
        ctoBalance: dailyDebitCredit ? dailyDebitCredit * day : 0,
        balanceType: dailyDebitCredit && dailyDebitCredit > 0 ? FlexBalanceType.CREDIT : dailyDebitCredit && dailyDebitCredit < 0 ? FlexBalanceType.DEBIT : FlexBalanceType.NEUTRAL,
        hasAbsence: isAbsent,
        absenceMorning: false,
        absenceAfternoon: false,
        coreHoursStatus: isWeekend || isHoliday ? CoreHoursStatus.NOT_APPLICABLE : CoreHoursStatus.COMPLIANT,
        coreHoursMinutesPresent: isWeekend || isHoliday ? null : 480,
        coreHoursCompliancePercent: isWeekend || isHoliday ? null : 100,
        status,
        isComplete: !isMissingPunch && !isWeekend && !isHoliday,
        isIncomplete: isMissingPunch,
        isCorrected: false,
        correctedBy: null,
        correctedAt: null,
        remarks: isAbsent ? 'Sick leave' : isMissingPunch ? 'Missing time out punch' : null,
        systemMessage: isMissingPunch ? 'Please correct your attendance' : null,
        changeApprovalStatus: null,
        dataSource: DataSource.PHYSICAL_DEVICE,
        createdAt: `2026-01-${day.toString().padStart(2, '0')}T00:00:00Z`,
        updatedAt: `2026-01-${day.toString().padStart(2, '0')}T00:00:00Z`,
      };
      
      records.push(record);
    }
    
    return records;
  };

  const records = useMemo(() => generateMockRecords(), [selectedMonth, selectedYear]);

  // Calculate summary statistics - progressive cumulative data
  const summary = useMemo(() => {
    const today = new Date();
    const currentDate = new Date(selectedYear, selectedMonth - 1, today.getDate());
    
    // Filter records up to today (or current date if viewing past/future months)
    const recordsUpToToday = records.filter(r => {
      const recordDate = new Date(r.date);
      return recordDate <= currentDate;
    });
    
    // Calculate total working days for the full month (excluding weekends and holidays)
    const totalWorkingDaysInMonth = records.filter(r => r.isWorkingDay && !r.isHoliday).length;
    
    // Count days (up to today)
    const totalWorkingDays = recordsUpToToday.filter(r => r.isWorkingDay && !r.isHoliday).length;
    const daysPresent = recordsUpToToday.filter(r => r.status === AttendanceStatus.PRESENT).length;
    const daysAbsent = recordsUpToToday.filter(r => r.status === AttendanceStatus.ABSENT).length;
    const holidays = recordsUpToToday.filter(r => r.status === AttendanceStatus.HOLIDAY).length;
    const wfhDays = recordsUpToToday.filter(r => r.status === AttendanceStatus.WFH).length;
    const weekends = recordsUpToToday.filter(r => r.isWeekend).length;
    
    // Calculate progressive overtime - cumulative (positive for extra hours, negative for short time)
    const progressiveOvertime = recordsUpToToday.reduce((sum, r) => {
      if (r.isWorkingDay && !r.isHoliday) {
        const requiredHours = 8;
        const actualHours = r.netWorkingHours || 0;
        return sum + (actualHours - requiredHours);
      }
      return sum;
    }, 0);

    return {
      totalWorkingDaysInMonth,
      totalWorkingDays,
      daysPresent,
      daysAbsent,
      holidays,
      wfhDays,
      weekends,
      progressiveOvertime,
    };
  }, [records, selectedMonth, selectedYear]);

  return {
    records,
    summary,
    selectedMonth,
    setSelectedMonth,
    selectedYear,
    setSelectedYear,
  };
}
