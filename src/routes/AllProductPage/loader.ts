// fetchProductsLoader.ts
import { LoaderFunctionArgs } from "react-router-dom";

export const fetchAllProduct = async ({ request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get("page")) || 1;
  const offset = (page - 1) * 12;

  const response = await fetch(
    `https://fe1111.projects.academy.onlyjs.com/api/v1/products?limit=12&offset=${offset}`
  );
  const json = await response.json();
  return json.data;
};
