
export function toggleLoading(show) {
  const overlay = document.getElementById("app-loading-overlay");
  if (!overlay) return;
  
  if (show) {
    overlay.style.display = "flex";
    setTimeout(function() {
        overlay.classList.remove("opacity-0", "pointer-events-none");
    }, 10);
  } else {
    overlay.classList.add("opacity-0", "pointer-events-none");
    setTimeout(function() {
      overlay.style.display = "none";
    }, 500);
  }
}

export function renderLoading(container) {
  if (container) {
    container.innerHTML = `
      <div class="col-span-full w-full flex items-center justify-center py-20">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    `;
  }
}

export function renderEmpty(container, message) {
  if (!message) {
    message = "No recipes found";
  }
  
  if (container) {
    container.innerHTML = `
      <div class="flex flex-col items-center justify-center py-12 text-center">
        <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
        </div>
        <p class="text-gray-500 text-lg">${message}</p>
        <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
      </div>
    `;
  }
}

export function renderCategories(container, categories) {
  if (!container) {
    return;
  }
  
  container.innerHTML = "";
  
  function getCategoryStyle(categoryName) {
  if (categoryName === 'Beef') {
    return {
      icon: 'fa-solid fa-burger', // Updated to Bone icon
      bgColor: 'bg-red-100',    // switched to standard Red
      iconBg: 'bg-red-500',
      borderColor: 'border-red-200'
    };
  } else if (categoryName === 'Chicken') {
    return {
      icon: 'fa-solid fa-drumstick-bite',
      bgColor: 'bg-orange-100',
      iconBg: 'bg-orange-500',
      borderColor: 'border-orange-200'
    };
  } else if (categoryName === 'Dessert') {
    return {
      icon: 'fa-solid fa-cake-candles',
      bgColor: 'bg-pink-100',
      iconBg: 'bg-pink-500',
      borderColor: 'border-pink-200'
    };
  } else if (categoryName === 'Lamb') {
    return {
      icon: 'fa-solid fa-drumstick-bite',
      bgColor: 'bg-yellow-100',
      iconBg: 'bg-yellow-600',
      borderColor: 'border-yellow-200'
    };
  } else if (categoryName === 'Miscellaneous') {
    return {
      icon: 'fa-solid fa-bowl-rice',
      bgColor: 'bg-gray-100',
      iconBg: 'bg-gray-500',
      borderColor: 'border-gray-200'
    };
  } else if (categoryName === 'Pasta') {
    return {
      icon: 'fa-solid fa-bowl-food',
      bgColor: 'bg-yellow-100',
      iconBg: 'bg-yellow-500',
      borderColor: 'border-yellow-200'
    };
  } else if (categoryName === 'Pork') {
    return {
      icon: 'fa-solid fa-bacon',
      bgColor: 'bg-red-100',
      iconBg: 'bg-red-600',
      borderColor: 'border-red-200'
    };
  } else if (categoryName === 'Seafood') {
    return {
      icon: 'fa-solid fa-fish',
      bgColor: 'bg-blue-100',
      iconBg: 'bg-blue-500',
      borderColor: 'border-blue-200'
    };
  } else if (categoryName === 'Side') {
    return {
      icon: 'fa-solid fa-bowl-rice',
      bgColor: 'bg-green-100',
      iconBg: 'bg-green-500',
      borderColor: 'border-green-200'
    };
  } else if (categoryName === 'Starter') {
    return {
      icon: 'fa-solid fa-utensils',
      bgColor: 'bg-blue-100',
      iconBg: 'bg-blue-600',
      borderColor: 'border-blue-200'
    };
  } else if (categoryName === 'Vegan') {
    return {
      icon: 'fa-solid fa-leaf',
      bgColor: 'bg-green-100',
      iconBg: 'bg-green-600',
      borderColor: 'border-green-200'
    };
  } else if (categoryName === 'Vegetarian') {
    return {
      icon: 'fa-solid fa-seedling',
      bgColor: 'bg-lime-100',
      iconBg: 'bg-lime-500',
      borderColor: 'border-lime-200'
    };
  } else if (categoryName === 'Breakfast') {
    return {
      icon: 'fa-solid fa-mug-hot',
      bgColor: 'bg-orange-100',
      iconBg: 'bg-orange-500',
      borderColor: 'border-orange-200'
    };
  } else if (categoryName === 'Goat') {
    return {
      icon: 'fa-solid fa-drumstick-bite',
      bgColor: 'bg-gray-100',
      iconBg: 'bg-gray-600',
      borderColor: 'border-gray-200'
    };
  } else {
    return {
      icon: 'fa-solid fa-utensils',
      bgColor: 'bg-gray-100',
      iconBg: 'bg-gray-500',
      borderColor: 'border-gray-200'
    };
  }
}

  
  for (let i = 0; i < categories.length; i++) {
    const category = categories[i];
    const categoryName = category.strCategory;
    
    const style = getCategoryStyle(categoryName);
    
    const categoryCard = `
      <div class="category-card ${style.bgColor} rounded-2xl p-4 border ${style.borderColor} hover:shadow-lg cursor-pointer transition-all group" data-category="${categoryName}">
        <div class="flex items-center gap-3">
          <div class="text-white w-10 h-10 ${style.iconBg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
            <i class="${style.icon}"></i>
          </div>
          <div>
            <h3 class="text-sm font-bold text-gray-900">${categoryName}</h3>
          </div>
        </div>
      </div>
    `;
    
    container.innerHTML += categoryCard;
  }
}


