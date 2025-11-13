"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { Ocorrencia } from "@/lib/types"
import { parse, format, compareAsc } from "date-fns"

interface OcorrenciasTrendChartProps {
  data: Ocorrencia[];
}

export default function OcorrenciasTrendChart({ data }: OcorrenciasTrendChartProps) {
  const occurrencesByDay = data.reduce((acc: { [key: string]: number }, item) => {
    try {
      const date = parse(item.DATA_OCORRENCIA, 'dd/MM/yyyy', new Date());
      const day = format(date, 'dd/MM/yy');
      acc[day] = (acc[day] || 0) + 1;
    } catch (e) {
      console.error("Invalid date format:", item.DATA_OCORRENCIA);
    }
    return acc;
  }, {});

  const chartData = Object.keys(occurrencesByDay).map(day => ({
    date: day,
    occurrences: occurrencesByDay[day],
  })).sort((a,b) => {
      const dateA = parse(a.date, 'dd/MM/yy', new Date());
      const dateB = parse(b.date, 'dd/MM/yy', new Date());
      return compareAsc(dateA, dateB);
  });

  const chartConfig = {
    occurrences: {
      label: "Ocorrências",
      color: "hsl(var(--chart-1))",
    },
  }

  if (chartData.length <= 1) {
    return (
      <div className="flex items-center justify-center min-h-[300px] w-full text-muted-foreground">
        Dados insuficientes para exibir a tendência.
      </div>
    );
  }

  return (
    <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
      <AreaChart
        data={chartData}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid vertical={false} stroke="hsl(var(--border) / 0.5)" />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value.split('/')[0]}
          interval="preserveStartEnd"
          tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }}
        />
         <YAxis tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }} />
        <Tooltip content={<ChartTooltipContent />} />
        <defs>
          <linearGradient id="fillOccurrences" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="var(--color-occurrences)"
              stopOpacity={0.8}
            />
            <stop
              offset="95%"
              stopColor="var(--color-occurrences)"
              stopOpacity={0.1}
            />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="occurrences" stroke="var(--color-occurrences)" strokeWidth={2} fill="url(#fillOccurrences)" />
      </AreaChart>
    </ChartContainer>
  )
}
