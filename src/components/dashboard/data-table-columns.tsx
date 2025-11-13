"use client"

import type { ColumnDef } from "@tanstack/react-table"
import type { Ocorrencia } from "@/lib/types"
import { ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export const columns: ColumnDef<Ocorrencia>[] = [
  {
    accessorKey: "Ocorrencia_ID",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="text-white hover:bg-secondary hover:text-white"
        >
          ID
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
  {
    accessorKey: "TIPO",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="text-white hover:bg-secondary hover:text-white"
        >
          Tipo
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
  {
    accessorKey: "DATA_OCORRENCIA",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="text-white hover:bg-secondary hover:text-white"
        >
          Data
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
  },
  {
    accessorKey: "CLIENTE_NOME",
    header: "Cliente",
  },
  {
    accessorKey: "DESTINO_DESCRI",
    header: "Destino",
  },
  {
    accessorKey: "PRODUTO_NOME",
    header: "Produto",
  },
  {
    accessorKey: "QTD",
    header: "Qtd",
  },
  {
    accessorKey: "Motivo_Descricao",
    header: "Motivo",
  },
]
