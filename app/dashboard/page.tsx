"use client";

import { StatsCard } from "@/components/dashboard/stats-card";
import {
  AnalyticsChart,
  ModelUsageChart,
} from "@/components/dashboard/analytics-chart";
import { RecentActivityTable } from "@/components/dashboard/recent-activity-table";
import { AIToolsGrid } from "@/components/dashboard/ai-tools-grid";
import { FadeUp } from "@/components/animations";
import { MapPin, Star, Activity, TrendingUp } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <FadeUp>
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Dashboard Overview
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor your local SEO performance and manage your business
            listings.
          </p>
        </div>
      </FadeUp>

      {/* Stats Cards */}
      <FadeUp delay={0.1}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Average Ranking"
            value="#3.2"
            change="+2 positions"
            changeType="positive"
            icon={MapPin}
          />
          <StatsCard
            title="Reviews This Month"
            value="48"
            change="+12 new"
            changeType="positive"
            icon={Star}
          />
          <StatsCard
            title="GBP Health Score"
            value="94%"
            change="+5%"
            changeType="positive"
            icon={Activity}
          />
          <StatsCard
            title="Local Visibility"
            value="87%"
            change="+8%"
            changeType="positive"
            icon={TrendingUp}
          />
        </div>
      </FadeUp>

      {/* Charts */}
      <FadeUp delay={0.2}>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <AnalyticsChart />
          </div>
          <ModelUsageChart />
        </div>
      </FadeUp>

      {/* SEO Tools */}
      <FadeUp delay={0.3}>
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Local SEO Tools
          </h2>
          <AIToolsGrid />
        </div>
      </FadeUp>

      {/* Recent Activity */}
      <FadeUp delay={0.4}>
        <RecentActivityTable />
      </FadeUp>
    </div>
  );
}
