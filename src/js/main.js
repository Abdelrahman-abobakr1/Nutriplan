import * as API from './api/mealdb.js';
import * as ScannerAPI from './api/openFoodFacts.js';
import * as State from './state/appState.js';
import * as UI from './ui/components.js';


const PAGES = {
  meals: ['search-filters-section', 'meal-categories-section', 'all-recipes-section'],
  details: ['meal-details'],
  scanner: ['products-section'],
  foodLog: ['foodlog-section']
};

const PAGE_HEADERS = {
  meals: { title: "Meals & Recipes", desc: "Discover delicious and nutritious recipes tailored for you" },
  details: { title: "Meal Details", desc: "View preparation steps and nutrition facts" },
  scanner: { title: "Product Scanner", desc: "Scan barcodes or search for branded products" },
  foodLog: { title: "Food Log", desc: "Track your daily nutrition and calorie intake" }
};


const searchInput = document.getElementById("search-input");
const recipesGrid = document.getElementById("recipes-grid");
const categoriesGrid = document.getElementById("categories-grid");
const mealDetailsSection = document.getElementById("meal-details");
const recipesCount = document.getElementById("recipes-count");
const appLoadingOverlay = document.getElementById("app-loading-overlay");

const headerTitle = document.querySelector("#header h1");
const headerDesc = document.querySelector("#header p");

const backToMealsBtn = document.getElementById("back-to-meals-btn");
const logMealBtn = document.getElementById("log-meal-btn");
const quickLogBtn = document.querySelector(".quick-log-btn");


function showPage(pageName) {
  const activeSections = PAGES[pageName];
  
  if (!activeSections) {
    return;
  }

  const allSections = Object.values(PAGES).flat();
  for (let i = 0; i < allSections.length; i++) {
    const sectionId = allSections[i];
    const element = document.getElementById(sectionId);
    
    if (element) {
      let shouldShow = false;
      for (let j = 0; j < activeSections.length; j++) {
        if (activeSections[j] === sectionId) {
          shouldShow = true;
          break;
        }
      }
      
      if (shouldShow) {
        element.style.display = 'block';
      } else {
        element.style.display = 'none';
      }
    }
  }

  const navLinks = document.querySelectorAll('#sidebar .nav-link');
  let activeIndex = 0;
  if (pageName === 'meals' || pageName === 'details') {
    activeIndex = 0;
  } else if (pageName === 'scanner') {
    activeIndex = 1;
  } else if (pageName === 'foodLog') {
    activeIndex = 2;
  }
  
  for (let i = 0; i < navLinks.length; i++) {
    if (i === activeIndex) {
      navLinks[i].classList.add('bg-emerald-50', 'text-emerald-700');
      navLinks[i].classList.remove('text-gray-600', 'hover:bg-gray-50');
    } else {
      navLinks[i].classList.remove('bg-emerald-50', 'text-emerald-700');
      navLinks[i].classList.add('text-gray-600', 'hover:bg-gray-50');
    }
  }

  const headerInfo = PAGE_HEADERS[pageName];
  if (headerInfo) {
    if (headerTitle) headerTitle.textContent = headerInfo.title;
    if (headerDesc) headerDesc.textContent = headerInfo.desc;
  }

  if (pageName === 'foodLog') {
    const foodLogSection = document.getElementById('foodlog-section');
    const foodLogData = State.getFoodLog();
    UI.renderFoodLog(foodLogSection, foodLogData);
  }

  if (pageName === 'scanner') {
    const productsGridEl = document.getElementById('products-grid');
    if (productsGridEl && productsGridEl.innerHTML.trim() === '') {
      UI.renderProductsEmpty(productsGridEl);
    }
  }

  window.scrollTo(0, 0);
}

async function init() {
  console.log("Starting app...");
  UI.toggleLoading(false);
  const dateEl = document.getElementById('foodlog-date');
  if (dateEl) {
      const today = new Date();
      const options = { weekday: 'long', month: 'short', day: 'numeric' };
      dateEl.textContent = today.toLocaleDateString('en-US', options);
  }

  showPage('meals');

  const categories = await API.getCategories();
  UI.renderCategories(categoriesGrid, categories);

  loadInitialMeals();
  setupNavigation();
}

