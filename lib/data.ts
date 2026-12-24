import { createClient } from '@/lib/supabase/server'
import type {
  Category,
  LookbookItem,
  Product,
  ProductColor,
  StoreSettings,
} from '@/lib/types'

export type { Category, LookbookItem, Product, ProductColor, StoreSettings }

export const DEFAULT_STORE_NAME = 'Baps Collection'

interface ProductRow {
  id: string
  name: string
  price: number | string
  category: string
  image: string
  images: string[] | null
  colors: ProductColor[] | null
  sizes: string[] | null
  rating: number | string
  reviews: number
  description: string
  care_instructions: string[] | null
  sort_order: number
}

interface CategoryRow {
  id: string
  name: string
  slug: string
  image: string
  sort_order: number
}

interface LookbookRow {
  id: string
  title: string
  description: string
  image: string
  product_ids: string[] | null
  sort_order: number
}

function mapProduct(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    price: Number(row.price),
    category: row.category,
    image: row.image,
    images: row.images?.length ? row.images : [row.image],
    colors: row.colors ?? [],
    sizes: row.sizes ?? [],
    rating: Number(row.rating),
    reviews: row.reviews,
    description: row.description,
    careInstructions: row.care_instructions ?? [],
    sortOrder: row.sort_order,
  }
}

function mapCategory(row: CategoryRow): Category {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    image: row.image,
    sortOrder: row.sort_order,
  }
}

function mapLookbook(row: LookbookRow): LookbookItem {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    image: row.image,
    productIds: row.product_ids ?? [],
    sortOrder: row.sort_order,
  }
}

export async function getProducts(category?: string): Promise<Product[]> {
  const supabase = await createClient()
  let query = supabase.from('products').select('*').order('sort_order', { ascending: true })
  if (category) query = query.eq('category', category)

  const { data, error } = await query
  if (error) throw new Error(`Failed to load products: ${error.message}`)
  return (data as ProductRow[]).map(mapProduct)
}

export async function getProductById(id: string): Promise<Product | null> {
  const supabase = await createClient()
  const { data, error } = await supabase.from('products').select('*').eq('id', id).maybeSingle()
  if (error) throw new Error(`Failed to load product: ${error.message}`)
  return data ? mapProduct(data as ProductRow) : null
}

export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  if (ids.length === 0) return []
  const supabase = await createClient()
  const { data, error } = await supabase.from('products').select('*').in('id', ids)
  if (error) throw new Error(`Failed to load products: ${error.message}`)

  const byId = new Map((data as ProductRow[]).map((row) => [row.id, mapProduct(row)]))
  return ids.map((id) => byId.get(id)).filter((product): product is Product => Boolean(product))
}

export async function getCategories(): Promise<Category[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order', { ascending: true })
  if (error) throw new Error(`Failed to load categories: ${error.message}`)
  return (data as CategoryRow[]).map(mapCategory)
}

export async function getLookbookItems(): Promise<LookbookItem[]> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('lookbook_items')
    .select('*')
    .order('sort_order', { ascending: true })
  if (error) throw new Error(`Failed to load lookbook: ${error.message}`)
  return (data as LookbookRow[]).map(mapLookbook)
}

export async function getSettings(): Promise<StoreSettings> {
  const supabase = await createClient()
  const { data, error } = await supabase.from('site_settings').select('key, value')
  if (error) throw new Error(`Failed to load settings: ${error.message}`)

  return Object.fromEntries(
    (data as { key: string; value: string }[]).map((row) => [row.key, row.value]),
  )
}

export function getStoreName(settings: StoreSettings): string {
  return settings.store_name || DEFAULT_STORE_NAME
}
