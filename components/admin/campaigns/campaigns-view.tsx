"use client";

import { useState } from "react";
import { BarChart3, CalendarDays, ListChecks, Wand2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Automation, CampaignType } from "@/lib/data/types";
import type { CCList } from "@/lib/integrations/constantContact/types";
import { AutomationsList } from "./automations-list";
import { CampaignBuilder } from "./campaign-builder";
import { SendCalendar } from "./send-calendar";
import { ReportsTable } from "./reports-table";

export type CalendarSend = {
  date: string;
  automationId: string;
  name: string;
  channel: Automation["channel"];
  status: Automation["status"];
  approval: Automation["approval"];
};

export type ReportRow = {
  id: string;
  name: string;
  kind: string;
  list: string;
  sentAt: string;
  sends: number;
  openRate: number;
  clickRate: number;
  bounces: number;
  optOuts: number;
  /** SGSF's own check-in completion for that week's email recipients. */
  responseRate: number | null;
  inProgress: boolean;
};

const TABS = ["automations", "builder", "calendar", "reports"] as const;
type Tab = (typeof TABS)[number];

export function CampaignsView({
  automations,
  lists,
  types,
  initialType,
  initialTab,
  smsOptIn,
  programGirls,
  calendar,
  calendarStart,
  today,
  reports,
}: {
  automations: Automation[];
  lists: CCList[];
  types: CampaignType[];
  initialType?: CampaignType;
  initialTab?: string;
  smsOptIn: number;
  programGirls: number;
  calendar: CalendarSend[];
  calendarStart: string;
  today: string;
  reports: ReportRow[];
}) {
  const [tab, setTab] = useState<Tab>(TABS.includes(initialTab as Tab) ? (initialTab as Tab) : "automations");
  const [builderType, setBuilderType] = useState<CampaignType | undefined>(initialType);

  const openBuilder = (type?: CampaignType) => {
    setBuilderType(type);
    setTab("builder");
  };

  return (
    <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)} className="gap-4">
      <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <TabsList className="h-9">
          <TabsTrigger value="automations" className="px-3">
            <ListChecks /> Automations
          </TabsTrigger>
          <TabsTrigger value="builder" className="px-3">
            <Wand2 /> AI builder
          </TabsTrigger>
          <TabsTrigger value="calendar" className="px-3">
            <CalendarDays /> Send calendar
          </TabsTrigger>
          <TabsTrigger value="reports" className="px-3">
            <BarChart3 /> Reports
          </TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="automations">
        <AutomationsList automations={automations} onEdit={(a) => openBuilder(a.type)} onNew={() => openBuilder()} />
      </TabsContent>
      <TabsContent value="builder">
        <CampaignBuilder key={builderType ?? "new"} lists={lists} types={types} initialType={builderType} smsOptIn={smsOptIn} programGirls={programGirls} />
      </TabsContent>
      <TabsContent value="calendar">
        <SendCalendar sends={calendar} start={calendarStart} today={today} />
      </TabsContent>
      <TabsContent value="reports">
        <ReportsTable rows={reports} />
      </TabsContent>
    </Tabs>
  );
}
