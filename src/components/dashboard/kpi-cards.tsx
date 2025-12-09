"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { AlertCircle, Archive, Truck, AlertTriangle } from "lucide-react"
import type { Ocorrencia } from "@/lib/types"
import { chartConfig } from "./ocorrencias-by-type-chart";
import { cn } from "@/lib/utils";


interface KpiCardsProps {
  data: Ocorrencia[];
}

export default function KpiCards({ data }: KpiCardsProps) {
  const totalOcorrencias = data.length;
  const totalFaltas = data.filter(item => item.TIPO === 'FALTA').length;
  const totalAvarias = data.filter(item => item.TIPO === 'AVARIA').length;
  const totalDevolucoes = data.filter(item => item.TIPO === 'DEVOLUÇÃO').length;

  const CardItem = ({ title, value, icon: Icon, description, color }: { title: string, value: number, icon: React.ElementType, description: string, color?: string }) => (
    <Card className="flex flex-col" style={{ backgroundColor: color }}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-end">
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">
          {description}
        </p>
      </CardContent>
    </Card>
  )

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <CardItem title="Total de Ocorrências" value={totalOcorrencias} icon={AlertCircle} description="Total de registros no período" color={chartConfig.Total.color} />
      <CardItem title="Faltas" value={totalFaltas} icon={Archive} description="Produtos em falta na entrega" color={chartConfig.FALTA.color} />
      <CardItem title="Avarias" value={totalAvarias} icon={AlertTriangle} description="Produtos danificados" color={chartConfig.AVARIA.color} />
      <CardItem title="Devoluções" value={totalDevolucoes} icon={Truck} description="Entregas devolvidas" color={chartConfig.DEVOLUÇÃO.color} />
    </div>
  )
}
