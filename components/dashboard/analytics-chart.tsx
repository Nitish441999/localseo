"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const rankingData = [
  { name: "Week 1", value: 8 },
  { name: "Week 2", value: 6 },
  { name: "Week 3", value: 5 },
  { name: "Week 4", value: 4 },
  { name: "Week 5", value: 3 },
  { name: "Week 6", value: 3 },
  { name: "Week 7", value: 2 },
];

const keywordData = [
  { name: "plumber near me", value: 1 },
  { name: "emergency plumber", value: 2 },
  { name: "24hr plumbing", value: 3 },
  { name: "pipe repair", value: 4 },
  { name: "drain cleaning", value: 5 },
];

export function AnalyticsChart() {
  return (
    <Card className="bg-card/50 border-border/50">
      <CardHeader>
        <CardTitle className="text-foreground">Ranking Progress</CardTitle>
      </CardHeader>
      <CardContent>
        {/* FIX: inline style guarantees Recharts gets a non-zero height */}
        <div style={{ width: "100%", height: 320, minWidth: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={rankingData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="oklch(0.55 0.25 285)"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor="oklch(0.55 0.25 285)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.28 0.015 285)"
              />
              <XAxis
                dataKey="name"
                stroke="oklch(0.65 0.02 285)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="oklch(0.65 0.02 285)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                reversed
                domain={[1, 10]}
                tickFormatter={(value) => `#${value}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.18 0.008 285)",
                  border: "1px solid oklch(0.28 0.015 285)",
                  borderRadius: "12px",
                  color: "oklch(0.985 0 0)",
                }}
                formatter={(value) => [`Position #${value}`, "Avg Ranking"]}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="oklch(0.55 0.25 285)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorValue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

export function ModelUsageChart() {
  return (
    <Card className="bg-card/50 border-border/50">
      <CardHeader>
        <CardTitle className="text-foreground">Top Keywords</CardTitle>
      </CardHeader>
      <CardContent>
        {/* FIX: inline style guarantees Recharts gets a non-zero height */}
        <div style={{ width: "100%", height: 320, minWidth: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={keywordData} layout="vertical">
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.28 0.015 285)"
                horizontal={false}
              />
              <XAxis
                type="number"
                stroke="oklch(0.65 0.02 285)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                reversed
                domain={[1, 10]}
                tickFormatter={(value) => `#${value}`}
              />
              <YAxis
                type="category"
                dataKey="name"
                stroke="oklch(0.65 0.02 285)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                width={100}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.18 0.008 285)",
                  border: "1px solid oklch(0.28 0.015 285)",
                  borderRadius: "12px",
                  color: "oklch(0.985 0 0)",
                }}
                formatter={(value) => [`Position #${value}`, "Ranking"]}
              />
              <Bar
                dataKey="value"
                fill="oklch(0.55 0.25 285)"
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
