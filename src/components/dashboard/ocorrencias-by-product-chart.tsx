"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, LabelList } from "recharts"
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { Ocorrencia } from "@/lib/types"

interface OcorrenciasByProductChartProps {
  data: Ocorrencia[];
}

export default function OcorrenciasByProductChart({ data }: OcorrenciasByProductChartProps) {
  const occurrencesByProduct = data.reduce((acc: { [key: string]: number }, item) => {
    const product = item.PRODUTO_NOME.trim();
    acc[product] = (acc[product] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(occurrencesByProduct)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 10);

  const chartConfig = {
    value: {
      label: "Ocorrências",
      color: "hsl(var(--chart-1))",
    },
  }

  return (
    <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
      <BarChart
        data={chartData}
        layout="vertical"
        margin={{ left: 20, right: 40, top: 5, bottom: 5 }}
      >
        <CartesianGrid horizontal={false} stroke="hsl(var(--border) / 0.5)" />
        <YAxis
          dataKey="name"
          type="category"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          width={250}
          tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }}
        />
        <XAxis dataKey="value" type="number" hide />
        <Tooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar dataKey="value" fill="var(--color-value)" radius={4}>
            <LabelList
                dataKey="value"
                position="right"
                offset={8}
                className="fill-foreground"
                fontSize={12}
            />
        </Bar>
      </BarChart>
    </ChartContainer>
  )
}
