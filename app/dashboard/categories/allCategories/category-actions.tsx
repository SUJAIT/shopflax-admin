// "use client"

 
// import { Button } from "@/components/ui/button"
// import Swal from "sweetalert2"
 
// import { useRouter } from "next/navigation"
// import { apiFetch } from "@/app/lib/api"
// import { Category } from "@/app/lib/types"

// export default function CategoryActions({ category }: { category: Category }) {
//   const router = useRouter()

//   const handleDelete = async () => {
//     const confirm = await Swal.fire({
//       title: "Delete category?",
//       text: category.name,
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonText: "Yes, delete",
//     })

//     if (!confirm.isConfirmed) return

//     await apiFetch(
//       `${process.env.NEXT_PUBLIC_API_URL}/categories/${category._id}`,
//       { method: "DELETE" }
//     )

//     Swal.fire("Deleted!", "Category removed", "success")
//     router.refresh()
//   }

//   return (
//     <div className="flex gap-2">
//  <Button
//   size="sm"
//   variant="outline"
//   onClick={() =>
//     router.push(`/dashboard/categories/${category._id}`)
//   }
// >
//   Update
// </Button>


//       <Button size="sm" variant="destructive" onClick={handleDelete}>
//         Delete
//       </Button>
//     </div>
//   )
// }



"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { apiFetchClient } from "@/app/lib/api.client"
import { Category } from "@/app/lib/types"

export default function CategoryActions({ category }: { category: Category }) {
  const router = useRouter()

  const handleDelete = async () => {
    await apiFetchClient(
      `${process.env.NEXT_PUBLIC_API_URL}/categories/${category._id}`,
      { method: "DELETE" }
    )
    router.refresh()
  }

  return (
    <div className="flex gap-2">
      <Button
        size="sm"
        variant="outline"
        onClick={() =>
          router.push(`/dashboard/categories/${category._id}`)
        }
      >
        Update
      </Button>
      <Button size="sm" variant="destructive" onClick={handleDelete}>
        Delete
      </Button>
    </div>
  )
}
