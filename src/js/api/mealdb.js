const api = "https://www.themealdb.com/api/json/v1/1";

export async function getCategories() {
  try {
    const response = await fetch(`${api}/categories.php`);
    const data = await response.json();
    return data.categories || [];
  } catch (error) {
    return [];
  }
}

export async function searchMeals(mealName) {
  try {
    const response = await fetch(`${api}/search.php?s=${mealName}`);
    const data = await response.json();
    return data.meals || [];
  } catch (error) {
    return [];
  }
}

export async function getMealsByCategory(category) {
  try {
    const response = await fetch(`${api}/filter.php?c=${category}`);
    const data = await response.json();
    return data.meals || [];
  } catch (error) {
    return [];
  }
}

export async function getMealDetails(id) {
  try {
    const response = await fetch(`${api}/lookup.php?i=${id}`);
    const data = await response.json();
    return data.meals ? data.meals[0] : null;
  } catch (error) {
    return null;
  }
}

export async function getMealsByArea(area) {
  try {
    const response = await fetch(`${api}/filter.php?a=${area}`);
    const data = await response.json();
    return data.meals || [];
  } catch (error) {
    return [];
  }
}

export async function getRandomMeal() {
  try {
    const response = await fetch(`${api}/random.php`);
    const data = await response.json();
    return data.meals ? data.meals[0] : null;
  } catch (error) {
    return null;
  }
}
