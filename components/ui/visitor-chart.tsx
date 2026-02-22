"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import { supabase } from "@/lib/supabaseClient"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export const description = "An interactive area chart"

const chartConfig = {
  India: { label: "India", color: "var(--chart-1)" },
  USA: { label: "USA", color: "var(--chart-2)" },
  Europe: { label: "Europe", color: "var(--chart-3)" },
  Asia: { label: "Asia", color: "var(--chart-4)" },
  Other: { label: "Other", color: "var(--chart-5)" },
} satisfies ChartConfig

const ALL_REGIONS = ["India", "USA", "Europe", "Asia", "Other"]

type RegionData = { date: string } & Record<string, number>

export function ChartAreaInteractive() {
  const [timeRange, setTimeRange] = React.useState("90d")
  const [chartData, setChartData] = React.useState<RegionData[]>([])
  const [loading, setLoading] = React.useState(true)

  const fetchVisitors = React.useCallback(async () => {
    setLoading(true)
    const daysBack = timeRange === "7d" ? 7 : timeRange === "30d" ? 30 : 90
    const since = new Date()
    since.setDate(since.getDate() - daysBack)

    const { data, error } = await supabase
      .from("visitors")
      .select("visited_at, region")
      .gte("visited_at", since.toISOString())
      .order("visited_at", { ascending: true })

    if (error || !data) {
      setLoading(false)
      return
    }

    // Group by date (YYYY-MM-DD) and region
    const dataByDate: Record<string, RegionData> = {}
    data.forEach((row) => {
      const date = row.visited_at.split("T")[0]
      if (!(date in dataByDate)) {
        dataByDate[date] = { date } as RegionData
        ALL_REGIONS.forEach((r) => { dataByDate[date][r] = 0 })
      }
      const region = ALL_REGIONS.includes(row.region) ? row.region : "Other"
      dataByDate[date][region] = (dataByDate[date][region] || 0) + 1
    })

    setChartData(
      Object.values(dataByDate).sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      )
    )
    setLoading(false)
  }, [timeRange])

  React.useEffect(() => {
    fetchVisitors()
  }, [fetchVisitors])

  return (
    <Card className="pt-0">
      <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
        <div className="grid flex-1 gap-1">
          <CardTitle>Visitors From Top Regions</CardTitle>
          <CardDescription>
            {loading ? "Loading..." : `Showing real visitor data for the last ${timeRange === "7d" ? "7 days" : timeRange === "30d" ? "30 days" : "3 months"}`}
          </CardDescription>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger
            className="hidden w-[160px] rounded-lg sm:ml-auto sm:flex"
            aria-label="Select a value"
          >
            <SelectValue placeholder="Last 3 months" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="90d" className="rounded-lg">Last 3 months</SelectItem>
            <SelectItem value="30d" className="rounded-lg">Last 30 days</SelectItem>
            <SelectItem value="7d" className="rounded-lg">Last 7 days</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        {loading ? (
          <div className="h-[60vh] flex items-center justify-center text-muted-foreground text-sm">
            Loading visitor data...
          </div>
        ) : chartData.length === 0 ? (
          <div className="h-[60vh] flex items-center justify-center text-muted-foreground text-sm">
            No visitor data yet. Data will appear here as visitors browse the site.
          </div>
        ) : (
          <ChartContainer config={chartConfig} className="aspect-auto h-[60vh] w-full">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="fillIndia" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="fillUSA" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="fillEurope" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--chart-3)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--chart-3)" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="fillAsia" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--chart-4)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--chart-4)" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="fillOther" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--chart-5)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--chart-5)" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={32}
                tickFormatter={(value) =>
                  new Date(value).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })
                }
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    labelFormatter={(value) =>
                      new Date(value).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })
                    }
                    indicator="dot"
                  />
                }
              />
              <Area dataKey="India" type="natural" fill="url(#fillIndia)" stroke="var(--chart-1)" />
              <Area dataKey="USA" type="natural" fill="url(#fillUSA)" stroke="var(--chart-2)" />
              <Area dataKey="Europe" type="natural" fill="url(#fillEurope)" stroke="var(--chart-3)" />
              <Area dataKey="Asia" type="natural" fill="url(#fillAsia)" stroke="var(--chart-4)" />
              <Area dataKey="Other" type="natural" fill="url(#fillOther)" stroke="var(--chart-5)" />
              <ChartLegend content={<ChartLegendContent />} />
            </AreaChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  )
}