function getDietTags(category) {
  if (category === 'Beef') {
    return ['HIGH PROTEIN'];
  } else if (category === 'Chicken') {
    return ['HIGH PROTEIN', 'LOW CARB'];
  } else if (category === 'Seafood') {
    return ['HIGH PROTEIN', 'LOW CARB'];
  } else if (category === 'Lamb') {
    return ['HIGH PROTEIN'];
  } else if (category === 'Pork') {
    return ['HIGH PROTEIN'];
  } else if (category === 'Vegetarian') {
    return ['VEGAN', 'GLUTEN-FREE'];
  } else if (category === 'Vegan') {
    return ['VEGAN', 'GLUTEN-FREE'];
  } else if (category === 'Breakfast') {
    return ['QUICK MEALS'];
  } else if (category === 'Dessert') {
    return ['SWEET'];
  } else if (category === 'Side') {
    return ['LOW CARB'];
  } else if (category === 'Starter') {
    return ['QUICK MEALS'];
  } else if (category === 'Pasta') {
    return ['MEDITERRANEAN'];
  } else {
    return [];
  }
}

export function renderMeals(container, meals, categoryName, viewMode) {
  if (!container) {
    return;
  }
  
  container.innerHTML = "";
  
  if (!meals || meals.length === 0) {
    renderEmpty(container);
    return;
  }
  
  const isListView = container.classList.contains('grid-cols-1');
  
  const tagColors = ['bg-emerald-500', 'bg-blue-500', 'bg-purple-500', 'bg-amber-500'];
  
  for (let i = 0; i < meals.length; i++) {
    const meal = meals[i];
    
    let category = "";
    if (meal.strCategory) {
      category = meal.strCategory;
    } else if (categoryName) {
      category = categoryName;
    }
    
    let area = "";
    if (meal.strArea) {
      area = meal.strArea;
    }
    
    const tags = getDietTags(category);
    
    let tagsHTML = "";
    for (let j = 0; j < tags.length; j++) {
      const tag = tags[j];
      const colorClass = tagColors[j % tagColors.length];
      
      tagsHTML += `
        <span class="px-2 py-1 ${colorClass} text-white text-[10px] font-bold rounded uppercase tracking-wide shadow-sm">
          ${tag}
        </span>
      `;
    }
    
    let mealCard;
    
    if (isListView) {
      mealCard = `
        <div class="recipe-card bg-white rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer group flex gap-6 p-6" data-meal-id="${meal.idMeal}">
          <div class="relative w-44 h-44 overflow-hidden rounded-xl shrink-0">
            <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="${meal.strMealThumb}" alt="${meal.strMeal}" loading="lazy" />
          </div>
          <div class="flex-1 flex flex-col min-w-0">
            <h3 class="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">${meal.strMeal}</h3>
            <p class="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">Delicious ${category ? category.toLowerCase() : 'meal'} recipe to try!</p>
            <div class="flex items-center gap-4 mt-auto">
              ${category ? '<div class="inline-flex items-center gap-2"><i class="fa-solid fa-utensils text-emerald-600"></i><span class="text-sm font-medium text-gray-900">' + category + '</span></div>' : ''}
              ${area ? '<div class="inline-flex items-center gap-2"><i class="fa-solid fa-globe text-blue-500"></i><span class="text-sm font-medium text-gray-900">' + area + '</span></div>' : ''}
            </div>
          </div>
        </div>
      `;
    } else {
      mealCard = `
        <div class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" data-meal-id="${meal.idMeal}">
          <div class="relative h-48 overflow-hidden">
            <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src="${meal.strMealThumb}" alt="${meal.strMeal}" loading="lazy" />
            <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
              ${tagsHTML}
            </div>
            <div class="absolute bottom-3 left-3 flex gap-2">
               ${category ? '<span class="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700 shadow-sm">' + category + '</span>' : ''}
               ${area ? '<span class="px-2.5 py-1 bg-emerald-500/90 backdrop-blur-sm text-xs font-semibold rounded-full text-white shadow-sm">' + area + '</span>' : ''}
            </div>
          </div>
          <div class="p-4">
            <h3 class="text-base font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors line-clamp-1">${meal.strMeal}</h3>
            <p class="text-xs text-gray-600 mb-3 line-clamp-2">Delicious ${category ? category.toLowerCase() : 'meal'} recipe to try!</p>
            <div class="flex items-center justify-between text-xs">
              ${category ? '<span class="font-semibold text-gray-900"><i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>' + category + '</span>' : '<span></span>'}
              ${area ? '<span class="font-semibold text-gray-500"><i class="fa-solid fa-globe text-blue-500 mr-1"></i>' + area + '</span>' : '<span></span>'}
            </div>
          </div>
        </div>
      `;
    }
    
    container.innerHTML += mealCard;
  }
}

