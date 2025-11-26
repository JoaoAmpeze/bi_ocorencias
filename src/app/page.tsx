
"use client";

import { useState, useMemo, useEffect } from 'react';
import type { DateRange } from 'react-day-picker';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { CalendarIcon, Download, Filter, AreaChart, BarChart, LayoutDashboard, Truck, Package } from 'lucide-react';
import { format, parse, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear, startOfDay } from 'date-fns';
import Image from 'next/image';

import type { Ocorrencia } from '@/lib/types';
import { ocorrencias } from '@/lib/delivery-data';
import { DataTable } from '@/components/dashboard/data-table';
import { columns } from '@/components/dashboard/data-table-columns';
import KpiCards from '@/components/dashboard/kpi-cards';
import OcorrenciasByTypeChart from '@/components/dashboard/ocorrencias-by-type-chart';
import OcorrenciasTrendChart from '@/components/dashboard/ocorrencias-trend-chart';
import OcorrenciasByDestinationChart from '@/components/dashboard/ocorrencias-by-destination-chart';
import OcorrenciasByProductChart from '@/components/dashboard/ocorrencias-by-product-chart';


export default function DashboardPage() {
  const [date, setDate] = useState<DateRange | undefined>();
  const [ocorrenciaType, setOcorrenciaType] = useState<string>('all');
  const [client, setClient] = useState<string>('all');
  const [lastUpdate, setLastUpdate] = useState('');

  useEffect(() => {
    setLastUpdate(new Date().toLocaleString('pt-BR'));
  }, []);

  const availableDates = useMemo(() => {
    const dates = new Set<number>();
    ocorrencias.forEach((item) => {
      try {
        const itemDate = parse(item.DATA_OCORRENCIA, 'dd/MM/yyyy', new Date());
        dates.add(startOfDay(itemDate).getTime());
      } catch (e) {
        // Ignore invalid dates
      }
    });
    return dates;
  }, []);

  const uniqueClients = useMemo(() => {
    const clients = new Set(ocorrencias.map((item) => item.CLIENTE_NOME));
    return ['all', ...Array.from(clients)];
  }, []);

  const uniqueTypes = useMemo(() => {
    const types = new Set(ocorrencias.map((item) => item.TIPO));
    return ['all', ...Array.from(types)];
  }, []);

  const filteredData = useMemo(() => {
    return ocorrencias.filter((item) => {
      const itemDate = parse(item.DATA_OCORRENCIA, 'dd/MM/yyyy', new Date());

      const dateFilter =
        !date ||
        !date.from ||
        (itemDate >= date.from && (!date.to || itemDate <= date.to));

      const typeFilter =
        ocorrenciaType === 'all' || item.TIPO === ocorrenciaType;

      const clientFilter = client === 'all' || item.CLIENTE_NOME === client;

      return dateFilter && typeFilter && clientFilter;
    });
  }, [date, ocorrenciaType, client]);

  const handleExport = () => {
    const csvHeader = Object.keys(ocorrencias[0]).join(',') + '\n';
    const csvRows = filteredData
      .map((row) =>
        Object.values(row)
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(',')
      )
      .join('\n');

    const csvContent = csvHeader + csvRows;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.href) {
      URL.revokeObjectURL(link.href);
    }
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute('download', 'ocorrencias_export.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  return (
    <div className="min-h-screen w-full flex flex-col bg-background">
      <header className="bg-card/50 backdrop-blur-sm p-4 border-b border-border sticky top-0 z-10">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-200/80 p-2 rounded-lg">
                <Truck className="text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">PERFORMANCE FATURAMENTO</h1>
            </div>
            <div className="flex items-center gap-2">
               <div className="text-xs text-right text-white/70">
                <p>Última Atualização</p>
                <p className="font-semibold">{lastUpdate}</p>
              </div>
              <Button onClick={handleExport} variant="secondary">
                <Download className="mr-2 h-4 w-4" />
                Exportar CSV
              </Button>
            </div>
        </div>
      </header>
      <main className="flex-1 relative">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/truck.png"
            alt="Truck"
            fill
            className="object-cover object-right-bottom opacity-20"
            data-ai-hint="truck logistics"
          />
        </div>
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6 relative">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="lg:col-span-4 bg-transparent border-border">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-white">Filtros</CardTitle>
                        <Filter className="h-4 w-4 text-white/70" />
                    </CardHeader>
                    <CardContent className="grid md:grid-cols-3 gap-4">
                        <Popover>
                        <PopoverTrigger asChild>
                            <Button
                            id="date"
                            variant={"secondary"}
                            className="w-full justify-start text-left font-normal"
                            >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date?.from ? (
                                date.to ? (
                                <>
                                    {format(date.from, "LLL dd, y")} -{" "}
                                    {format(date.to, "LLL dd, y")}
                                </>
                                ) : (
                                format(date.from, "LLL dd, y")
                                )
                            ) : (
                                <span>Selecione o período</span>
                            )}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="flex w-auto flex-col space-y-2 p-2" align="start">
                            <div className="flex space-x-1">
                              <Button variant="outline" size="sm" onClick={() => setDate({ from: startOfWeek(new Date()), to: endOfWeek(new Date()) })}>Esta Semana</Button>
                              <Button variant="outline" size="sm" onClick={() => setDate({ from: startOfMonth(new Date()), to: endOfMonth(new Date()) })}>Este Mês</Button>
                              <Button variant="outline" size="sm" onClick={() => setDate({ from: startOfYear(new Date()), to: endOfYear(new Date()) })}>Este Ano</Button>
                            </div>
                            <div className="rounded-md border">
                              <Calendar
                                initialFocus
                                mode="range"
                                defaultMonth={date?.from}
                                selected={date}
                                onSelect={setDate}
                                numberOfMonths={2}
                                disabled={(day) => !availableDates.has(startOfDay(day).getTime())}
                              />
                            </div>
                        </PopoverContent>
                        </Popover>

                        <Select value={ocorrenciaType} onValueChange={setOcorrenciaType}>
                        <SelectTrigger className="bg-secondary border-none">
                            <SelectValue placeholder="Tipo de ocorrência" />
                        </SelectTrigger>
                        <SelectContent>
                            {uniqueTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                                {type === 'all' ? 'Todos os Tipos' : type}
                            </SelectItem>
                            ))}
                        </SelectContent>
                        </Select>

                        <Select value={client} onValueChange={setClient}>
                        <SelectTrigger className="bg-secondary border-none">
                            <SelectValue placeholder="Selecione um cliente" />
                        </SelectTrigger>
                        <SelectContent>
                            {uniqueClients.map((c) => (
                            <SelectItem key={c} value={c}>
                                {c === 'all' ? 'Todos os Clientes' : c}
                            </SelectItem>
                            ))}
                        </SelectContent>
                        </Select>
                    </CardContent>
                </Card>
            </div>
            
            <Separator className="bg-white/10" />

            <KpiCards data={filteredData} />
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
              <Card className="col-span-12 lg:col-span-4 bg-transparent border-border">
                <CardHeader>
                  <CardTitle className="flex items-center text-white"><AreaChart className="mr-2"/>Ocorrências por Dia</CardTitle>
                  <CardDescription className="text-white/70">
                    Tendência de ocorrências de entregas ao longo do tempo.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                  <OcorrenciasTrendChart data={filteredData} />
                </CardContent>
              </Card>
              <div className="col-span-12 lg:col-span-3">
                <OcorrenciasByTypeChart data={filteredData} />
              </div>
            </div>

            <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
              <Card className="bg-transparent border-border">
                <CardHeader>
                  <CardTitle className="flex items-center text-white"><BarChart className="mr-2"/>Top 10 Destinos com Ocorrências</CardTitle>
                  <CardDescription className="text-white/70">
                    Cidades de destino com maior número de ocorrências.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <OcorrenciasByDestinationChart data={filteredData} />
                </CardContent>
              </Card>
               <Card className="bg-transparent border-border">
                <CardHeader>
                  <CardTitle className="flex items-center text-white"><Package className="mr-2"/>Top 10 Produtos com Ocorrências</CardTitle>
                  <CardDescription className="text-white/70">
                    Produtos com maior número de ocorrências.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <OcorrenciasByProductChart data={filteredData} />
                </CardContent>
              </Card>
            </div>
            
            <Separator className="bg-white/10" />

            <Card className="bg-transparent border-border">
              <CardHeader>
                <CardTitle className="text-white">Detalhes das Ocorrências</CardTitle>
                <CardDescription className="text-white/70">
                  Explore os dados detalhados de cada ocorrência de entrega.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DataTable columns={columns} data={filteredData} />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

    

    