function setupNavigation() {
  const navLinks = document.querySelectorAll('#sidebar .nav-link');
  
  if (navLinks.length >= 3) {
    navLinks[0].addEventListener('click', function(e) {
      e.preventDefault();
      showPage('meals');
    });
    
    navLinks[1].addEventListener('click', function(e) {
      e.preventDefault();
      showPage('scanner');
    });
    
    navLinks[2].addEventListener('click', function(e) {
      e.preventDefault();
      showPage('foodLog');
    });
  }

  if (backToMealsBtn) {
    backToMealsBtn.addEventListener("click", function() {
      showPage('meals');
    });
  }

  if (logMealBtn) {
    logMealBtn.addEventListener("click", function() {
      const currentMeal = State.getState().currentMeal;
      if (currentMeal) {
        openLogModal(currentMeal);
      }
    });
  }

  const foodLogSection = document.getElementById("foodlog-section");
  if (foodLogSection) {
    foodLogSection.addEventListener("click", function(e) {
      // Check if delete button was clicked
      const deleteBtn = e.target.closest(".delete-log-btn");
      if (deleteBtn) {
        const itemId = deleteBtn.getAttribute("data-log-id");
        if (itemId) {
            State.removeFromFoodLog(itemId);
            UI.renderFoodLog(foodLogSection, State.getFoodLog());
        }
        return;
      }
      
      if (e.target.closest(".empty-state-browse-btn")) {
          showPage('meals');
          return;
      }
      
      if (e.target.closest(".empty-state-scan-btn")) {
          showPage('scanner');
          return;
      }

      if (e.target.closest("#clear-all-log-btn")) {
           State.clearFoodLog();
           UI.renderFoodLog(foodLogSection, State.getFoodLog());
           return;
      }
    });
  }
  
  setupModalEvents();
}

const logModal = document.getElementById("log-meal-modal");
const logModalImg = document.getElementById("log-modal-img");
const logModalTitle = document.getElementById("log-modal-title");
const servingsInput = document.getElementById("servings-input");
const servingsPlus = document.getElementById("servings-plus");
const servingsMinus = document.getElementById("servings-minus");
const logModalCancel = document.getElementById("log-modal-cancel");
const logModalConfirm = document.getElementById("log-modal-confirm");

const logCals = document.getElementById("log-cals");
const logProtein = document.getElementById("log-protein");
const logCarbs = document.getElementById("log-carbs");
const logFat = document.getElementById("log-fat");

let modalMeal = null;

function openLogModal(meal) {
  if (!logModal) return;
  
  modalMeal = meal;
  
  if (logModalImg) logModalImg.src = meal.strMealThumb;
  if (logModalTitle) logModalTitle.textContent = meal.strMeal;
  
  if (servingsInput) servingsInput.value = 1;
  updateModalNutrition(1);
  
  logModal.classList.remove("hidden");
}

function closeLogModal() {
  if (logModal) logModal.classList.add("hidden");
  modalMeal = null;
}

function updateModalNutrition(servings) {
  if (!modalMeal) return;
  
  const mealId = modalMeal.idMeal ? parseInt(modalMeal.idMeal) : 0;
  const baseCals = (mealId % 500) + 200; 
  const baseProtein = (mealId % 30) + 10;
  const baseCarbs = (mealId % 60) + 20;
  const baseFat = (mealId % 20) + 5;
  
  if (logCals) logCals.textContent = Math.round(baseCals * servings);
  if (logProtein) logProtein.textContent = Math.round(baseProtein * servings) + "g";
  if (logCarbs) logCarbs.textContent = Math.round(baseCarbs * servings) + "g";
  if (logFat) logFat.textContent = Math.round(baseFat * servings) + "g";
}

