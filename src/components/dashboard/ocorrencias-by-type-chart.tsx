"use client"

import * as React from "react"
import { Pie, PieChart, Cell } from "recharts"
import type { Ocorrencia } from "@/lib/types"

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
  ChartConfig,
} from "@/components/ui/chart"

interface OcorrenciasByTypeChartProps {
  data: Ocorrencia[];
}

export const chartConfig = {
  value: {
    label: "Ocorrências",
  },
  FALTA: {
    label: "Falta",
    color: "hsl(45, 70%, 80%)", // Pastel Yellow
  },
  "DEVOLUÇÃO": {
    label: "Devolução",
    color: "hsl(210, 70%, 80%)", // Pastel Blue
  },
  AVARIA: {
    label: "Avaria",
    color: "hsl(0, 70%, 80%)", // Pastel Red
  },
  SOBRA: {
    label: "Sobra",
    color: "hsl(140, 70%, 80%)", // Pastel Green
  },
  REPALETIZAÇÃO: {
    label: "Repaletização",
    color: "hsl(300, 70%, 80%)", // Pastel Purple
  },
  Outro: {
    label: "Outro",
    color: "hsl(0, 0%, 80%)", // Pastel Gray
  },
  Total: {
    label: "Total de Ocorrências",
    color: "hsl(220, 5%, 65%)", // Muted Gray
  }
} satisfies ChartConfig

export default function OcorrenciasByTypeChart({ data }: OcorrenciasByTypeChartProps) {
  const occurrencesByType = data.reduce((acc, item) => {
    const type = item.TIPO || "Outro";
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(occurrencesByType).map(([name, value]) => ({
    name,
    value,
    fill: chartConfig[name as keyof typeof chartConfig]?.color || chartConfig.Outro.color,
  })).sort((a, b) => b.value - a.value);

  const totalValue = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.value, 0)
  }, [chartData])

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="items-center pb-0">
        <CardTitle>Ocorrências por Tipo</CardTitle>
        <CardDescription>Distribuição das ocorrências por tipo de problema.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex items-center pb-0">
        <ChartContainer
          config={chartConfig}
          className="w-full aspect-square"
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
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center justify-center gap-1 font-medium leading-none">
          Total de {totalValue} ocorrências
        </div>
        <div className="flex items-center gap-2 leading-none text-muted-foreground">
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {chartData.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5">
                <div
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{
                    backgroundColor: item.fill,
                  }}
                />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}
