import * as React from "react"
import { TrendingUp } from "lucide-react"
import { Label, Pie, PieChart } from "recharts"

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
  { country: "USA", applicants: 275, fill: "var(--color-usa)" },
  { country: "Canada", applicants: 200, fill: "var(--color-canada)" },
  { country: "UK", applicants: 287, fill: "var(--color-uk)" },
  { country: "Australia", applicants: 173, fill: "var(--color-australia)" },
  { country: "Other", applicants: 190, fill: "var(--color-other)" },
]

const chartConfig = {
  applicants: {
    label: "Applicants",
  },
  usa: {
    label: "USA",
    color: "hsl(var(--chart-1))",
  },
  canada: {
    label: "Canada",
    color: "hsl(var(--chart-2))",
  },
  uk: {
    label: "UK",
    color: "hsl(var(--chart-3))",
  },
  australia: {
    label: "Australia",
    color: "hsl(var(--chart-4))",
  },
  other: {
    label: "Other",
    color: "hsl(var(--chart-5))",
  },
} 

export function ApplicantChart() {
  const totalApplicants = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.applicants, 0)
  }, [])

  return (
    <Card className="flex flex-col">
      <CardHeader className="pb-0">
        <CardTitle>Application by Country</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0 flex justify-center items-center">
        <ChartContainer
          config={chartConfig}
          className="aspect-square h-full"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="applicants"
              nameKey="country"
              innerRadius={60}
              strokeWidth={5}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {totalApplicants.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          Applicants
                        </tspan>
                      </text>
                    )
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex gap-2 font-medium leading-none">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        {/* <div className="leading-none text-muted-foreground">
          Showing total applicants for the last 6 months
        </div> */}
      </CardFooter>
    </Card>
  )
}