function setupModalEvents() {
  if (logModalCancel) {
    logModalCancel.addEventListener("click", function() {
      closeLogModal();
    });
  }
  
  if (logModalConfirm) {
    logModalConfirm.addEventListener("click", function() {
      if (modalMeal) {
        State.addToFoodLog(modalMeal);
        
        closeLogModal();
        
        if (typeof Swal !== 'undefined') {
          Swal.fire({
            title: 'Added to Log!',
            text: modalMeal.strMeal + ' has been added to your daily log.',
            icon: 'success',
            confirmButtonColor: '#10b981',
            timer: 2000,
            showConfirmButton: false
          }).then(function() {
             showPage('foodLog');
          });
        } else {
           showPage('foodLog');
        }
      }
    });
  }
  
  if (servingsPlus && servingsInput) {
    servingsPlus.addEventListener("click", function() {
      let currentValue = parseInt(servingsInput.value) || 1;
      currentValue = currentValue + 1;
      servingsInput.value = currentValue;
      updateModalNutrition(currentValue);
    });
  }
  
  if (servingsMinus && servingsInput) {
    servingsMinus.addEventListener("click", function() {
      let currentValue = parseInt(servingsInput.value) || 1;
      if (currentValue > 1) {
        currentValue = currentValue - 1;
        servingsInput.value = currentValue;
        updateModalNutrition(currentValue);
      }
    });
  }
  
  if (servingsInput) {
      servingsInput.addEventListener("change", function(e) {
          let value = parseInt(e.target.value);
          if (value < 1 || isNaN(value)) {
            value = 1;
          }
          e.target.value = value;
          updateModalNutrition(value);
      });
  }
  
  const backdrop = document.getElementById("log-modal-backdrop");
  if (backdrop) {
      backdrop.addEventListener("click", function() {
        closeLogModal();
      });
  }
}

async function loadInitialMeals() {
  if (recipesGrid) UI.renderLoading(recipesGrid);
  
  let meals = await API.searchMeals("a");
  
  if (meals.length === 0) {
    meals = await API.searchMeals("c");
  }
  
  if (meals.length > 0) {
    UI.renderMeals(recipesGrid, meals);
    updateCount(meals.length);
  } else {
    UI.renderEmpty(recipesGrid, "No meals found");
    updateCount(0);
  }
}

function updateCount(count) {
  if (recipesCount) {
    recipesCount.textContent = "Showing " + count + " recipes";
  }
}

if (searchInput) {
  searchInput.addEventListener("keyup", async function(e) {
    const searchTerm = e.target.value.trim();
    
    if (searchTerm === "") return;
    
    UI.toggleLoading(true);
    
    try {
        const meals = await API.searchMeals(searchTerm);
        
        if (meals.length > 0) {
          UI.renderMeals(recipesGrid, meals);
          updateCount(meals.length);
        } else {
          UI.renderEmpty(recipesGrid, "No recipes found for '" + searchTerm + "'");
          updateCount(0);
        }
    } finally {
        UI.toggleLoading(false);
    }
  });
}

if (categoriesGrid) {
  categoriesGrid.addEventListener("click", async function(e) {
    const card = e.target.closest("[data-category]");
    if (!card) return;
    
    const category = card.getAttribute("data-category");
    UI.toggleLoading(true);
    
    try {
        const meals = await API.getMealsByCategory(category);
        
        for (let i = 0; i < meals.length; i++) {
          meals[i].strCategory = category;
        }
        
        if (meals.length > 0) {
          UI.renderMeals(recipesGrid, meals, category);
          updateCount(meals.length);
        } else {
          UI.renderEmpty(recipesGrid, "No recipes found in " + category);
          updateCount(0);
        }
    } finally {
        UI.toggleLoading(false);
    }
  });
}

const cuisineFilters = document.getElementById("cuisine-filters");
if (cuisineFilters) {
  cuisineFilters.addEventListener("click", async function(e) {
    const button = e.target.closest(".cuisine-filter-btn");
    if (!button) return;
    
    const selectedCuisine = button.getAttribute("data-cuisine");
    
    const allButtons = document.querySelectorAll(".cuisine-filter-btn");
    for (let i = 0; i < allButtons.length; i++) {
      allButtons[i].classList.remove("bg-emerald-600", "text-white");
      allButtons[i].classList.add("bg-gray-100", "text-gray-700");
    }
    
    button.classList.remove("bg-gray-100", "text-gray-700");
    button.classList.add("bg-emerald-600", "text-white");
    
    UI.toggleLoading(true);
    
    try {
        let meals;
        
        if (selectedCuisine === "all") {
          meals = await API.searchMeals("a");
        } else {
          meals = await API.getMealsByArea(selectedCuisine);
          
          for (let i = 0; i < meals.length; i++) {
            meals[i].strArea = selectedCuisine;
          }
        }
        
        if (meals.length > 0) {
          UI.renderMeals(recipesGrid, meals);
          updateCount(meals.length);
        } else {
          UI.renderEmpty(recipesGrid, "No recipes found for " + selectedCuisine);
          updateCount(0);
        }
    } finally {
        UI.toggleLoading(false);
    }
  });
}