export function renderMealDetails(container, meal) {
  if (!container || !meal) {
    return;
  }
  
  const heroImage = container.querySelector(".bg-white.rounded-2xl.shadow-lg .relative img");
  if (heroImage) {
    heroImage.src = meal.strMealThumb;
    heroImage.alt = meal.strMeal;
  }
  
  const titleElement = container.querySelector(".bg-white.rounded-2xl.shadow-lg h1");
  if (titleElement) {
    titleElement.textContent = meal.strMeal;
  }
  
  const tagsContainer = container.querySelector(".flex.items-center.gap-3.mb-3");
  if (tagsContainer) {
    let tagsHTML = "";
    
    if (meal.strCategory) {
      tagsHTML += '<span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">' + meal.strCategory + '</span>';
    }
    
    if (meal.strArea) {
      tagsHTML += '<span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">' + meal.strArea + '</span>';
    }
    
    tagsContainer.innerHTML = tagsHTML;
  }
  
  const ingredients = getIngredients(meal);
  const ingredientsGrid = container.querySelector(".grid.grid-cols-1.md\\:grid-cols-2.gap-3");
  
  if (ingredientsGrid) {
    ingredientsGrid.innerHTML = "";
    
    for (let i = 0; i < ingredients.length; i++) {
      const ingredient = ingredients[i];
      
      const ingredientHTML = `
        <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
          <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" />
          <span class="text-gray-700">
            <span class="font-medium text-gray-900">${ingredient.measure}</span> ${ingredient.name}
          </span>
        </div>
      `;
      
      ingredientsGrid.innerHTML += ingredientHTML;
    }
    
    const countElement = container.querySelector(".text-sm.font-normal.text-gray-500.ml-auto");
    if (countElement) {
      countElement.textContent = ingredients.length + " items";
    }
  }
  
  const instructions = getInstructions(meal);
  const instructionsContainer = container.querySelector(".space-y-4");
  
  if (instructionsContainer) {
    instructionsContainer.innerHTML = "";
    
    for (let i = 0; i < instructions.length; i++) {
      const step = instructions[i];
      const stepNumber = i + 1;
      
      const stepHTML = `
        <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
          <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">${stepNumber}</div>
          <p class="text-gray-700 leading-relaxed pt-2">${step}</p>
        </div>
      `;
      
      instructionsContainer.innerHTML += stepHTML;
    }
  }
  
  if (meal.strYoutube) {
    const videoFrame = container.querySelector("iframe");
    if (videoFrame) {
      let videoId = "";
      
      if (meal.strYoutube.includes("v=")) {
        const parts = meal.strYoutube.split("v=");
        videoId = parts[1];
        if (videoId.includes("&")) {
          videoId = videoId.split("&")[0];
        }
      } else if (meal.strYoutube.includes("youtu.be/")) {
        const parts = meal.strYoutube.split("youtu.be/");
        videoId = parts[1];
        if (videoId.includes("?")) {
          videoId = videoId.split("?")[0];
        }
      }
      
      if (videoId) {
        videoFrame.src = "https://www.youtube.com/embed/" + videoId;
        videoFrame.parentElement.style.display = "block";
      } else {
         videoFrame.parentElement.style.display = "none";
      }
    }
  } else {
    const videoFrame = container.querySelector("iframe");
    if (videoFrame) {
          videoFrame.parentElement.style.display = "none";
    }
  }
  
  const logButton = document.getElementById("log-meal-btn");
  if (logButton) {
    logButton.setAttribute("data-meal-id", meal.idMeal);
  }
}


