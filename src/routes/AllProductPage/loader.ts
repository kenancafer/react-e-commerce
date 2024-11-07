export const fetchAllProduct = async () => {
  const BASE_URL = "https://fe1111.projects.academy.onlyjs.com/api/v1";
  const response = await fetch(`${BASE_URL}/products?limit=12&offset=0`);
  const json = await response.json();
  return json.data;
};
