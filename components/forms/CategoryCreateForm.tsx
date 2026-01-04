// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useState } from "react";
// import Swal from "sweetalert2";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { slugify } from "@/app/lib/slugify";
// import { apiRequest } from "@/app/lib/api";
 

// export default function CategoryCreateForm() {
// //   const [form, setForm] = useState({
//     name: "",
//     slug: "",
//     icon: "",
//     sortOrder: 0,
//   });

//   const [loading, setLoading] = useState(false);

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     const { name, value } = e.target;

//     setForm((prev) => ({
//       ...prev,
//       [name]: value,
//       ...(name === "name" && { slug: slugify(value) }),
//     }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       await apiRequest("/categories", {
//         method: "POST",
//         body: JSON.stringify({
//           name: form.name,
//           slug: form.slug,
//           icon: form.icon,
//           sortOrder: Number(form.sortOrder),
//         }),
//       });

//       Swal.fire({
//         icon: "success",
//         title: "Category Created",
//         text: "New category has been created successfully",
//       });

//       setForm({
//         name: "",
//         slug: "",
//         icon: "",
//         sortOrder: 0,
//       });
//     } catch (error: any) {
//       Swal.fire({
//         icon: "error",
//         title: "Error",
//         text: error.message,
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="max-w-md space-y-4"
//     >
//       <Input
//         name="name"
//         placeholder="Category name"
//         value={form.name}
//         onChange={handleChange}
//         required
//       />

//       <Input
//         name="slug"
//         placeholder="Slug (auto generated)"
//         value={form.slug}
//         disabled
//       />

//       <Input
//         name="icon"
//         placeholder="Icon (e.g. mdi:car)"
//         value={form.icon}
//         onChange={handleChange}
//         required
//       />

//       <Input
//         name="sortOrder"
//         type="number"
//         placeholder="Sort order"
//         value={form.sortOrder}
//         onChange={handleChange}
//       />

//       <Button type="submit" disabled={loading}>
//         {loading ? "Creating..." : "Create Category"}
//       </Button>
//     </form>
//   );
// }