if (recipesGrid) {
  recipesGrid.addEventListener("click", async function(e) {
    const card = e.target.closest("[data-meal-id]");
    if (!card) return;
    
    const mealId = card.getAttribute("data-meal-id");
    
    showPage('details');
    UI.toggleLoading(true);

    try {
        const meal = await API.getMealDetails(mealId);
        
        if (meal) {
          UI.renderMealDetails(mealDetailsSection, meal);
          State.setCurrentMeal(meal);
        }
    } finally {
        UI.toggleLoading(false);
    }
  });
}

const productSearchInput = document.getElementById("product-search-input");
const searchProductBtn = document.getElementById("search-product-btn");
const productsGrid = document.getElementById("products-grid");
const productsCount = document.getElementById("products-count");

let renderedProducts = [];

async function performProductSearch() {
  const searchTerm = productSearchInput ? productSearchInput.value.trim() : "";
  
  if (!searchTerm || !productsGrid) return;
  
  UI.renderLoading(productsGrid);
  
  try {
      const products = await ScannerAPI.searchProducts(searchTerm);
      renderedProducts = products;
      UI.renderProducts(productsGrid, products);
      if (productsCount) {
        if (products.length > 0) {
          productsCount.textContent = "Found " + products.length + " products";
        } else {
          productsCount.textContent = "0 results";
        }
      }
  } catch (error) {
      console.error("Error searching products:", error);
      UI.renderProductsEmpty(productsGrid);
      if (productsCount) {
        productsCount.textContent = "Error searching products";
      }
  }
}

if (searchProductBtn) {
    searchProductBtn.addEventListener("click", function() {
      performProductSearch();
    });
}

if (productSearchInput) {
    productSearchInput.addEventListener("keydown", function(e) {
        if (e.key === 'Enter') {
          performProductSearch();
        }
    });
}

const barcodeInput = document.getElementById("barcode-input");
const barcodeBtn = document.getElementById("lookup-barcode-btn");

async function performBarcodeLookup() {
    const barcode = barcodeInput ? barcodeInput.value.trim() : "";
    
    if (!barcode || !productsGrid) return;
    
    UI.renderLoading(productsGrid);
    
    try {
        const product = await ScannerAPI.getProductByBarcode(barcode);
        
        if (product) {
            renderedProducts = [product];
            UI.renderProducts(productsGrid, [product]);
            if (productsCount) {
              productsCount.textContent = "Product found";
            }
        } else {
            renderedProducts = [];
            UI.renderProductsEmpty(productsGrid);
            if (productsCount) {
              productsCount.textContent = "0 results";
            }
        }
    } catch (error) {
        console.error("Barcode lookup error:", error);
        UI.renderProductsEmpty(productsGrid);
        if (productsCount) {
          productsCount.textContent = "Error looking up barcode";
        }
    }
}

if (barcodeBtn) {
    barcodeBtn.addEventListener("click", function() {
      performBarcodeLookup();
    });
}

if (barcodeInput) {
    barcodeInput.addEventListener("keydown", function(e) {
        if (e.key === 'Enter') {
          performBarcodeLookup();
        }
    });
}


const scoreFilters = document.querySelectorAll(".nutri-score-filter");
let activeGrade = null;