function getIngredients(meal) {
  const ingredientsList = [];
  
  for (let i = 1; i <= 20; i++) {
    const ingredientKey = "strIngredient" + i;
    const measureKey = "strMeasure" + i;
    
    const ingredientName = meal[ingredientKey];
    const ingredientMeasure = meal[measureKey];
    
    if (ingredientName && ingredientName.trim() !== "") {
      let measure = "";
      if (ingredientMeasure) {
        measure = ingredientMeasure;
      }
      
      ingredientsList.push({
        name: ingredientName,
        measure: measure
      });
    }
  }
  
  return ingredientsList;
}


function getInstructions(meal) {
  if (!meal.strInstructions) {
    return [];
  }
  
  let steps = meal.strInstructions.split(/\r\n|\n/);
  
  if (steps.length === 1) {
    steps = meal.strInstructions.split(/\.\s+/);
  }
  
  const cleanedSteps = [];
  for (let i = 0; i < steps.length; i++) {
    if (steps[i].trim() !== "") {
      cleanedSteps.push(steps[i]);
    }
  }
  
  return cleanedSteps;
}

export function renderFoodLog(container, foodLog) {
  if (!container) return;
  
  let totalCals = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;

  for (let i = 0; i < foodLog.length; i++) {
    const item = foodLog[i];
    
    const isProduct = item.product_name || item.code;
    
    if (isProduct) {
      const nutriments = item.nutriments || {};
      const calories = Math.round(nutriments['energy-kcal_100g'] || 0);
      const protein = nutriments.protein_100g || 0;
      const carbs = nutriments.carbohydrates_100g || 0;
      const fat = nutriments.fat_100g || 0;
      
      totalCals = totalCals + calories;
      totalProtein = totalProtein + protein;
      totalCarbs = totalCarbs + carbs;
      totalFat = totalFat + fat;
    } else {
      const mealId = item.idMeal ? parseInt(item.idMeal) : 0;
      
      const calories = (mealId % 500) + 200; 
      totalCals = totalCals + calories;
      totalProtein = totalProtein + ((mealId % 30) + 10);
      totalCarbs = totalCarbs + ((mealId % 60) + 20);
      totalFat = totalFat + ((mealId % 20) + 5);
    }
  }

  const todaySection = document.getElementById('foodlog-today-section');
  if (todaySection) {
      todaySection.innerHTML = `
        <h3 class="text-lg font-bold text-gray-900 mb-4">
          <i class="fa-solid fa-fire text-orange-500 mr-2"></i>
          Today's Nutrition
        </h3>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <!-- Calories -->
          <div class="bg-emerald-50 rounded-xl p-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">Calories</span>
              <span class="text-sm text-gray-500">${Math.round(totalCals)} / 2000 kcal</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2.5">
              <div class="bg-emerald-500 h-2.5 rounded-full" style="width: ${Math.min((totalCals/2000)*100, 100)}%"></div>
            </div>
          </div>
          <!-- Protein -->
          <div class="bg-blue-50 rounded-xl p-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">Protein</span>
              <span class="text-sm text-gray-500">${Math.round(totalProtein)} / 50 g</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2.5">
              <div class="bg-blue-500 h-2.5 rounded-full" style="width: ${Math.min((totalProtein/50)*100, 100)}%"></div>
            </div>
          </div>
          <!-- Carbs -->
          <div class="bg-amber-50 rounded-xl p-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">Carbs</span>
              <span class="text-sm text-gray-500">${Math.round(totalCarbs)} / 250 g</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2.5">
              <div class="bg-amber-500 h-2.5 rounded-full" style="width: ${Math.min((totalCarbs/250)*100, 100)}%"></div>
            </div>
          </div>
          <!-- Fat -->
          <div class="bg-purple-50 rounded-xl p-4">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-semibold text-gray-700">Fat</span>
              <span class="text-sm text-gray-500">${Math.round(totalFat)} / 65 g</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2.5">
              <div class="bg-purple-500 h-2.5 rounded-full" style="width: ${Math.min((totalFat/65)*100, 100)}%"></div>
            </div>
          </div>
        </div>

        <div class="border-t border-gray-200 pt-4">
          <div class="flex items-center justify-between mb-3">
            <h4 class="text-sm font-semibold text-gray-700">Logged Items (${foodLog.length})</h4>
            ${foodLog.length > 0 ? `
            <button id="clear-all-log-btn" class="text-red-500 hover:text-red-700 text-xs font-semibold flex items-center gap-1 transition-colors px-2 py-1 rounded hover:bg-red-50">
                <i class="fa-solid fa-trash-can"></i> Clear All
            </button>
            ` : ''}
          </div>
          <div id="logged-items-list" class="space-y-2">
            ${foodLog.length === 0 ? `
            <div class="text-center py-12">
              <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="fa-solid fa-utensils text-2xl text-gray-400"></i>
              </div>
              <p class="font-medium text-gray-900 mb-1">No food logged today</p>
              <p class="text-sm text-gray-500 mb-6">Start tracking your nutrition by logging meals or scanning products</p>
              
              <div class="flex items-center justify-center gap-3">
                <button class="empty-state-browse-btn px-4 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors flex items-center gap-2">
                  <i class="fa-solid fa-plus"></i> Browse Recipes
                </button>
                <button class="empty-state-scan-btn px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
                  <i class="fa-solid fa-barcode"></i> Scan Product
                </button>
              </div>
            </div>
            ` : foodLog.map(item => {
              const isProduct = item.product_name || item.code;
              const itemName = isProduct ? (item.product_name || "Unknown Product") : (item.strMeal || "Unknown Meal");
              const itemImage = isProduct ? (item.image_front_small_url || item.image_url || "src/images/no-image.png") : (item.strMealThumb || "");
              let itemCalories = 0;
              
              if (isProduct) {
                const nutriments = item.nutriments || {};
                itemCalories = Math.round(nutriments['energy-kcal_100g'] || 0);
              } else {
                const mealId = item.idMeal ? parseInt(item.idMeal) : 0;
                itemCalories = (mealId % 500) + 200;
              }
              
              return `
            <div class="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-xl shadow-sm group">
                <img src="${itemImage}" class="w-12 h-12 rounded-lg object-cover" alt="${itemName}" />
                <div class="flex-1">
                    <p class="font-bold text-gray-900 text-sm">${itemName}</p>
                    <p class="text-xs text-gray-500">${itemCalories} kcal</p>
                </div>
                <button class="delete-log-btn w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100" data-log-id="${item.id}">
                  <i class="fa-solid fa-trash"></i>
                </button>
            </div>
            `;
            }).join('')}
          </div>
        </div>
      `;
  }
  
  renderWeeklyOverview(foodLog);
}

