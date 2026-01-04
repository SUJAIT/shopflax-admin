/* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { apiFetchServer } from "@/app/lib/api.server"
// import CategoryUpdateForm from "@/components/category/CategoryUpdateForm"

// interface Props {
//   params: {
//     categoryId: string
//   }
// }

// export default async function CategoryUpdatePage({ params }: Props) {
//   const res = await apiFetchServer<{
//     success: boolean
//     data: any
//   }>(`${process.env.NEXT_PUBLIC_API_URL}/categories/${params.categoryId}`)

//   return (
//     <div className="max-w-xl">
//       <h1 className="text-2xl font-bold mb-4">Update Category</h1>
//       <CategoryUpdateForm category={res.data} />
//     </div>
//   )
// }


// app/dashboard/categories/[categoryId]/page.tsx
import { apiFetchServer } from "@/app/lib/api.server"
import CategoryUpdateForm from "@/components/category/CategoryUpdateForm"

interface Props {
  params: {
    categoryId: string
  }
}

export default async function CategoryUpdatePage({ params }: Props) {
  const res = await apiFetchServer<{
    success: boolean
    data: any
  }>(
    `${process.env.NEXT_PUBLIC_API_URL}/categories/${params.categoryId}`
  )

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold mb-4">Update Category</h1>
      <CategoryUpdateForm category={res.data} />
    </div>
  )
}
