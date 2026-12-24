export interface ProductColor {
  name: string
  hex: string
}

export interface Product {
  id: string
  name: string
  price: number
  category: string
  image: string
  images: string[]
  colors: ProductColor[]
  sizes: string[]
  rating: number
  reviews: number
  description: string
  careInstructions: string[]
  sortOrder: number
}

export interface Category {
  id: string
  name: string
  slug: string
  image: string
  sortOrder: number
}

export interface LookbookItem {
  id: string
  title: string
  description: string
  image: string
  productIds: string[]
  sortOrder: number
}

export type StoreSettings = Record<string, string>

export interface ActionState {
  error?: string
  success?: string
}
