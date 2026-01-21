const state = {
  currentPage: "meals",
  searchQuery: "",
  currentCategory: "All",
  currentMeal: null,
  favorites: [],
  foodLog: [],
  products: []
};

export function getState() {
  return { ...state };
}

export function setCurrentPage(page) {
  state.currentPage = page;
}

export function setSearchQuery(query) {
  state.searchQuery = query;
}

export function setCurrentCategory(category) {
  state.currentCategory = category;
}

export function setCurrentMeal(meal) {
  state.currentMeal = meal;
}

export function addToFavorites(meal) {
  if (!state.favorites.find(m => m.idMeal === meal.idMeal)) {
    state.favorites.push(meal);
    saveFavorites();
  }
}

export function removeFromFavorites(mealId) {
  state.favorites = state.favorites.filter(m => m.idMeal !== mealId);
  saveFavorites();
}

export function addToFoodLog(item) {
  state.foodLog.push({
    ...item,
    date: new Date().toISOString(),
    id: Date.now()
  });
  saveFoodLog();
}

export function getFoodLog() {
  return state.foodLog;
}

export function clearFoodLog() {
  state.foodLog = [];
  saveFoodLog();
}

export function removeFromFoodLog(id) {
  const numId = Number(id);
  state.foodLog = state.foodLog.filter(item => item.id !== numId);
  saveFoodLog();
}

function saveFavorites() {
  localStorage.setItem("nutriplan_favorites", JSON.stringify(state.favorites));
}

function loadFavorites() {
  const stored = localStorage.getItem("nutriplan_favorites");
  if (stored) {
    state.favorites = JSON.parse(stored);
  }
}

function saveFoodLog() {
  localStorage.setItem("nutriplan_foodlog", JSON.stringify(state.foodLog));
}

function loadFoodLog() {
  const stored = localStorage.getItem("nutriplan_foodlog");
  if (stored) {
    state.foodLog = JSON.parse(stored);
  }
}

loadFavorites();
loadFoodLog();
