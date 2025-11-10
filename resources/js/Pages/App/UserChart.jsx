import { TrendingUp } from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
const chartData = [
  { month: "January", applied: 186, contacted: 80 },
  { month: "February", applied: 305, contacted: 200 },
  { month: "March", applied: 237, contacted: 120 },
  { month: "April", applied: 73, contacted: 190 },
  { month: "May", applied: 209, contacted: 130 },
  { month: "June", applied: 214, contacted: 140 },
]

const chartConfig = {
  applied: {
    label: "Applied",
    color: "hsl(var(--chart-1))",
  },
  contacted: {
    label: "Contacted",
    color: "hsl(var(--chart-2))",
  },
}

export function UserChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>User Chart</CardTitle>
        <CardDescription>
          Showing total students applied vs contacted for the last 6 months
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Area
              dataKey="contacted"
              type="natural"
              fill="var(--color-contacted)"
              fillOpacity={0.4}
              stroke="var(--color-contacted)"
              stackId="a"
            />
            <Area
              dataKey="applied"
              type="natural"
              fill="var(--color-applied)"
              fillOpacity={0.4}
              stroke="var(--color-applied)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 font-medium leading-none">
              Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
            </div>
            <div className="flex items-center gap-2 leading-none text-muted-foreground">
              January - June 2024
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}
