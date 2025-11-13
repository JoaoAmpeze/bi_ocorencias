"use client"

import * as React from "react"
import { Pie, PieChart, Sector } from "recharts"
import type { Ocorrencia } from "@/lib/types"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

interface OcorrenciasByTypeChartProps {
  data: Ocorrencia[];
}

const chartConfig = {
  value: {
    label: "Ocorrências",
  },
  FALTA: {
    label: "Falta",
    color: "hsl(var(--chart-1))",
  },
  "DEVOLUÇÃO": {
    label: "Devolução",
    color: "hsl(var(--chart-2))",
  },
  AVARIA: {
    label: "Avaria",
    color: "hsl(var(--chart-3))",
  },
  SOBRA: {
    label: "Sobra",
    color: "hsl(var(--chart-4))",
  },
  REPALETIZAÇÃO: {
    label: "Repaletização",
    color: "hsl(var(--chart-5))",
  },
} satisfies React.ComponentProps<typeof ChartContainer>["config"]

export default function OcorrenciasByTypeChart({ data }: OcorrenciasByTypeChartProps) {
  const occurrencesByType = data.reduce((acc, item) => {
    const type = item.TIPO || "Outro";
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(occurrencesByType).map(([name, value]) => ({
    name,
    value,
    fill: chartConfig[name as keyof typeof chartConfig]?.color || "hsl(var(--muted))",
  }));

  const total = React.useMemo(() => chartData.reduce((acc, curr) => acc + curr.value, 0), [chartData]);

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square max-h-[350px]"
    >
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          innerRadius="60%"
          strokeWidth={5}
          activeIndex={0}
          activeShape={({ outerRadius = 0, ...props }) => (
            <g>
              <Sector {...props} outerRadius={outerRadius + 10} />
              <Sector
                {...props}
                outerRadius={outerRadius + 20}
                innerRadius={outerRadius + 12}
              />
            </g>
          )}
        >
        </Pie>
         <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-foreground text-3xl font-bold"
        >
          {total.toLocaleString()}
        </text>
      </PieChart>
    </ChartContainer>
  )
}
