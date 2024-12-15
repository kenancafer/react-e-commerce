export const fetchProductsByCategory = async (
  mainCategoryId: string,
  subCategoryId?: string,
  limit: number = 20,
  offset: number = 0
) => {
  const params = new URLSearchParams({
    limit: limit.toString(),
    offset: offset.toString(),
    main_category: mainCategoryId,
  });

  if (subCategoryId) {
    params.append("sub_category", subCategoryId);
  }

  const response = await fetch(
    `https://fe1111.projects.academy.onlyjs.com/api/v1/products?${params}`
  );
  if (!response.ok) {
    throw new Error("Veri alınamadı!");
  }

  const json = await response.json();
  return json.data;
};
