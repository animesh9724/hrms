'use client';

import { useState } from 'react';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card';
import { Progress } from '@/shared/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  CircleDot,
  DollarSign,
  ListChecks,
  Pencil,
  Plus,
  ShieldAlert,
  Target,
} from 'lucide-react';
import {
  MilestoneDialog,
  MilestoneProgressDialog,
  type ProjectMilestone,
  type SaveProjectMilestoneProgressInput,
  type SaveProjectMilestoneInput,
} from '@/features/project/manage-milestone';
import {
  RiskDialog,
  type ProjectRisk,
  type SaveProjectRiskInput,
} from '@/features/project/manage-risk';
import {
  BudgetDialog,
  type ProjectBudgetSummary,
  type SaveProjectBudgetInput,
} from '@/features/project/manage-budget';

interface ProjectManagementOverviewProps {
  projectId: string;
}

const INITIAL_MILESTONES: ProjectMilestone[] = [
  { id: 'm1', name: 'Requirements approved', description: 'Baseline HRMS scope and business rules are confirmed.', owner: 'John Smith', startDate: 'Jan 5, 2026', dueDate: 'Jan 20, 2026', progress: 100, status: 'Completed', notes: [{ id: 'mn1', text: 'Business and HR stakeholders signed off on scope.', createdAt: '2026-01-20T10:00:00Z' }] },
  { id: 'm2', name: 'Design system signed off', description: 'Core UI patterns are ready for employee and supervisor flows.', owner: 'Mike Davis', startDate: 'Jan 22, 2026', dueDate: 'Feb 10, 2026', progress: 100, status: 'Completed', notes: [] },
  { id: 'm3', name: 'Employee portal beta', description: 'Pilot-ready employee portal with attendance, leave, WFH, and profile flows.', owner: 'Sarah Johnson', startDate: 'Feb 12, 2026', dueDate: 'Mar 15, 2026', progress: 65, status: 'In progress', notes: [{ id: 'mn2', text: 'Beta scope is stable; pending attendance calendar polish.', createdAt: '2026-03-01T09:30:00Z' }] },
  { id: 'm4', name: 'Production launch', description: 'Go-live readiness for the first HRMS release.', owner: 'Lisa Brown', startDate: 'Mar 16, 2026', dueDate: 'Mar 31, 2026', progress: 15, status: 'At risk', notes: [{ id: 'mn3', text: 'Launch may move if API integration slips.', createdAt: '2026-03-05T11:15:00Z' }] },
];

const INITIAL_RISKS: ProjectRisk[] = [
  { id: 'r1', title: 'API integration timeline', description: 'Delayed attendance and leave APIs could affect beta readiness.', milestoneId: 'm3', level: 'High', owner: 'Mike Davis', status: 'Open', notes: [{ id: 'rn1', text: 'Backend team committed revised endpoint dates.', createdAt: '2026-03-04T13:00:00Z' }] },
  { id: 'r2', title: 'Mobile authentication dependency', description: 'Shared authentication updates may affect mobile sign-in testing.', milestoneId: 'm3', level: 'Medium', owner: 'Sarah Johnson', status: 'Mitigating', notes: [] },
  { id: 'r3', title: 'Test environment capacity', description: 'Limited UAT slots may slow validation if teams overlap.', milestoneId: 'm4', level: 'Low', owner: 'Lisa Brown', status: 'Monitoring', notes: [{ id: 'rn2', text: 'QA added two extra test windows for UAT week.', createdAt: '2026-02-28T16:45:00Z' }] },
];

const INITIAL_BUDGET: ProjectBudgetSummary = {
  approvedBudget: 150000,
  actualSpend: 92400,
  forecastVariance: 8500,
};

const statusVariant = (status: string) => {
  if (status === 'Completed' || status === 'On track') return 'default' as const;
  if (status === 'At risk' || status === 'High' || status === 'Open') return 'destructive' as const;
  return 'secondary' as const;
};

const formatNoteDate = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
};

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
};

