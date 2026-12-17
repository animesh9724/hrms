/**
 * Page: WFH List
 * Main page component for viewing and managing WFH requests
 */

'use client';

import { useState } from 'react';
import { Button } from '@/shared/ui/button';
import { Card, CardContent } from '@/shared/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import { Home, Plus } from 'lucide-react';
import { useMyWfh } from '../model/useMyWfh';
import { WfhBalanceOverview } from '@/widgets/wfh/wfh-balance-overview';
import { WfhTable } from '@/widgets/wfh/wfh-table';
import { ApplyWfhDialog } from '@/features/wfh/apply-wfh/ui/ApplyWfhDialog';
import { Wfh, WfhStatus } from '@/entities/wfh/model/types';
import { ApplyWfhFormValues } from '@/features/wfh/apply-wfh/model/schema';

export default function WfhListPage() {
  const {
    balance,
    wfhRequests,
    pendingRequests,
    approvers,
    defaultApproverId,
    yearFilter,
    setYearFilter,
  } = useMyWfh();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editWfh, setEditWfh] = useState<Wfh | null>(null);
  const [activeTab, setActiveTab] = useState<string>('pending');

  const handleApplyWfh = () => {
    setEditWfh(null);
    setDialogOpen(true);
  };

  const handleViewWfh = (wfh: Wfh) => {
    if (wfh.status === WfhStatus.PENDING) {
      setEditWfh(wfh);
      setDialogOpen(true);
    }
  };

  const handleRowClick = (wfh: Wfh) => {
    if (wfh.status === WfhStatus.PENDING) {
      setEditWfh(wfh);
      setDialogOpen(true);
    }
  };

  const handleSubmitWfh = (data: ApplyWfhFormValues) => {
    console.log('WFH request submitted:', data);
    // TODO: Implement API call
    setDialogOpen(false);
    setEditWfh(null);
  };

  // Get requests by status
  const approvedRequests = wfhRequests.filter(
    (w) => w.status === WfhStatus.APPROVED
  );
  const rejectedRequests = wfhRequests.filter(
    (w) => w.status === WfhStatus.REJECTED
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight xl:text-3xl">
            <Home className="h-7 w-7 shrink-0 xl:h-8 xl:w-8" />
            Work From Home
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your work from home requests
          </p>
        </div>
        <Button onClick={handleApplyWfh} className="shrink-0 self-start sm:self-auto">
          <Plus className="h-4 w-4 mr-2" />
          Apply WFH
        </Button>
      </div>

      {/* Balance Overview */}
      <WfhBalanceOverview balance={balance} />

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">
                Year
              </label>
              <Select
                value={yearFilter.toString()}
                onValueChange={(value) => setYearFilter(parseInt(value))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2026">2026</SelectItem>
                  <SelectItem value="2025">2025</SelectItem>
                  <SelectItem value="2024">2024</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* WFH Requests Table with Tabs */}
      <Card>
        <CardContent className="pt-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid h-auto min-h-9 w-full grid-cols-2 sm:grid-cols-4">
              <TabsTrigger value="pending">
                Pending ({pendingRequests.length})
              </TabsTrigger>
              <TabsTrigger value="all">
                All ({wfhRequests.length})
              </TabsTrigger>
              <TabsTrigger value="approved">
                Approved ({approvedRequests.length})
              </TabsTrigger>
              <TabsTrigger value="rejected">
                Rejected ({rejectedRequests.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="mt-6">
              <WfhTable
                wfhRequests={pendingRequests}
                onViewWfh={handleViewWfh}
                onRowClick={handleRowClick}
              />
            </TabsContent>

            <TabsContent value="all" className="mt-6">
              <WfhTable
                wfhRequests={wfhRequests}
                onViewWfh={handleViewWfh}
                onRowClick={handleRowClick}
              />
            </TabsContent>

            <TabsContent value="approved" className="mt-6">
              <WfhTable
                wfhRequests={approvedRequests}
                onViewWfh={handleViewWfh}
                onRowClick={handleRowClick}
              />
            </TabsContent>

            <TabsContent value="rejected" className="mt-6">
              <WfhTable
                wfhRequests={rejectedRequests}
                onViewWfh={handleViewWfh}
                onRowClick={handleRowClick}
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Apply WFH Dialog */}
      <ApplyWfhDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={handleSubmitWfh}
        approvers={approvers}
        defaultApproverId={defaultApproverId}
        editWfh={editWfh}
      />
    </div>
  );
}
