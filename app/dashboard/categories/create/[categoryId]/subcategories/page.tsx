// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import CategoryForm from "@/app/dashboard/CategoryForm";
// import { CategoryAPI } from "@/app/lib/category.api";
// import { swalError, swalSuccess } from "@/app/lib/swal";
// import { useParams } from "next/navigation";


// export default function CreateSubCategoryPage() {
//   const { categoryId } = useParams();

//   const handleCreate = async ({ name }: { name: string }) => {
//     try {
//       await CategoryAPI.createCategory({
//         name,
//         parentId: categoryId as string,
//       });
//       swalSuccess("Sub-category created");
//     } catch (err: any) {
//       swalError(err.message);
//     }
//   };

//   return (
//     <CategoryForm
//       title="Create Sub Category"
//       onSubmit={handleCreate}
//     />
//   );
// }
