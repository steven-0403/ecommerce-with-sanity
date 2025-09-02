import groq from "groq"

export const PRODUCTS_LIST_QUERY = groq`
*[_type == "product" && defined(slug.current)] | order(_updatedAt desc)[0...60] {
  _id,
  "id": _id,
  title,
  "name": coalesce(name, title),
  "slug": slug.current,
  description,
  price,
  compareAtPrice,
  "category": category->name,
  "brand": brand->name,
  inStock,
  rating,
  reviewCount,
  features,
  images[]
}`

export const PRODUCT_BY_SLUG_QUERY = groq`
*[_type == "product" && slug.current == $slug][0] {
  _id,
  "id": _id,
  title,
  "name": coalesce(name, title),
  "slug": slug.current,
  description,
  price,
  compareAtPrice,
  "category": category->name,
  "brand": brand->name,
  inStock,
  rating,
  reviewCount,
  features,
  images[]
}`

export const PRODUCT_SLUGS_QUERY = groq`
*[_type == "product" && defined(slug.current)]{ "slug": slug.current }
`

export const TOP_PRODUCTS_QUERY = groq`
*[_type == "product" && defined(slug.current)] | order(rating desc, _updatedAt desc)[0...8] {
  _id,
  "id": _id,
  "name": coalesce(name, title),
  "slug": slug.current,
  price,
  rating,
  reviewCount,
  images[]
}`

export const RELATED_PRODUCTS_QUERY = groq`
*[_type == "product" && defined(slug.current) && references(^.category._ref) && slug.current != $slug] | order(_updatedAt desc)[0...8] {
  _id,
  "id": _id,
  "name": coalesce(name, title),
  "slug": slug.current,
  price,
  rating,
  images[]
}`

export const PRODUCT_REVIEWS_BY_SLUG_QUERY = groq`
*[_type == "review" && product->slug.current == $slug] | order(publishedAt desc)[0...50] {
  _id,
  userName,
  rating,
  title,
  content,
  verified,
  helpful,
  unhelpful,
  publishedAt
}` 