export function ProjectManagementOverview({ projectId }: ProjectManagementOverviewProps) {
  const [activeTab, setActiveTab] = useState('milestones');
  const [milestones, setMilestones] = useState<ProjectMilestone[]>(INITIAL_MILESTONES);
  const [risks, setRisks] = useState<ProjectRisk[]>(INITIAL_RISKS);
  const [budget, setBudget] = useState<ProjectBudgetSummary>(INITIAL_BUDGET);
  const [milestoneDialogOpen, setMilestoneDialogOpen] = useState(false);
  const [milestoneProgressDialogOpen, setMilestoneProgressDialogOpen] = useState(false);
  const [riskDialogOpen, setRiskDialogOpen] = useState(false);
  const [budgetDialogOpen, setBudgetDialogOpen] = useState(false);
  const [editingMilestone, setEditingMilestone] = useState<ProjectMilestone | undefined>();
  const [progressMilestone, setProgressMilestone] = useState<ProjectMilestone | undefined>();
  const [editingRisk, setEditingRisk] = useState<ProjectRisk | undefined>();

  const completedMilestones = milestones.filter((milestone) => milestone.status === 'Completed').length;
  const budgetConsumed = budget.approvedBudget > 0
    ? Math.min((budget.actualSpend / budget.approvedBudget) * 100, 100)
    : 0;
  const variancePercent = budget.approvedBudget > 0
    ? Math.abs((budget.forecastVariance / budget.approvedBudget) * 100)
    : 0;

  const getMilestoneName = (milestoneId?: string) => {
    return milestones.find((milestone) => milestone.id === milestoneId)?.name;
  };

  const getMilestoneRisks = (milestoneId: string) => {
    return risks.filter((risk) => risk.milestoneId === milestoneId && risk.status !== 'Resolved');
  };

  const handleAddMilestone = () => {
    setEditingMilestone(undefined);
    setMilestoneDialogOpen(true);
  };

  const handleEditMilestone = (milestone: ProjectMilestone) => {
    setEditingMilestone(milestone);
    setMilestoneDialogOpen(true);
  };

  const handleSaveMilestone = (data: SaveProjectMilestoneInput) => {
    setMilestones((current) => {
      if (!editingMilestone) {
        return [{ ...data, id: `m${Date.now()}` }, ...current];
      }

      return current.map((milestone) =>
        milestone.id === editingMilestone.id ? { ...data, id: milestone.id } : milestone
      );
    });
    setEditingMilestone(undefined);
  };

  const handleUpdateProgress = (milestone: ProjectMilestone) => {
    setProgressMilestone(milestone);
    setMilestoneProgressDialogOpen(true);
  };

  const handleSaveMilestoneProgress = (data: SaveProjectMilestoneProgressInput) => {
    if (!progressMilestone) return;

    setMilestones((current) =>
      current.map((milestone) =>
        milestone.id === progressMilestone.id ? { ...milestone, ...data } : milestone
      )
    );
    setProgressMilestone(undefined);
  };

  const handleAddRisk = () => {
    setEditingRisk(undefined);
    setRiskDialogOpen(true);
  };

  const handleEditRisk = (risk: ProjectRisk) => {
    setEditingRisk(risk);
    setRiskDialogOpen(true);
  };

  const handleSaveRisk = (data: SaveProjectRiskInput) => {
    setRisks((current) => {
      if (!editingRisk) {
        return [{ ...data, id: `r${Date.now()}` }, ...current];
      }

      return current.map((risk) =>
        risk.id === editingRisk.id ? { ...data, id: risk.id } : risk
      );
    });
    setEditingRisk(undefined);
  };

  const handleSaveBudget = (data: SaveProjectBudgetInput) => {
    setBudget(data);
  };

  return (
    <>
      <Card>
        <CardHeader className="border-b bg-muted/20">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <CardTitle>Project Management</CardTitle>
              <CardDescription>Track high-level milestones, risks, and budget health.</CardDescription>
            </div>
            <Badge variant="outline">Project {projectId}</Badge>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid h-auto w-full grid-cols-3">
              <TabsTrigger value="milestones">
                <ListChecks className="mr-2 h-4 w-4" />
                Milestones
              </TabsTrigger>
              <TabsTrigger value="risks">
                <ShieldAlert className="mr-2 h-4 w-4" />
                Risks
              </TabsTrigger>
              <TabsTrigger value="budget">
                <DollarSign className="mr-2 h-4 w-4" />
                Budget
              </TabsTrigger>
            </TabsList>

            <TabsContent value="milestones" className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  {completedMilestones} of {milestones.length} milestones completed
                </div>
                <Button size="sm" onClick={handleAddMilestone}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add milestone
                </Button>
              </div>
              {milestones.map((milestone) => (
                <div key={milestone.id} className="rounded-md border p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      {milestone.status === 'Completed' ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 text-primary" />
                      ) : (
                        <CircleDot className="mt-0.5 h-5 w-5 text-muted-foreground" />
                      )}
                      <div>
                        <div className="font-medium">{milestone.name}</div>
                        {milestone.description && (
                          <div className="mt-1 text-sm text-muted-foreground">{milestone.description}</div>
                        )}
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                          <span>Owner: {milestone.owner}</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            Start {milestone.startDate}
                          </span>
                          <span>Due {milestone.dueDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={statusVariant(milestone.status)}>{milestone.status}</Badge>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleUpdateProgress(milestone)}
                      >
                        Update progress
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => handleEditMilestone(milestone)}
                        aria-label={`Edit ${milestone.name}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <Progress value={milestone.progress} className="h-2" />
                    <span className="w-10 text-right text-sm font-medium">{milestone.progress}%</span>
                  </div>
                  {getMilestoneRisks(milestone.id).length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {getMilestoneRisks(milestone.id).map((risk) => (
                        <Badge key={risk.id} variant={statusVariant(risk.level)}>
                          {risk.level} risk: {risk.title}
                        </Badge>
                      ))}
                    </div>
                  )}
                  {milestone.notes.length > 0 && (
                    <div className="mt-4 space-y-2 border-t pt-3">
                      <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Notes</div>
                      {milestone.notes.map((note) => (
                        <div key={note.id} className="rounded-md bg-muted/40 px-3 py-2 text-sm">
                          <div className="text-foreground">{note.text}</div>
                          <div className="mt-1 text-xs text-muted-foreground">{formatNoteDate(note.createdAt)}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </TabsContent>

            <TabsContent value="risks" className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">{risks.length} active risks and issues</div>
                <Button size="sm" onClick={handleAddRisk}>
                  <Plus className="mr-2 h-4 w-4" />
                  Log risk
                </Button>
              </div>
              {risks.map((risk) => (
                <div key={risk.id} className="flex flex-wrap items-center justify-between gap-3 rounded-md border p-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="mt-0.5 h-5 w-5 text-destructive" />
                      <div>
                        <div className="font-medium">{risk.title}</div>
                        {risk.description && (
                          <div className="mt-1 text-sm text-muted-foreground">{risk.description}</div>
                        )}
                        <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
                          <span>Owner: {risk.owner}</span>
                          {risk.milestoneId && <span>Milestone: {getMilestoneName(risk.milestoneId) ?? 'Unknown milestone'}</span>}
                        </div>
                      </div>
                    </div>
                    {risk.notes.length > 0 && (
                      <div className="mt-4 space-y-2 pl-8">
                        <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Notes</div>
                        {risk.notes.map((note) => (
                          <div key={note.id} className="rounded-md bg-muted/40 px-3 py-2 text-sm">
                            <div className="text-foreground">{note.text}</div>
                            <div className="mt-1 text-xs text-muted-foreground">{formatNoteDate(note.createdAt)}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={statusVariant(risk.level)}>{risk.level}</Badge>
                    <Badge variant="outline">{risk.status}</Badge>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => handleEditRisk(risk)}
                      aria-label={`Edit ${risk.title}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </TabsContent>

            <TabsContent value="budget" className="mt-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">High-level project budget health</div>
                <Button size="sm" onClick={() => setBudgetDialogOpen(true)}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Update budget
                </Button>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-md border p-4">
                  <div className="text-sm text-muted-foreground">Approved budget</div>
                  <div className="mt-1 text-2xl font-semibold">{formatCurrency(budget.approvedBudget)}</div>
                </div>
                <div className="rounded-md border p-4">
                  <div className="text-sm text-muted-foreground">Actual spend</div>
                  <div className="mt-1 text-2xl font-semibold">{formatCurrency(budget.actualSpend)}</div>
                </div>
                <div className="rounded-md border p-4">
                  <div className="text-sm text-muted-foreground">Forecast variance</div>
                  <div className="mt-1 text-2xl font-semibold text-destructive">
                    {budget.forecastVariance >= 0 ? '+' : ''}{formatCurrency(budget.forecastVariance)}
                  </div>
                </div>
              </div>
              <div className="rounded-md border p-4">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium">Budget consumed</span>
                  <span>{budgetConsumed.toFixed(1)}%</span>
                </div>
                <Progress value={budgetConsumed} className="h-3" />
                <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <Target className="h-4 w-4 text-destructive" />
                  Forecast is {budget.forecastVariance >= 0 ? 'above' : 'below'} the approved budget by {variancePercent.toFixed(1)}%.
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <MilestoneDialog
        open={milestoneDialogOpen}
        onOpenChange={setMilestoneDialogOpen}
        milestone={editingMilestone}
        onSave={handleSaveMilestone}
      />
      <MilestoneProgressDialog
        open={milestoneProgressDialogOpen}
        onOpenChange={setMilestoneProgressDialogOpen}
        milestone={progressMilestone}
        onSave={handleSaveMilestoneProgress}
      />
      <RiskDialog
        open={riskDialogOpen}
        onOpenChange={setRiskDialogOpen}
        risk={editingRisk}
        milestones={milestones}
        onSave={handleSaveRisk}
      />
      <BudgetDialog
        open={budgetDialogOpen}
        onOpenChange={setBudgetDialogOpen}
        budget={budget}
        onSave={handleSaveBudget}
      />
    </>
  );
}
