// HomePage/sections/loader.ts
export const fetchBestSellers = async () => {
  const response = await fetch(
    "https://fe1111.projects.academy.onlyjs.com/api/v1/products/best-sellers"
  );
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  const json = await response.json();
  return json.data; // 'data' dizisini döndürüyoruz.
};
