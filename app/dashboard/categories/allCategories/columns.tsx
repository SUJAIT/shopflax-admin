"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Category } from "../../../lib/types"
import { Badge } from "@/components/ui/badge"
import CategoryActions from "./category-actions"
 
export const columns: ColumnDef<Category>[] = [
  {
    accessorKey: "icon",
    header: "Icon",
    cell: ({ row }) => (
      <span className="font-mono text-sm">{row.original.icon}</span>
    ),
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "slug",
    header: "Slug",
  },
  {
    accessorKey: "isActive",
    header: "Status",
    cell: ({ row }) => (
      <Badge variant={row.original.isActive ? "default" : "secondary"}>
        {row.original.isActive ? "Active" : "Inactive"}
      </Badge>
    ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => <CategoryActions category={row.original} />,
  },
]
