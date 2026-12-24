"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { getAdminUser } from "@/lib/auth"
import type { ActionState, ProductColor } from "@/lib/types"

const IMAGE_PATTERN = /^(\/|https?:\/\/)\S+$/
const HEX_PATTERN = /^#[0-9a-fA-F]{6}$/

async function requireAdminClient() {
  const admin = await getAdminUser()
  if (!admin) throw new Error("Not authorized")
  const supabase = await createClient()
  return { admin, supabase }
}

function text(formData: FormData, key: string): string {
  const value = formData.get(key)
  return typeof value === "string" ? value.trim() : ""
}

function lines(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
}

function parseInteger(value: string, fallback: number): number {
  if (value === "") return fallback
  return Number(value)
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

function revalidateStorefront() {
  revalidatePath("/", "layout")
}

// ---------- Auth ----------

export async function signIn(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const email = text(formData, "email").toLowerCase()
  const password = formData.get("password")

  if (!email || typeof password !== "string" || password.length === 0) {
    return { error: "Enter your email and password." }
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) {
    return { error: "Invalid email or password." }
  }

  const { data: isAdmin } = await supabase.rpc("is_admin")
  if (!isAdmin) {
    await supabase.auth.signOut()
    return { error: "This account does not have admin access." }
  }

  redirect("/admin")
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect("/admin/login")
}

// ---------- Products ----------

export async function saveProduct(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase } = await requireAdminClient()

  const id = text(formData, "id")
  const name = text(formData, "name")
  const category = text(formData, "category")
  const image = text(formData, "image")
  const description = text(formData, "description")
  const price = Number(text(formData, "price"))
  const rating = Number(text(formData, "rating") || "0")
  const reviews = parseInteger(text(formData, "reviews"), 0)
  const sortOrder = parseInteger(text(formData, "sort_order"), 0)

  if (name.length < 2 || name.length > 120) {
    return { error: "Name must be between 2 and 120 characters." }
  }
  if (!Number.isFinite(price) || price < 0 || price > 1_000_000) {
    return { error: "Enter a valid price between 0 and 1,000,000." }
  }
  if (category.length < 2 || category.length > 60) {
    return { error: "Choose a category." }
  }
  if (!IMAGE_PATTERN.test(image)) {
    return { error: "Main image must be a path like /images/product-1.jpg or an https URL." }
  }
  if (description.length > 4000) {
    return { error: "Description must be under 4,000 characters." }
  }
  if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
    return { error: "Rating must be between 0 and 5." }
  }
  if (!Number.isInteger(reviews) || reviews < 0) {
    return { error: "Reviews must be a whole number of 0 or more." }
  }
  if (!Number.isInteger(sortOrder) || sortOrder < 0) {
    return { error: "Sort order must be a whole number of 0 or more." }
  }

  const gallery = lines(text(formData, "images"))
  const images = gallery.length > 0 ? gallery : [image]
  if (images.length > 12) {
    return { error: "Add up to 12 gallery images." }
  }
  if (!images.every((item) => IMAGE_PATTERN.test(item))) {
    return { error: "Each gallery image must be a path or https URL, one per line." }
  }

  const colors: ProductColor[] = []
  for (const line of lines(text(formData, "colors"))) {
    const [colorName, hex] = line.split("|").map((part) => part.trim())
    if (!colorName || !hex || !HEX_PATTERN.test(hex)) {
      return { error: `Color "${line}" must look like Black|#1a1a1a.` }
    }
    if (colorName.length > 40) {
      return { error: `Color name "${colorName}" is too long.` }
    }
    colors.push({ name: colorName, hex })
  }
  if (colors.length > 12) {
    return { error: "Add up to 12 colors." }
  }

  const sizes = Array.from(
    new Set(
      text(formData, "sizes")
        .split(",")
        .map((size) => size.trim().toUpperCase())
        .filter(Boolean),
    ),
  )
  if (sizes.length === 0 || sizes.length > 12) {
    return { error: "Add between 1 and 12 sizes, separated by commas." }
  }
  if (sizes.some((size) => size.length > 10)) {
    return { error: "Size labels must be 10 characters or fewer." }
  }

  const payload = {
    name,
    price: Math.round(price * 100) / 100,
    category,
    image,
    images,
    colors,
    sizes,
    rating: Math.round(rating * 10) / 10,
    reviews,
    description,
    care_instructions: lines(text(formData, "care_instructions")),
    sort_order: sortOrder,
  }

  if (id) {
    const { data, error } = await supabase
      .from("products")
      .update({ ...payload, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select("id")
    if (error) return { error: `Could not save product: ${error.message}` }
    if (!data || data.length === 0) return { error: "Product not found." }
  } else {
    const { error } = await supabase.from("products").insert(payload)
    if (error) return { error: `Could not save product: ${error.message}` }
  }

  revalidateStorefront()
  redirect("/admin/products?saved=1")
}

export async function deleteProduct(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase } = await requireAdminClient()
  const id = text(formData, "id")
  if (!id) return { error: "Missing product id." }

  const { error } = await supabase.from("products").delete().eq("id", id)
  if (error) return { error: `Could not delete product: ${error.message}` }

  revalidateStorefront()
  redirect("/admin/products?deleted=1")
}

// ---------- Categories ----------

