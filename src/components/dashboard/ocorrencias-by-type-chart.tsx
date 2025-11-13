"use client"

import * as React from "react"
import { Pie, PieChart } from "recharts"
import type { Ocorrencia } from "@/lib/types"
import { TrendingUp } from "lucide-react"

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
  Outro: {
    label: "Outro",
    color: "hsl(var(--muted))",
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
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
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
              
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 font-medium leading-none">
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
