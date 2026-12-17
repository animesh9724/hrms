/**
 * Page: Timesheet List
 * Employee's timesheet list view
 */

'use client';

import { useRouter } from 'next/navigation';
import { useTimesheetList } from '../model';
import {
  TimesheetStatus,
  TIMESHEET_STATUS_LABELS,
} from '@/entities/timesheet';

import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';

import {
  Plus,
  Clock,
  CheckCircle2,
  FileText,
  TrendingUp,
  ChevronRight,
  Search,
  CalendarDays,
} from 'lucide-react';

import { format } from 'date-fns';
import { cn } from '@/shared/lib/utils';
import { useState } from 'react';


export function TimesheetListPage() {
  const router = useRouter();

  const {
    timesheets,
    selectedStatus,
    setSelectedStatus,
    stats,
  } = useTimesheetList();

  const [search, setSearch] = useState('');


  const handleTimesheetClick = (id: string) => {
    router.push(`/timesheet/${id}`);
  };


  const filteredTimesheets = timesheets.filter((item) => {
    const matchesSearch =
      format(new Date(item.startDate), 'MMM d yyyy')
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesSearch;
  });


  return (
    <div className="space-y-8">


      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight xl:text-3xl">
            My Timesheets
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Track, review and submit your working hours.
          </p>
        </div>


        <Button
          className="shrink-0 self-start"
          onClick={() => router.push('/timesheet/new')}
        >
          <Plus className="mr-2 h-4 w-4" />
          New Timesheet
        </Button>

      </div>



      {/* Stats */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">


        <StatCard
          title="Total Timesheets"
          value={stats.total}
          icon={FileText}
          className="bg-blue-50 dark:bg-blue-950/30"
        />


        <StatCard
          title="Draft"
          value={stats.draft}
          icon={Clock}
          className="bg-yellow-50 dark:bg-yellow-950/30"
        />


        <StatCard
          title="Approved"
          value={stats.approved}
          icon={CheckCircle2}
          className="bg-green-50 dark:bg-green-950/30"
        />


        <StatCard
          title="Hours This Week"
          value={`${stats.totalHoursThisWeek}h`}
          icon={TrendingUp}
          className="bg-purple-50 dark:bg-purple-950/30"
        />


      </div>





      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 xl:flex-row xl:items-center">


        <div className="relative flex-1">

          <Search
            className="
              absolute
              left-3
              top-1/2
              h-4
              w-4
              -translate-y-1/2
              text-muted-foreground
            "
          />

          <input
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            placeholder="Search timesheets..."
            className="
              h-10
              w-full
              rounded-lg
              border
              bg-background
              pl-10
              text-sm
              outline-none
              focus:ring-2
              focus:ring-primary/30
            "
          />

        </div>



        <div className="flex gap-2 overflow-auto">

          {[
            'ALL',
            ...Object.keys(TIMESHEET_STATUS_LABELS),
          ].map((status)=>(
            
            <button
              key={status}
              onClick={()=>setSelectedStatus(status as any)}
              className={cn(
                `
                rounded-full
                px-4
                py-2
                text-sm
                font-medium
                transition
                `,
                selectedStatus === status
                ? 
                'bg-primary text-primary-foreground'
                :
                'bg-muted hover:bg-muted/70'
              )}
            >
              {status === 'ALL'
                ? 'All'
                : TIMESHEET_STATUS_LABELS[status as TimesheetStatus]
              }
            </button>

          ))}

        </div>

      </div>






      {/* Timesheet List */}
      <div className="space-y-3">


      {filteredTimesheets.length === 0 ? (

        <div
          className="
          flex
          flex-col
          items-center
          justify-center
          rounded-xl
          border
          py-20
          text-center
          "
        >

          <CalendarDays
            className="
            mb-4
            h-12
            w-12
            text-muted-foreground
            "
          />

          <h3 className="text-lg font-semibold">
            No timesheets found
          </h3>


          <p className="mt-1 text-sm text-muted-foreground">
            Create your first timesheet to start tracking hours.
          </p>


          <Button
            className="mt-5"
            onClick={()=>router.push('/timesheet/new')}
          >
            <Plus className="mr-2 h-4 w-4"/>
            Create Timesheet
          </Button>


        </div>


      ) : (


        filteredTimesheets.map((timesheet)=>{


          const percentage =
            Math.min(
              (timesheet.totalHours / 40) * 100,
              100
            );


          return (

          <div
            key={timesheet.id}
            onClick={()=>handleTimesheetClick(timesheet.id)}
            className="
            group
            cursor-pointer
            rounded-xl
            border
            bg-card
            p-5
            transition-all
            hover:-translate-y-0.5
            hover:shadow-lg
            "
          >


            <div className="flex items-start justify-between">


              <div>


                <div className="flex items-center gap-3">


                  <h3 className="text-lg font-semibold">
                    {format(
                      new Date(timesheet.startDate),
                      'MMM d'
                    )}
                    {' - '}
                    {format(
                      new Date(timesheet.endDate),
                      'MMM d, yyyy'
                    )}
                  </h3>



                  <StatusBadge status={timesheet.status}/>


                </div>



                <p className="mt-1 text-sm text-muted-foreground">
                  {timesheet.periodType}
                  {' • '}
                  Updated {' '}
                  {format(
                    new Date(timesheet.updatedAt),
                    'MMM d'
                  )}
                </p>


              </div>



              <ChevronRight
                className="
                h-5
                w-5
                text-muted-foreground
                transition
                group-hover:translate-x-1
                "
              />


            </div>





            {/* Progress */}

            <div className="mt-5">

              <div className="mb-2 flex justify-between text-sm">

                <span className="text-muted-foreground">
                  Weekly Progress
                </span>


                <span className="font-medium">
                  {timesheet.totalHours}/40h
                </span>


              </div>


              <div
                className="
                h-2
                overflow-hidden
                rounded-full
                bg-muted
                "
              >

                <div
                  style={{
                    width:`${percentage}%`
                  }}
                  className="
                  h-full
                  rounded-full
                  bg-primary
                  "
                />

              </div>


            </div>





            {/* Metrics */}

            <div
              className="
              mt-5
              grid
              grid-cols-3
              gap-4
              "
            >

              <Metric
                label="Billable"
                value={`${timesheet.billableHours}h`}
              />


              <Metric
                label="Overtime"
                value={`${timesheet.overtimeHours}h`}
              />


              <Metric
                label="Work Plan"
                value={timesheet.hasWorkPlan ? 'Yes' : 'No'}
              />


            </div>


          </div>

          );


        })


      )}

      </div>


    </div>
  );
}





function StatCard({
  title,
  value,
  icon:Icon,
  className
}:any){

return (

<div
className={cn(
`
rounded-xl
border
p-5
`,
className
)}
>

<div className="flex justify-between">

<span className="text-sm text-muted-foreground">
{title}
</span>

<Icon className="h-5 w-5 text-muted-foreground"/>

</div>


<div className="mt-3 text-3xl font-bold">
{value}
</div>


</div>

);

}





function Metric({
label,
value
}:{
label:string;
value:string;
}){

return (

<div>

<p className="text-xs text-muted-foreground">
{label}
</p>

<p className="mt-1 font-semibold">
{value}
</p>

</div>

);

}





function StatusBadge({
status
}:{
status:TimesheetStatus
}){


const styles:any = {

APPROVED:
'bg-green-100 text-green-700',

REJECTED:
'bg-red-100 text-red-700',

DRAFT:
'bg-yellow-100 text-yellow-700',

SUBMITTED:
'bg-blue-100 text-blue-700'

};


return (

<span
className={cn(
`
rounded-full
px-3
py-1
text-xs
font-medium
`,
styles[status]
)}
>

{TIMESHEET_STATUS_LABELS[status]}

</span>

);

}