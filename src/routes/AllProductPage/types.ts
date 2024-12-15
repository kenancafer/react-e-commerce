export interface proteinInterface {
  count: number;
  next: string | null;
  previous: string | null;
  results: Product[];
}
export interface Product {
  average_star: number;
  comment_count: string;
  name: string;
  id: string;
  photo_src: string;
  price_info: ProductPriceInfo;
  short_explanation: string;
  slug: string;
}
interface ProductPriceInfo {
  profit: number | null;
  total_price: number;
  discounted_price?: number | null;
  price_per_servings: number;
  discount_percentage?: number | null;
}
