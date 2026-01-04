/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useForm } from "react-hook-form"
import { apiFetchClient } from "@/app/lib/api.client"
import { useRouter } from "next/navigation"
import Swal from "sweetalert2"

export default function CategoryUpdateForm({ category }: { category: any }) {
  const router = useRouter()

  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: category.name,
      slug: category.slug,
      icon: category.icon,
      isActive: category.isActive,
    },
  })

  const onSubmit = async (data: any) => {
    await apiFetchClient(
      `${process.env.NEXT_PUBLIC_API_URL}/categories/${category._id}`,
      {
        method: "PATCH",
        body: JSON.stringify(data),
      }
    )

    Swal.fire("Updated!", "Category updated successfully", "success")
    router.push("/dashboard/categories/allCategories")
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input {...register("name")} />
      <input {...register("slug")} />
      <input {...register("icon")} />
      <button type="submit">Update</button>
    </form>
  )
}
