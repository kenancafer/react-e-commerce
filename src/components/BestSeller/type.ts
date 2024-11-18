export interface BestSellerProduct {
  name: string;
  short_explanation: string;
  slug: string;
  price_info: ProductPriceInfo;
  photo_src: string;
  comment_count: number;
  average_star: number;
}
interface ProductPriceInfo {
  profit: number | null;
  total_price: number;
  discounted_price?: number | null;
  price_per_servings: number;
  discount_percentage?: number | null;
}
