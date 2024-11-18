import { LoaderFunction } from "react-router-dom";

export const fetchProductDetails: LoaderFunction = async ({ params }) => {
  const BASE_URL = "https://fe1111.projects.academy.onlyjs.com/api/v1";
  const response = await fetch(`${BASE_URL}/products/${params.slug}`);
  const data = await response.json();
  if (!response.ok) {
    throw new Error("Product not found");
  }

  return data;
};
