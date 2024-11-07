import { LoaderFunction } from "react-router-dom";

// Loader fonksiyonu, LoaderFunction tipine uygun olacak şekilde parametre alır
export const fetchProductDetails: LoaderFunction = async ({ params }) => {
  const BASE_URL = "https://fe1111.projects.academy.onlyjs.com/api/v1";

  // params.slug burada kullanılabilir
  const response = await fetch(`${BASE_URL}/products/${params.slug}`);

  if (!response.ok) {
    throw new Error("Product not found");
  }
  const data = await response.json();
  return data;
};
