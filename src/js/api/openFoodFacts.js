
const foodUrl = "https://world.openfoodfacts.org";

export async function searchProducts(searchParam) {
  try {
    const url = `${foodUrl}/cgi/search.pl?search_terms=${encodeURIComponent(searchParam)}&search_simple=1&action=process&page_size=20&json=1`;
    const response = await fetch(url);
    const data = await response.json();
    return data.products || [];
  } catch (error) {
    return [];
  }
}

export async function getProductByBarcode(barcode) {
  try {
    const url = `${foodUrl}/api/v0/product/${barcode}.json`;
    const response = await fetch(url);
    const data = await response.json();
    if (data.status === 1) {
      return data.product;
    }
    return null;
  } catch (error) {
    return null;
  }
}

export async function getProductsByGrade(grade) {
    try {
      const url = `${foodUrl}/cgi/search.pl?nutrition_grades_tags=${grade}&search_simple=1&action=process&page_size=20&json=1`;
      const response = await fetch(url);
      const data = await response.json();
      return data.products || [];
    } catch (error) {
      return [];
    }
}

export async function getProductsByCategory(category) {
    try {
      const url = `${foodUrl}/cgi/search.pl?tagtype_0=categories&tag_contains_0=contains&tag_0=${encodeURIComponent(category)}&search_simple=1&action=process&page_size=20&json=1`;
      const response = await fetch(url);
      const data = await response.json();
      return data.products || [];
    } catch (error) {
      return [];
    }
}
