import {
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  FolderKanban,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";

import { Button } from "@/shared/ui/button";
import { Progress } from "@/shared/ui/progress";
import { Badge } from "@/shared/ui/badge";

import { cn } from "@/shared/lib/utils";
import type { Project } from "../../model";


interface MyProjectsSummaryProps {
  projects: Project[];
  onViewAll?: () => void;
}


export default function MyProjectsSummary({
  projects,
  onViewAll,
}: MyProjectsSummaryProps) {


  const getDaysLeft = (deadline:string)=>{
    return Math.ceil(
      (new Date(deadline).getTime() - Date.now()) /
      (1000 * 60 * 60 * 24)
    );
  };


  return (
   <Card className="border shadow-sm">

  <CardHeader className="p-0">
  <div className="flex items-center justify-between border-b bg-muted/40 p-5">
    
    <div className="flex items-center gap-4">

      {/* Project Icon */}
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <FolderKanban className="h-7 w-7" />
      </div>


      <div>
        <h2 className="text-lg font-semibold text-foreground">
          My Projects
        </h2>

        <p className="text-sm text-muted-foreground">
          Track your assigned projects, progress, and upcoming deadlines.
        </p>
      </div>

    </div>

  </div>
</CardHeader>


  <CardContent className="space-y-0 p-0">

    {projects.length === 0 ? (

      <div className="
        flex h-36
        items-center justify-center
        text-sm text-muted-foreground
      ">
        No active projects
      </div>

    ) : (

      <div className="divide-y">

        {projects.map((project) => {

          const daysLeft = getDaysLeft(project.deadline);

          const overdue = daysLeft < 0;
          const urgent = daysLeft <= 3 && daysLeft >= 0;


          return (
            <div
              key={project.id}
              className="
                group
                px-5 py-4
                transition
                hover:bg-muted/40
              "
            >

              <div className="flex gap-3">

                {/* Project icon */}
                <div
                  className="
                    mt-1
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-primary/10
                    text-primary
                  "
                >
                  <FolderKanban className="h-5 w-5"/>
                </div>


                <div className="flex-1">


                  {/* Title */}
                  <div className="
                    flex
                    items-center
                    justify-between
                  ">

                    <h3
                      className="
                        text-sm
                        font-semibold
                        transition-colors
                        group-hover:text-primary
                      "
                    >
                      {project.name}
                    </h3>


                    <Badge
                      variant="secondary"
                      className="text-[11px]"
                    >
                      {project.status}
                    </Badge>

                  </div>



                  {/* Progress */}
                  <div className="mt-3">

                    <div className="
                      mb-1
                      flex
                      justify-between
                      text-xs
                    ">
                      <span className="text-muted-foreground">
                        Progress
                      </span>

                      <span className="font-medium">
                        {project.progress}%
                      </span>
                    </div>


                    <Progress
                      value={project.progress}
                      className="h-1.5"
                    />

                  </div>



                  {/* Footer */}
                  <div className="
                    mt-3
                    flex
                    justify-between
                    text-xs
                    text-muted-foreground
                  ">

                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5"/>

                      {new Date(project.deadline)
                        .toLocaleDateString(
                          "en-US",
                          {
                            month:"short",
                            day:"numeric"
                          }
                        )}
                    </span>


                    <span
                      className={cn(
                        "flex items-center gap-1",
                        urgent && "text-primary font-medium",
                        overdue && "text-destructive font-medium"
                      )}
                    >
                      <Clock className="h-3.5 w-3.5"/>

                      {overdue
                        ? `${Math.abs(daysLeft)}d overdue`
                        : `${daysLeft}d left`
                      }

                    </span>

                  </div>

                </div>

              </div>

            </div>
          );
        })}

      </div>

    )}


    {/* Footer action */}
    {projects.length > 0 && (
      <div className="flex justify-end border-t px-5 py-3 bg-muted/30 p-4">

         <Button className="gap-2">
          View All
          <ArrowRight className="h-4 w-4" />
        </Button>

      </div>
    )}

  </CardContent>

</Card>
  );
}