if (scoreFilters.length > 0) {
    for (let i = 0; i < scoreFilters.length; i++) {
        scoreFilters[i].addEventListener("click", function() {
            const clickedGrade = this.dataset.grade;

            if (activeGrade === clickedGrade) {
                activeGrade = null;
                this.classList.remove("ring-2", "ring-offset-2", "ring-gray-500");
            } else {
                activeGrade = clickedGrade;
                
                for (let j = 0; j < scoreFilters.length; j++) {
                  scoreFilters[j].classList.remove("ring-2", "ring-offset-2", "ring-gray-500");
                }
                
                this.classList.add("ring-2", "ring-offset-2", "ring-gray-500");
            }

            if (productsGrid) {
                const cards = productsGrid.querySelectorAll(".product-card");
                let visibleCount = 0;
                
                for (let k = 0; k < cards.length; k++) {
                    const card = cards[k];
                    const cardGrade = card.dataset.grade;
                    
                    if (!activeGrade || cardGrade === activeGrade) {
                        card.style.display = "";
                        visibleCount++;
                    } else {
                        card.style.display = "none";
                    }
                }
                
                if (productsCount) {
                    if (activeGrade) {
                      productsCount.textContent = "Showing " + visibleCount + " Nutri-Score " + activeGrade.toUpperCase() + " products";
                    } else {
                      productsCount.textContent = "Found " + cards.length + " products";
                    }
                }
            }
        });
    }
}

if (productsGrid) {
  productsGrid.addEventListener("click", function(e) {
    const card = e.target.closest(".product-card");
    if (!card) return;
    
    const barcode = card.getAttribute("data-barcode");
    if (!barcode) return;
    
    const product = renderedProducts.find(function(p) {
      return p.code === barcode || p.code === String(barcode);
    });
    
    if (product) {
      openProductModalWithProduct(product);
    } else {
      openProductModal(barcode);
    }
  });
}

const productModal = document.getElementById("product-modal");
const productModalImg = document.getElementById("product-modal-img");
const productModalBrand = document.getElementById("product-modal-brand");
const productModalName = document.getElementById("product-modal-name");
const productModalQuantity = document.getElementById("product-modal-quantity");
const productModalNutriScore = document.getElementById("product-modal-nutriscore");
const productModalNova = document.getElementById("product-modal-nova");
const productModalCalories = document.getElementById("product-modal-calories");
const productModalProtein = document.getElementById("product-modal-protein");
const productModalCarbs = document.getElementById("product-modal-carbs");
const productModalFat = document.getElementById("product-modal-fat");
const productModalSugar = document.getElementById("product-modal-sugar");
const productModalSatFat = document.getElementById("product-modal-satfat");
const productModalFiber = document.getElementById("product-modal-fiber");
const productModalSalt = document.getElementById("product-modal-salt");
const productModalIngredients = document.getElementById("product-modal-ingredients");
const productModalAllergens = document.getElementById("product-modal-allergens");
const productModalAllergensContainer = document.getElementById("product-modal-allergens-container");
const productModalLogBtn = document.getElementById("product-modal-log-btn");
const productModalCloseBtn = document.getElementById("product-modal-close-btn");
const productModalClose = document.getElementById("product-modal-close");
const productModalBackdrop = document.getElementById("product-modal-backdrop");

let currentProduct = null;

function openProductModalWithProduct(product) {
  if (!productModal || !product) return;
  
  currentProduct = product;
  UI.renderProductDetails(product);
  
  productModal.classList.remove("hidden");
}

async function openProductModal(barcode) {
  if (!productModal) return;
  
  UI.toggleLoading(true);
  
  try {
    const product = await ScannerAPI.getProductByBarcode(barcode);
    
    if (product) {
      currentProduct = product;
      UI.renderProductDetails(product);
      
      productModal.classList.remove("hidden");
    } else {
      if (typeof Swal !== 'undefined') {
        Swal.fire({
          title: 'Product Not Found',
          text: 'Could not find product details for this barcode.',
          icon: 'error',
          confirmButtonColor: '#10b981'
        });
      }
    }
  } catch (error) {
    console.error("Error opening product modal:", error);
    if (typeof Swal !== 'undefined') {
      Swal.fire({
        title: 'Error',
        text: 'Failed to load product details.',
        icon: 'error',
        confirmButtonColor: '#10b981'
      });
    }
  } finally {
    UI.toggleLoading(false);
  }
}

function closeProductModal() {
  if (productModal) {
    productModal.classList.add("hidden");
  }
  currentProduct = null;
}

if (productModalClose) {
  productModalClose.addEventListener("click", closeProductModal);
}

