/* eslint-disable @typescript-eslint/no-explicit-any */
import { Select, SelectItem, SelectTrigger, SelectValue, SelectContent } from "@/components/ui/select"

export default function CategoryToolbar({ meta }: any) {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="text-sm text-muted-foreground">
        Page: {meta.page} | Total: {meta.total}
      </div>

      <Select defaultValue="category">
        <SelectTrigger className="w-[180px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="category">Category</SelectItem>
          <SelectItem value="subcategory">Sub Category</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