function renderWeeklyOverview(foodLog) {
  const chartContainer = document.getElementById("weekly-chart");
  if (!chartContainer) return;
  
  const days = [];
  const today = new Date();
  
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push(d);
  }
  
  const stats = [];
  
  for (let i = 0; i < days.length; i++) {
    const day = days[i];
    const dateStr = day.toISOString().split('T')[0];
    const isToday = (i === days.length - 1);
    
    const daysMeals = [];
    for (let j = 0; j < foodLog.length; j++) {
      if (foodLog[j].date.startsWith(dateStr)) {
        daysMeals.push(foodLog[j]);
      }
    }
    
    let dailyCals = 0;
    for (let k = 0; k < daysMeals.length; k++) {
        const mealId = daysMeals[k].idMeal ? parseInt(daysMeals[k].idMeal) : 0;
        const cals = (mealId % 500) + 200;
        dailyCals = dailyCals + cals;
    }
    
    stats.push({
      date: day,
      dayName: day.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNum: day.getDate(),
      cals: dailyCals,
      items: daysMeals.length,
      isToday: isToday
    });
  }
  
  chartContainer.className = ""; 
  
  let calendarHTML = '<div class="flex justify-between w-full overflow-x-auto pb-2">';
  
  for (let i = 0; i < stats.length; i++) {
    const day = stats[i];
    
    const bgClass = day.isToday ? 'bg-indigo-50 border border-indigo-100' : 'hover:bg-gray-50';
    const numberClass = day.isToday ? 'text-indigo-600' : 'text-gray-900';
    const calsClass = day.cals > 0 ? 'text-emerald-500' : 'text-gray-300';
    
    calendarHTML += `
      <div class="flex flex-col items-center min-w-[60px] p-2 rounded-xl transition-colors ${bgClass}">
        <span class="text-xs font-medium text-gray-500 mb-1">${day.dayName}</span>
        <span class="text-lg font-bold ${numberClass} mb-2">${day.dayNum}</span>
        <span class="text-sm font-bold ${calsClass}">${day.cals}</span>
        <span class="text-[10px] text-gray-400">kcal</span>
        ${day.items > 0 ? '<span class="mt-1 text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded-full">' + day.items + ' items</span>' : ''}
      </div>
    `;
  }
  
  calendarHTML += '</div>';
  chartContainer.innerHTML = calendarHTML;
  
  const overviewBox = chartContainer.parentElement;
  if (overviewBox) {
    let statsRow = document.getElementById("weekly-stats-row");
    if (!statsRow) {
      statsRow = document.createElement("div");
      statsRow.id = "weekly-stats-row";
      statsRow.className = "grid grid-cols-1 md:grid-cols-3 gap-4 mb-6";
      overviewBox.insertAdjacentElement("afterend", statsRow);
    }
    
    let totalWeeklyCals = 0;
    let totalWeeklyItems = 0;
    let activeDays = 0;
    let daysOnGoal = 0;
    
    for (let i = 0; i < stats.length; i++) {
      totalWeeklyCals = totalWeeklyCals + stats[i].cals;
      totalWeeklyItems = totalWeeklyItems + stats[i].items;
      
      if (stats[i].cals > 0) {
        activeDays = activeDays + 1;
      }
      
      if (stats[i].cals >= 1800 && stats[i].cals <= 2500) {
        daysOnGoal = daysOnGoal + 1;
      }
    }
    
    let avgCals = 0;
    if (activeDays > 0) {
      avgCals = Math.round(totalWeeklyCals / activeDays);
    }
    
    statsRow.innerHTML = `
      <!-- Weekly Average -->
      <div class="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
          <i class="fa-solid fa-chart-line text-xl"></i>
        </div>
        <div>
           <p class="text-sm font-medium text-gray-500" title="Average based on ${activeDays} active day(s)">Weekly Average</p>
           <p class="text-xl font-bold text-gray-900">${avgCals} kcal</p>
        </div>
      </div>
      
      <!-- Total Items -->
      <div class="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
          <i class="fa-solid fa-utensils text-xl"></i>
        </div>
        <div>
           <p class="text-sm font-medium text-gray-500">Total Items This Week</p>
           <p class="text-xl font-bold text-gray-900">${totalWeeklyItems} items</p>
        </div>
      </div>
      
      <!-- Days On Goal -->
      <div class="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
          <i class="fa-solid fa-bullseye text-xl"></i>
        </div>
        <div>
           <p class="text-sm font-medium text-gray-500">Days On Goal</p>
           <p class="text-xl font-bold text-gray-900">${daysOnGoal} / 7</p>
        </div>
      </div>
    `;
  }
}

