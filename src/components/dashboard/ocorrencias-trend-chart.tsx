"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { Ocorrencia } from "@/lib/types"
import { parse, format } from "date-fns"

interface OcorrenciasTrendChartProps {
  data: Ocorrencia[];
}

export default function OcorrenciasTrendChart({ data }: OcorrenciasTrendChartProps) {
  const occurrencesByMonth = data.reduce((acc: { [key: string]: number }, item) => {
    try {
      const date = parse(item.DATA_OCORRENCIA, 'dd/MM/yyyy', new Date());
      const month = format(date, 'MMM/yy');
      acc[month] = (acc[month] || 0) + 1;
    } catch (e) {
      console.error("Invalid date format:", item.DATA_OCORRENCIA);
    }
    return acc;
  }, {});

  const chartData = Object.keys(occurrencesByMonth).map(month => ({
    month,
    occurrences: occurrencesByMonth[month],
  })).sort((a,b) => {
      const [aMonth, aYear] = a.month.split('/');
      const [bMonth, bYear] = b.month.split('/');
      const dateA = new Date(`01 ${aMonth} 20${aYear}`);
      const dateB = new Date(`01 ${bMonth} 20${bYear}`);
      return dateA.getTime() - dateB.getTime();
  });

  const chartConfig = {
    occurrences: {
      label: "Ocorrências",
      color: "hsl(var(--primary))",
    },
  }

  return (
    <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
      <LineChart
        data={chartData}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value}
        />
         <YAxis />
        <Tooltip content={<ChartTooltipContent />} />
        <Line type="monotone" dataKey="occurrences" stroke="var(--color-occurrences)" strokeWidth={2} dot={false} />
      </LineChart>
    </ChartContainer>
  )
}
