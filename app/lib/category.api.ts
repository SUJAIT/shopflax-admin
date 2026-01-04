// lib/category.api.ts
import { apiFetch } from "./api";

export const CategoryAPI = {
  createCategory(payload: {
    name: string;
    parentId?: string | null;
  }) {
    return apiFetch("/categories", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
};
