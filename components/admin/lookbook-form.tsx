"use client"

import { useActionState } from "react"
import { Plus } from "lucide-react"
import { saveLookbookItem } from "@/app/admin/actions"
import {
  Field,
  FormMessage,
  SubmitButton,
  TextArea,
  TextInput,
  controlClass,
} from "@/components/admin/fields"
import { cn } from "@/lib/utils"
import type { LookbookItem, Product } from "@/lib/types"

interface LookbookFormProps {
  products: Product[]
  item?: LookbookItem
}

export function LookbookForm({ products, item }: LookbookFormProps) {
  const [state, formAction, pending] = useActionState(saveLookbookItem, {})
  const prefix = item ? `look-${item.id}` : "look-new"

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {item && <input type="hidden" name="id" value={item.id} />}

      <div className="grid gap-4 lg:grid-cols-2">
        <Field label="Title" htmlFor={`${prefix}-title`}>
          <TextInput
            id={`${prefix}-title`}
            name="title"
            required
            maxLength={80}
            defaultValue={item?.title}
            placeholder="Urban Twilight"
          />
        </Field>
        <Field label="Image" htmlFor={`${prefix}-image`}>
          <TextInput
            id={`${prefix}-image`}
            name="image"
            required
            defaultValue={item?.image}
            placeholder="/images/lookbook-1.jpg"
          />
        </Field>
        <Field label="Description" htmlFor={`${prefix}-description`} className="lg:col-span-2">
          <TextArea
            id={`${prefix}-description`}
            name="description"
            rows={2}
            maxLength={300}
            defaultValue={item?.description}
            placeholder="A refined silhouette for the city after dark"
          />
        </Field>
        <Field
          label="Products in this look"
          htmlFor={`${prefix}-products`}
          hint="Hold Ctrl or Cmd to pick more than one."
        >
          <select
            id={`${prefix}-products`}
            name="productIds"
            multiple
            size={Math.min(8, Math.max(4, products.length))}
            defaultValue={item?.productIds}
            className={cn(controlClass, "py-1")}
          >
            {products.map((product) => (
              <option key={product.id} value={product.id} className="rounded px-1.5 py-1">
                {product.name} — {product.category}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Sort order" htmlFor={`${prefix}-order`} hint="Lower numbers appear first.">
          <TextInput
            id={`${prefix}-order`}
            name="sort_order"
            type="number"
            min="0"
            step="1"
            defaultValue={item?.sortOrder ?? 0}
          />
        </Field>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <FormMessage state={state} />
        <SubmitButton pending={pending} className="sm:ml-auto">
          {item ? (
            "Save"
          ) : (
            <>
              <Plus className="h-4 w-4" />
              Add look
            </>
          )}
        </SubmitButton>
      </div>
    </form>
  )
}
