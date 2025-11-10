import * as React from "react"
import { PieChartCard } from "./PieChartCard"

const chartData = [
  { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
  { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
  { browser: "firefox", visitors: 287, fill: "var(--color-firefox)" },
  { browser: "edge", visitors: 173, fill: "var(--color-edge)" },
  { browser: "other", visitors: 190, fill: "var(--color-other)" },
]


export function ParentComponent() {
  return (
    <PieChartCard 
      chartData={chartData} 
      title="Application by Country" 
      description="January - June 2024" 
      footerText="Trending up by 5.2% this month" 
      dataKey="visitors" 
      nameKey="browser" 
    />
  )
}