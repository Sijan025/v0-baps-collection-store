"use client"

import { useActionState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { saveProduct } from "@/app/admin/actions"
import {
  Field,
  FormMessage,
  SelectInput,
  SubmitButton,
  TextArea,
  TextInput,
} from "@/components/admin/fields"
import type { Category, Product } from "@/lib/types"

interface ProductFormProps {
  categories: Category[]
  product?: Product
}

export function ProductForm({ categories, product }: ProductFormProps) {
  const [state, formAction, pending] = useActionState(saveProduct, {})

  const categoryNames = categories.map((category) => category.name)
  if (product && !categoryNames.includes(product.category)) {
    categoryNames.push(product.category)
  }

  return (
    <form action={formAction} className="flex flex-col gap-8">
      {product && <input type="hidden" name="id" value={product.id} />}

      <div className="flex items-center justify-between gap-4">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Products
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-6">
          <section className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-5">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground">
              Details
            </h2>

            <Field label="Name" htmlFor="name">
              <TextInput
                id="name"
                name="name"
                required
                maxLength={120}
                defaultValue={product?.name}
                placeholder="Noir Slim Fit Dress Shirt"
              />
            </Field>

            <Field label="Description" htmlFor="description">
              <TextArea
                id="description"
                name="description"
                rows={5}
                maxLength={4000}
                defaultValue={product?.description}
                placeholder="Fabric, fit, and finishing details."
              />
            </Field>

            <div className="grid gap-5 sm:grid-cols-3">
              <Field label="Price (NPR)" htmlFor="price">
                <TextInput
                  id="price"
                  name="price"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  max="1000000"
                  step="0.01"
                  required
                  defaultValue={product?.price}
                />
              </Field>
              <Field label="Rating (0-5)" htmlFor="rating">
                <TextInput
                  id="rating"
                  name="rating"
                  type="number"
                  min="0"
                  max="5"
                  step="0.1"
                  defaultValue={product?.rating ?? 4.8}
                />
              </Field>
              <Field label="Reviews" htmlFor="reviews">
                <TextInput
                  id="reviews"
                  name="reviews"
                  type="number"
                  min="0"
                  step="1"
                  defaultValue={product?.reviews ?? 0}
                />
              </Field>
            </div>

            <Field label="Care instructions" htmlFor="care_instructions" hint="One instruction per line.">
              <TextArea
                id="care_instructions"
                name="care_instructions"
                rows={4}
                defaultValue={product?.careInstructions.join("\n")}
                placeholder={"Dry clean recommended\nIron on low heat"}
              />
            </Field>
          </section>

          <section className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-5">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground">
              Options
            </h2>

            <Field label="Colors" htmlFor="colors" hint="One per line as Name|#hex, e.g. Black|#1a1a1a.">
              <TextArea
                id="colors"
                name="colors"
                rows={4}
                defaultValue={product?.colors.map((color) => `${color.name}|${color.hex}`).join("\n")}
                placeholder={"Black|#1a1a1a\nNavy|#1a2744"}
              />
            </Field>

            <Field label="Sizes" htmlFor="sizes" hint="Comma separated, e.g. S, M, L, XL.">
              <TextInput
                id="sizes"
                name="sizes"
                required
                defaultValue={product?.sizes.join(", ") ?? "S, M, L, XL, XXL"}
                placeholder="S, M, L, XL"
              />
            </Field>
          </section>
        </div>

        <div className="flex flex-col gap-6">
          <section className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-5">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground">
              Placement
            </h2>

            <Field label="Category" htmlFor="category">
              <SelectInput
                id="category"
                name="category"
                required
                defaultValue={product?.category ?? categories[0]?.name ?? ""}
              >
                {categoryNames.length === 0 && <option value="">No categories yet</option>}
                {categoryNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </SelectInput>
            </Field>

            <Field label="Sort order" htmlFor="sort_order" hint="Lower numbers appear first.">
              <TextInput
                id="sort_order"
                name="sort_order"
                type="number"
                min="0"
                step="1"
                defaultValue={product?.sortOrder ?? 0}
              />
            </Field>

            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Current image
              </span>
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-secondary">
                {product?.image ? (
                  <Image src={product.image} alt={product.name} fill className="object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                    No image yet
                  </div>
                )}
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-5">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground">
              Imagery
            </h2>

            <Field label="Main image" htmlFor="image" hint="/images/... or an https URL.">
              <TextInput
                id="image"
                name="image"
                required
                defaultValue={product?.image}
                placeholder="/images/product-1.jpg"
              />
            </Field>

            <Field label="Gallery images" htmlFor="images" hint="One per line. Leave empty to use only the main image.">
              <TextArea
                id="images"
                name="images"
                rows={4}
                defaultValue={product?.images.join("\n")}
                placeholder={"/images/product-1.jpg\n/images/product-1-alt.jpg"}
              />
            </Field>
          </section>
        </div>
      </div>

      <div className="sticky bottom-0 -mx-6 border-t border-border bg-background/90 px-6 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <FormMessage state={state} />
          <SubmitButton pending={pending} className="sm:ml-auto">
            {product ? "Save changes" : "Create product"}
          </SubmitButton>
        </div>
      </div>
    </form>
  )
}
