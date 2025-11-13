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

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Total de Ocorrências
          </CardTitle>
          <AlertCircle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalOcorrencias}</div>
          <p className="text-xs text-muted-foreground">
            Total de registros no período
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Faltas</CardTitle>
          <Archive className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalFaltas}</div>
          <p className="text-xs text-muted-foreground">
            Produtos em falta na entrega
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avarias</CardTitle>
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalAvarias}</div>
          <p className="text-xs text-muted-foreground">
            Produtos danificados
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Devoluções</CardTitle>
          <Truck className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalDevolucoes}</div>
          <p className="text-xs text-muted-foreground">
            Entregas devolvidas
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
