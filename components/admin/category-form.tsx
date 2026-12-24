"use client"

import { useActionState } from "react"
import { Plus } from "lucide-react"
import { saveCategory } from "@/app/admin/actions"
import { Field, FormMessage, SubmitButton, TextInput } from "@/components/admin/fields"
import type { Category } from "@/lib/types"

export function CategoryForm({ category }: { category?: Category }) {
  const [state, formAction, pending] = useActionState(saveCategory, {})
  const prefix = category ? `category-${category.id}` : "category-new"

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {category && <input type="hidden" name="id" value={category.id} />}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.4fr_90px]">
        <Field label="Name" htmlFor={`${prefix}-name`}>
          <TextInput
            id={`${prefix}-name`}
            name="name"
            required
            maxLength={40}
            defaultValue={category?.name}
            placeholder="Shirts"
          />
        </Field>
        <Field label="Slug" htmlFor={`${prefix}-slug`}>
          <TextInput
            id={`${prefix}-slug`}
            name="slug"
            maxLength={40}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            defaultValue={category?.slug}
            placeholder="shirts"
          />
        </Field>
        <Field label="Image" htmlFor={`${prefix}-image`}>
          <TextInput
            id={`${prefix}-image`}
            name="image"
            required
            defaultValue={category?.image}
            placeholder="/images/cat-shirts.jpg"
          />
        </Field>
        <Field label="Order" htmlFor={`${prefix}-order`}>
          <TextInput
            id={`${prefix}-order`}
            name="sort_order"
            type="number"
            min="0"
            step="1"
            defaultValue={category?.sortOrder ?? 0}
          />
        </Field>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <FormMessage state={state} />
        <SubmitButton pending={pending} className="sm:ml-auto">
          {category ? (
            "Save"
          ) : (
            <>
              <Plus className="h-4 w-4" />
              Add category
            </>
          )}
        </SubmitButton>
      </div>
    </form>
  )
}