if (productModalCloseBtn) {
  productModalCloseBtn.addEventListener("click", closeProductModal);
}

if (productModalBackdrop) {
  productModalBackdrop.addEventListener("click", closeProductModal);
}

if (productModalLogBtn) {
  productModalLogBtn.addEventListener("click", function() {
    if (currentProduct) {
      State.addToFoodLog(currentProduct);
      
      closeProductModal();
      
      if (typeof Swal !== 'undefined') {
        Swal.fire({
          title: 'Added to Log!',
          text: (currentProduct.product_name || 'Product') + ' has been added to your daily log.',
          icon: 'success',
          confirmButtonColor: '#10b981',
          timer: 2000,
          showConfirmButton: false
        }).then(function() {
        });
      }
    }
  });
}

const productCategoriesContainer = document.getElementById("product-categories");
if (productCategoriesContainer) {
  productCategoriesContainer.addEventListener("click", async function(e) {
    const button = e.target.closest(".product-category-btn");
    if (!button) return;
    
    const selectedCategory = button.getAttribute("data-category");
    if (!selectedCategory) return;
    
    const allCategoryButtons = productCategoriesContainer.querySelectorAll(".product-category-btn");
    for (let i = 0; i < allCategoryButtons.length; i++) {
      const btn = allCategoryButtons[i];
      btn.classList.remove("ring-2", "ring-offset-2", "ring-emerald-500");
      
      if (btn === button) {
        btn.classList.add("ring-2", "ring-offset-2", "ring-emerald-500");
      }
    }
    
    if (productsGrid) UI.renderLoading(productsGrid);
    
    try {
        const products = await ScannerAPI.getProductsByCategory(selectedCategory);
        
        renderedProducts = products;
        UI.renderProducts(productsGrid, products);
        if (productsCount) {
          if (products.length > 0) {
            const categorySpan = button.querySelector("span");
            const categoryDisplayName = categorySpan ? categorySpan.textContent.trim() : button.textContent.trim();
            productsCount.textContent = "Found " + products.length + " products in " + categoryDisplayName;
          } else {
            productsCount.textContent = "0 results";
          }
        }
    } catch (error) {
        console.error("Error searching products by category:", error);
        UI.renderProductsEmpty(productsGrid);
        if (productsCount) {
          productsCount.textContent = "Error loading products";
        }
    }
  });
}


const gridViewBtn = document.getElementById("grid-view-btn");
const listViewBtn = document.getElementById("list-view-btn");
let currentView = 'grid';

if (gridViewBtn) {
  gridViewBtn.addEventListener("click", function() {
    currentView = 'grid';
    
    gridViewBtn.classList.add("bg-white", "shadow-sm");
    gridViewBtn.querySelector("i").classList.remove("text-gray-500");
    gridViewBtn.querySelector("i").classList.add("text-gray-700");
    
    listViewBtn.classList.remove("bg-white", "shadow-sm");
    listViewBtn.querySelector("i").classList.remove("text-gray-700");
    listViewBtn.querySelector("i").classList.add("text-gray-500");
    
    if (recipesGrid) {
      recipesGrid.classList.remove("grid-cols-1");
      recipesGrid.classList.add("grid-cols-4");
      
      const currentMeals = recipesGrid.querySelectorAll(".recipe-card");
      if (currentMeals.length > 0) {
      }
    }
  });
}

if (listViewBtn) {
  listViewBtn.addEventListener("click", function() {
    currentView = 'list';
    
    listViewBtn.classList.add("bg-white", "shadow-sm");
    listViewBtn.querySelector("i").classList.remove("text-gray-500");
    listViewBtn.querySelector("i").classList.add("text-gray-700");
    
    gridViewBtn.classList.remove("bg-white", "shadow-sm");
    gridViewBtn.querySelector("i").classList.remove("text-gray-700");
    gridViewBtn.querySelector("i").classList.add("text-gray-500");
    
    if (recipesGrid) {
      recipesGrid.classList.remove("grid-cols-4");
      recipesGrid.classList.add("grid-cols-1");
    }
  });
}

function getCurrentView() {
  return currentView;
}

document.addEventListener("DOMContentLoaded", init);