export function renderProductsEmpty(container) {
  if (!container) return;
  
  container.innerHTML = `
    <div class="col-span-full flex flex-col items-center justify-center py-16 text-center">
      <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-box-open text-gray-400 text-2xl"></i>
      </div>
      <p class="text-gray-700 text-lg font-medium mb-1">No products to display</p>
      <p class="text-gray-500 text-sm">Search for a product or browse by category</p>
    </div>
  `;
}

export function renderProductDetails(product) {
  const name = product.product_name || "Unknown Product";
  const brand = product.brands || "Unknown Brand";
  const image = product.image_front_small_url || product.image_url || "src/images/no-image.png";
  const quantity = product.quantity || product.product_quantity || "100g";
  const nutriScore = product.nutriscore_grade ? product.nutriscore_grade.toUpperCase() : '?';
  const novaGroup = product.nova_group || product.nova_groups || "?";
  
  const nutriments = product.nutriments || {};
  const cals = Math.round(nutriments['energy-kcal_100g'] || 0);
  const protein = (nutriments.protein_100g || 0).toFixed(1);
  const carbs = (nutriments.carbohydrates_100g || 0).toFixed(1);
  const fat = (nutriments.fat_100g || 0).toFixed(1);
  const sugar = (nutriments.sugars_100g || 0).toFixed(1);
  const satFat = (nutriments['saturated-fat_100g'] || 0).toFixed(2);
  const fiber = (nutriments.fiber_100g || 0).toFixed(1);
  const salt = (nutriments.salt_100g || 0).toFixed(2);
  
  const ingredients = product.ingredients_text || product.ingredients_text_en || "No ingredients listed.";
  
  const allergens = product.allergens || "";
  const allergensTags = product.allergens_tags || [];
  let allergensText = "";
  if (allergensTags.length > 0) {
    allergensText = allergensTags.map(function(tag) {
      return tag.replace(/^en:/, "").replace(/-/g, " ");
    }).join(", ");
  } else if (allergens) {
    allergensText = allergens.replace(/en:/g, "").replace(/-/g, " ");
  }
  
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
  
  if (productModalImg) productModalImg.src = image;
  if (productModalBrand) productModalBrand.textContent = brand;
  if (productModalName) productModalName.textContent = name;
  if (productModalQuantity) productModalQuantity.textContent = quantity;
  
  if (productModalNutriScore) {
    const scoreText = nutriScore + " Nutri-Score " + (nutriScore === 'A' ? 'Excellent' : nutriScore === 'B' ? 'Good' : nutriScore === 'C' ? 'Fair' : nutriScore === 'D' ? 'Poor' : nutriScore === 'E' ? 'Very Poor' : 'Unknown');
    productModalNutriScore.textContent = scoreText;
    productModalNutriScore.className = "px-3 py-1 text-white text-xs font-bold rounded-full";
    if (nutriScore === 'A') productModalNutriScore.classList.add("bg-green-500");
    else if (nutriScore === 'B') productModalNutriScore.classList.add("bg-lime-500");
    else if (nutriScore === 'C') productModalNutriScore.classList.add("bg-yellow-500");
    else if (nutriScore === 'D') productModalNutriScore.classList.add("bg-orange-500");
    else if (nutriScore === 'E') productModalNutriScore.classList.add("bg-red-500");
    else productModalNutriScore.classList.add("bg-gray-400");
  }
  
  if (productModalNova) {
    productModalNova.textContent = novaGroup + " NOVA Processed";
    productModalNova.className = "px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full";
  }
  
  if (productModalCalories) productModalCalories.textContent = cals;
  if (productModalProtein) productModalProtein.textContent = protein;
  if (productModalCarbs) productModalCarbs.textContent = carbs;
  if (productModalFat) productModalFat.textContent = fat;
  if (productModalSugar) productModalSugar.textContent = sugar;
  if (productModalSatFat) productModalSatFat.textContent = satFat;
  if (productModalFiber) productModalFiber.textContent = fiber;
  if (productModalSalt) productModalSalt.textContent = salt;
  
  const maxProtein = 50;
  const maxCarbs = 250;
  const maxFat = 65;
  const maxSugar = 50;
  
  const proteinBar = document.getElementById("product-modal-protein-bar");
  const carbsBar = document.getElementById("product-modal-carbs-bar");
  const fatBar = document.getElementById("product-modal-fat-bar");
  const sugarBar = document.getElementById("product-modal-sugar-bar");
  
  if (proteinBar) {
    const proteinPercent = Math.min((parseFloat(protein) / maxProtein) * 100, 100);
    proteinBar.style.width = proteinPercent + "%";
  }
  if (carbsBar) {
    const carbsPercent = Math.min((parseFloat(carbs) / maxCarbs) * 100, 100);
    carbsBar.style.width = carbsPercent + "%";
  }
  if (fatBar) {
    const fatPercent = Math.min((parseFloat(fat) / maxFat) * 100, 100);
    fatBar.style.width = fatPercent + "%";
  }
  if (sugarBar) {
    const sugarPercent = Math.min((parseFloat(sugar) / maxSugar) * 100, 100);
    sugarBar.style.width = sugarPercent + "%";
  }
  
  if (productModalIngredients) {
    productModalIngredients.textContent = ingredients;
  }
  
  if (allergensText && productModalAllergens && productModalAllergensContainer) {
    productModalAllergens.textContent = allergensText;
    productModalAllergensContainer.classList.remove("hidden");
  } else if (productModalAllergensContainer) {
    productModalAllergensContainer.classList.add("hidden");
  }
}

