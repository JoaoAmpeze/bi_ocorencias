"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { AlertCircle, Archive, Truck, AlertTriangle } from "lucide-react"
import type { Ocorrencia } from "@/lib/types"

interface KpiCardsProps {
  data: Ocorrencia[];
}

export default function KpiCards({ data }: KpiCardsProps) {
  const totalOcorrencias = data.length;
  const totalFaltas = data.filter(item => item.TIPO === 'FALTA').length;
  const totalAvarias = data.filter(item => item.TIPO === 'AVARIA').length;
  const totalDevolucoes = data.filter(item => item.TIPO === 'DEVOLUÇÃO').length;

  const CardItem = ({ title, value, icon: Icon, description }: { title: string, value: number, icon: React.ElementType, description: string }) => (
    <Card className="bg-transparent border-border">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-white">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-white/70" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-white">{value}</div>
        <p className="text-xs text-white/70">
          {description}
        </p>
      </CardContent>
    </Card>
  )

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <CardItem title="Total de Ocorrências" value={totalOcorrencias} icon={AlertCircle} description="Total de registros no período" />
      <CardItem title="Faltas" value={totalFaltas} icon={Archive} description="Produtos em falta na entrega" />
      <CardItem title="Avarias" value={totalAvarias} icon={AlertTriangle} description="Produtos danificados" />
      <CardItem title="Devoluções" value={totalDevolucoes} icon={Truck} description="Entregas devolvidas" />
    </div>
  )
}
