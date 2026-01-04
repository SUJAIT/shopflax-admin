 
import { columns } from "./columns"
import CategoryTable from "./category-table"
import CategoryToolbar from "./category-toolbar"
import { apiFetch } from "@/app/lib/api"
 

export default async function CategoriesPage() {
  const res = await apiFetch(
    `${process.env.NEXT_PUBLIC_API_URL}/categories`
  )

  return (
    <div>
      <CategoryToolbar meta={res.meta} />
      <CategoryTable columns={columns} data={res.data} />
    </div>
  )
}
