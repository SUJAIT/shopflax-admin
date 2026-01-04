/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
 
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { slugify } from "@/app/lib/slugify";
import { apiFetch } from "@/app/lib/api";

export default function CreateCategoryPage() {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [icon, setIcon] = useState("");
  const [sortOrder, setSortOrder] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  // auto-generate slug
  useEffect(() => {
    setSlug(slugify(name));
  }, [name]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    try {
      await apiFetch(
        `${process.env.NEXT_PUBLIC_API_URL}/categories`,
        {
          method: "POST",
          body: JSON.stringify({
            name,
            slug,
            icon,
            sortOrder,
          }),
        }
      );

      Swal.fire({
        icon: "success",
        title: "Category Created",
        text: "Category created successfully",
      });

      // reset form
      setName("");
      setIcon("");
      setSortOrder(0);
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl bg-background p-6 rounded-lg border">
      <h1 className="text-xl font-bold mb-4">Create Category</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label className="text-sm font-medium">Name</label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Category name"
            required
          />
        </div>

        {/* Slug (auto) */}
        <div>
          <label className="text-sm font-medium">Slug</label>
          <Input value={slug} disabled />
        </div>

        {/* Icon */}
        <div>
          <label className="text-sm font-medium">Icon</label>
          <Input
            value={icon}
            onChange={(e) => setIcon(e.target.value)}
            placeholder="mdi:car"
            required
          />
        </div>

        {/* Sort Order */}
        <div>
          <label className="text-sm font-medium">Sort Order</label>
          <Input
            type="number"
            value={sortOrder}
            onChange={(e) => setSortOrder(Number(e.target.value))}
          />
        </div>

        <Button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Category"}
        </Button>
      </form>
    </div>
  );
}