export async function saveCategory(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase } = await requireAdminClient()

  const id = text(formData, "id")
  const name = text(formData, "name")
  const slug = slugify(text(formData, "slug") || name)
  const image = text(formData, "image")
  const sortOrder = parseInteger(text(formData, "sort_order"), 0)

  if (name.length < 2 || name.length > 40) {
    return { error: "Category name must be between 2 and 40 characters." }
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return { error: "Slug must use lowercase letters, numbers, and hyphens." }
  }
  if (!IMAGE_PATTERN.test(image)) {
    return { error: "Image must be a path like /images/cat-shirts.jpg or an https URL." }
  }
  if (!Number.isInteger(sortOrder) || sortOrder < 0) {
    return { error: "Sort order must be a whole number of 0 or more." }
  }

  const payload = { name, slug, image, sort_order: sortOrder }

  if (id) {
    const { data, error } = await supabase.from("categories").update(payload).eq("id", id).select("id")
    if (error) return { error: `Could not save category: ${error.message}` }
    if (!data || data.length === 0) return { error: "Category not found." }
  } else {
    const { error } = await supabase.from("categories").insert(payload)
    if (error) return { error: `Could not save category: ${error.message}` }
  }

  revalidateStorefront()
  redirect("/admin/categories?saved=1")
}

export async function deleteCategory(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase } = await requireAdminClient()
  const id = text(formData, "id")
  if (!id) return { error: "Missing category id." }

  const { error } = await supabase.from("categories").delete().eq("id", id)
  if (error) return { error: `Could not delete category: ${error.message}` }

  revalidateStorefront()
  redirect("/admin/categories?deleted=1")
}

// ---------- Lookbook ----------

export async function saveLookbookItem(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase } = await requireAdminClient()

  const id = text(formData, "id")
  const title = text(formData, "title")
  const description = text(formData, "description")
  const image = text(formData, "image")
  const sortOrder = parseInteger(text(formData, "sort_order"), 0)
  const productIds = Array.from(
    new Set(formData.getAll("productIds").filter((value): value is string => typeof value === "string")),
  )

  if (title.length < 2 || title.length > 80) {
    return { error: "Title must be between 2 and 80 characters." }
  }
  if (description.length > 300) {
    return { error: "Description must be under 300 characters." }
  }
  if (!IMAGE_PATTERN.test(image)) {
    return { error: "Image must be a path like /images/lookbook-1.jpg or an https URL." }
  }
  if (!Number.isInteger(sortOrder) || sortOrder < 0) {
    return { error: "Sort order must be a whole number of 0 or more." }
  }
  if (productIds.length > 8) {
    return { error: "Pick up to 8 products per look." }
  }

  if (productIds.length > 0) {
    const { data: existing, error: lookupError } = await supabase
      .from("products")
      .select("id")
      .in("id", productIds)
    if (lookupError) return { error: `Could not verify products: ${lookupError.message}` }
    if ((existing?.length ?? 0) !== productIds.length) {
      return { error: "One or more selected products no longer exist." }
    }
  }

  const payload = {
    title,
    description,
    image,
    product_ids: productIds,
    sort_order: sortOrder,
  }

  if (id) {
    const { data, error } = await supabase.from("lookbook_items").update(payload).eq("id", id).select("id")
    if (error) return { error: `Could not save look: ${error.message}` }
    if (!data || data.length === 0) return { error: "Look not found." }
  } else {
    const { error } = await supabase.from("lookbook_items").insert(payload)
    if (error) return { error: `Could not save look: ${error.message}` }
  }

  revalidateStorefront()
  redirect("/admin/lookbook?saved=1")
}

export async function deleteLookbookItem(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase } = await requireAdminClient()
  const id = text(formData, "id")
  if (!id) return { error: "Missing look id." }

  const { error } = await supabase.from("lookbook_items").delete().eq("id", id)
  if (error) return { error: `Could not delete look: ${error.message}` }

  revalidateStorefront()
  redirect("/admin/lookbook?deleted=1")
}

// ---------- Settings ----------

const SETTING_RULES: { key: string; label: string; max: number; required?: boolean }[] = [
  { key: "store_name", label: "Store name", max: 60, required: true },
  { key: "store_tagline", label: "Store tagline", max: 300 },
  { key: "hero_eyebrow", label: "Hero eyebrow", max: 60 },
  { key: "hero_title", label: "Hero title", max: 80 },
  { key: "hero_subtitle", label: "Hero subtitle", max: 120 },
  { key: "lookbook_eyebrow", label: "Lookbook eyebrow", max: 60 },
  { key: "lookbook_title", label: "Lookbook title", max: 80 },
  { key: "lookbook_description", label: "Lookbook description", max: 300 },
]

export async function saveSettings(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase } = await requireAdminClient()

  const rows: { key: string; value: string; updated_at: string }[] = []
  const now = new Date().toISOString()

  for (const rule of SETTING_RULES) {
    const value = text(formData, rule.key)
    if (rule.required && value.length === 0) {
      return { error: `${rule.label} is required.` }
    }
    if (value.length > rule.max) {
      return { error: `${rule.label} must be under ${rule.max} characters.` }
    }
    rows.push({ key: rule.key, value, updated_at: now })
  }

  const { error } = await supabase.from("site_settings").upsert(rows, { onConflict: "key" })
  if (error) return { error: `Could not save settings: ${error.message}` }

  revalidateStorefront()
  return { success: "Settings saved." }
}