export function renderProducts(container, products) {
  if (!container) return;
  
  container.innerHTML = "";
  
  if (!products || products.length === 0) {
    renderProductsEmpty(container);
    return;
  }
  
  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    
    const name = product.product_name || "Unknown Product";
    const brand = product.brands || "Unknown Brand";
    const image = product.image_front_small_url || "src/images/no-image.png";
    const barcode = product.code;
    const nutriScore = product.nutriscore_grade ? product.nutriscore_grade.toUpperCase() : '?';
    
    const nutriments = product.nutriments || {};
    const cals = Math.round(nutriments['energy-kcal_100g'] || 0);
    const protein = (nutriments.protein_100g || 0).toFixed(1);
    const carbs = (nutriments.carbohydrates_100g || 0).toFixed(1);
    const fat = (nutriments.fat_100g || 0).toFixed(1);
    const sugar = (nutriments.sugars_100g || 0).toFixed(1);
    
    let scoreClass = "bg-gray-400";
    if (nutriScore === 'A') scoreClass = "bg-green-500";
    if (nutriScore === 'B') scoreClass = "bg-lime-500";
    if (nutriScore === 'C') scoreClass = "bg-yellow-500";
    if (nutriScore === 'D') scoreClass = "bg-orange-500";
    if (nutriScore === 'E') scoreClass = "bg-red-500";

    const productCard = `
      <div class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" data-barcode="${barcode}" data-grade="${nutriScore.toLowerCase()}">
        <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
          <img class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" src="${image}" alt="${name}" loading="lazy" />
          <div class="absolute top-2 left-2 ${scoreClass} text-white text-xs font-bold px-2 py-1 rounded uppercase">
            Nutri-Score ${nutriScore}
          </div>
        </div>

        <div class="p-4">
          <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">${brand}</p>
          <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors text-sm">${name}</h3>

          <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
            <span><i class="fa-solid fa-weight-scale mr-1"></i>100g</span>
            <span><i class="fa-solid fa-fire mr-1"></i>${cals} kcal</span>
          </div>

          <div class="grid grid-cols-4 gap-1 text-center">
            <div class="bg-emerald-50 rounded p-1.5">
               <p class="text-xs font-bold text-emerald-700">${protein}g</p>
               <p class="text-[10px] text-gray-500">Prot</p>
            </div>
            <div class="bg-blue-50 rounded p-1.5">
               <p class="text-xs font-bold text-blue-700">${carbs}g</p>
               <p class="text-[10px] text-gray-500">Carb</p>
            </div>
            <div class="bg-purple-50 rounded p-1.5">
               <p class="text-xs font-bold text-purple-700">${fat}g</p>
               <p class="text-[10px] text-gray-500">Fat</p>
            </div>
            <div class="bg-orange-50 rounded p-1.5">
               <p class="text-xs font-bold text-orange-700">${sugar}g</p>
               <p class="text-[10px] text-gray-500">Sug</p>
            </div>
          </div>
        </div>
      </div>
    `;
    
    container.innerHTML += productCard;
  }
}
      

