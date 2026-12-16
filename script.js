// ==========================================
// 1. BUILT-IN RECIPE DATASET (18 Recipes)
// ==========================================
const RECIPES = [
  {
    id: 1,
    title: "Garlic Butter Herb Pasta",
    diet: "Vegetarian",
    prepTime: 15,
    difficulty: "Easy",
    calories: 420,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80",
    ingredients: ["pasta", "garlic", "butter", "cheese", "lemon", "parsley"],
    instructions: [
      "Boil pasta in salted water until al dente, reserving 1/2 cup of pasta water.",
      "Melt butter in a skillet over medium heat and sauté minced garlic for 1 minute.",
      "Toss cooked pasta into the skillet with reserved pasta water and lemon juice.",
      "Stir in grated cheese and chopped parsley before serving warm."
    ]
  },
  {
    id: 2,
    title: "Classic Tomato & Egg Shakshuka",
    diet: "Vegetarian",
    prepTime: 20,
    difficulty: "Easy",
    calories: 310,
    image: "https://images.unsplash.com/photo-1590412227252-567eb3c54e8b?auto=format&fit=crop&w=800&q=80",
    ingredients: ["eggs", "tomato", "onion", "garlic", "bell pepper", "olive oil"],
    instructions: [
      "Heat olive oil in a pan and sauté diced onion and bell pepper until soft.",
      "Add minced garlic and chopped tomatoes; simmer for 8 minutes until thickened.",
      "Make small wells in the sauce and crack eggs directly into them.",
      "Cover and cook for 5–6 minutes until egg whites are set."
    ]
  },
  {
    id: 3,
    title: "15-Minute Egg Fried Rice",
    diet: "High-Protein",
    prepTime: 15,
    difficulty: "Easy",
    calories: 460,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80",
    ingredients: ["rice", "eggs", "onion", "garlic", "soy sauce", "peas"],
    instructions: [
      "Scramble beaten eggs in a hot oiled wok or skillet, then set aside.",
      "Sauté chopped onion, garlic, and peas for 2 minutes over high heat.",
      "Add cold cooked rice and soy sauce; stir-fry for 4 minutes.",
      "Fold scrambled eggs back into the rice and serve immediately."
    ]
  },
  {
    id: 4,
    title: "Lemon Herb Pan-Seared Chicken",
    diet: "High-Protein",
    prepTime: 25,
    difficulty: "Medium",
    calories: 390,
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80",
    ingredients: ["chicken", "lemon", "garlic", "olive oil", "butter"],
    instructions: [
      "Season chicken breasts with salt, pepper, and minced garlic.",
      "Sear chicken in olive oil for 6 minutes per side until golden brown.",
      "Turn heat down, add butter and fresh lemon juice, and baste the chicken.",
      "Let rest for 5 minutes before slicing."
    ]
  },
  {
    id: 5,
    title: "Crispy Garlic Roasted Potatoes",
    diet: "Vegan",
    prepTime: 35,
    difficulty: "Easy",
    calories: 290,
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80",
    ingredients: ["potato", "garlic", "olive oil", "rosemary"],
    instructions: [
      "Preheat oven to 220°C (425°F) and cut potatoes into bite-sized cubes.",
      "Toss potatoes with olive oil, crushed garlic, rosemary, salt, and pepper.",
      "Roast on a baking sheet for 30 minutes, flipping halfway for even crispiness."
    ]
  },
  {
    id: 6,
    title: "Spinach & Cheese Omelette",
    diet: "Vegetarian",
    prepTime: 10,
    difficulty: "Easy",
    calories: 330,
    image: "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=800&q=80",
    ingredients: ["eggs", "spinach", "cheese", "butter", "milk"],
    instructions: [
      "Whisk eggs with a splash of milk, salt, and pepper.",
      "Melt butter in a nonstick pan and wilt fresh spinach for 1 minute.",
      "Pour in eggs; once mostly set, sprinkle cheese on one half, fold, and serve."
    ]
  },
  {
    id: 7,
    title: "Creamy Tomato Basil Soup",
    diet: "Vegetarian",
    prepTime: 25,
    difficulty: "Easy",
    calories: 270,
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
    ingredients: ["tomato", "onion", "garlic", "butter", "milk"],
    instructions: [
      "Sauté diced onion and garlic in butter until translucent.",
      "Add chopped tomatoes and 1 cup water; simmer for 15 minutes.",
      "Blend until smooth, stir in milk on low heat, and season to taste."
    ]
  },
  {
    id: 8,
    title: "Chickpea & Spinach Coconut Curry",
    diet: "Vegan",
    prepTime: 25,
    difficulty: "Easy",
    calories: 410,
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
    ingredients: ["chickpeas", "spinach", "tomato", "onion", "garlic", "coconut milk"],
    instructions: [
      "Sauté onion and garlic until fragrant, then add diced tomatoes.",
      "Pour in chickpeas and coconut milk; simmer for 10 minutes.",
      "Stir in fresh spinach until wilted and serve over warm rice."
    ]
  },
  {
    id: 9,
    title: "Cheesy Grilled Tomato Toast",
    diet: "Vegetarian",
    prepTime: 10,
    difficulty: "Easy",
    calories: 350,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
    ingredients: ["bread", "cheese", "tomato", "butter", "garlic"],
    instructions: [
      "Butter the outside of two bread slices and rub lightly with raw garlic.",
      "Layer sliced cheese and thin tomato slices between the bread.",
      "Toast in a skillet over medium heat for 3 minutes per side until golden."
    ]
  },
  {
    id: 10,
    title: "Chicken & Rice Skillet Bowl",
    diet: "High-Protein",
    prepTime: 30,
    difficulty: "Medium",
    calories: 510,
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    ingredients: ["chicken", "rice", "onion", "garlic", "tomato", "olive oil"],
    instructions: [
      "Brown diced chicken pieces in olive oil, then remove from pan.",
      "Sauté onion, garlic, and diced tomato for 3 minutes.",
      "Add uncooked rice, 2 cups water, and chicken; cover and simmer 18 minutes."
    ]
  },
  {
    id: 11,
    title: "Mediterranean Chickpea Salad",
    diet: "Vegan",
    prepTime: 10,
    difficulty: "Easy",
    calories: 320,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    ingredients: ["chickpeas", "tomato", "cucumber", "onion", "lemon", "olive oil"],
    instructions: [
      "Drain and rinse chickpeas into a large mixing bowl.",
      "Dice tomato, cucumber, and red onion; add to the chickpeas.",
      "Dress with olive oil, fresh lemon juice, salt, and black pepper."
    ]
  },
  {
    id: 12,
    title: "Classic French Toast",
    diet: "Vegetarian",
    prepTime: 12,
    difficulty: "Easy",
    calories: 380,
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=800&q=80",
    ingredients: ["bread", "eggs", "milk", "butter", "cinnamon"],
    instructions: [
      "Whisk eggs, milk, and cinnamon in a shallow dish.",
      "Dip bread slices into the mixture for 10 seconds per side.",
      "Cook on a buttered skillet over medium heat until golden brown."
    ]
  },
  {
    id: 13,
    title: "Spaghetti Aglio e Olio",
    diet: "Vegan",
    prepTime: 15,
    difficulty: "Easy",
    calories: 400,
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80",
    ingredients: ["pasta", "garlic", "olive oil", "chili flakes", "parsley"],
    instructions: [
      "Cook pasta until al dente and save 1/2 cup cooking water.",
      "Gently toast thinly sliced garlic and chili flakes in olive oil.",
      "Toss pasta with garlic oil, pasta water, and chopped parsley."
    ]
  },
  {
    id: 14,
    title: "Spanish Potato & Onion Omelette",
    diet: "Vegetarian",
    prepTime: 30,
    difficulty: "Medium",
    calories: 390,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    ingredients: ["eggs", "potato", "onion", "olive oil"],
    instructions: [
      "Thinly slice potatoes and onions; cook gently in olive oil until tender.",
      "Drain excess oil and fold the warm potatoes into beaten eggs.",
      "Pour back into skillet, cook until firm, flip using a plate, and finish cooking."
    ]
  },
  {
    id: 15,
    title: "Garlic Lemon Spinach Sauté",
    diet: "Vegan",
    prepTime: 8,
    difficulty: "Easy",
    calories: 140,
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80",
    ingredients: ["spinach", "garlic", "olive oil", "lemon"],
    instructions: [
      "Warm olive oil in a wide skillet and sauté sliced garlic for 30 seconds.",
      "Add fresh spinach in batches and toss until bright green and wilted.",
      "Finish with a squeeze of fresh lemon juice and sea salt."
    ]
  },
  {
    id: 16,
    title: "Creamy Mushroom & Garlic Pasta",
    diet: "Vegetarian",
    prepTime: 22,
    difficulty: "Easy",
    calories: 470,
    image: "https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=800&q=80",
    ingredients: ["pasta", "mushroom", "garlic", "butter", "milk", "cheese"],
    instructions: [
      "Boil pasta while sautéing sliced mushrooms and garlic in butter.",
      "Pour in milk and grated cheese, stirring until a light creamy sauce forms.",
      "Toss drained pasta into the sauce and season with black pepper."
    ]
  },
  {
    id: 17,
    title: "Zesty Bean & Rice Burrito Bowl",
    diet: "Vegan",
    prepTime: 20,
    difficulty: "Easy",
    calories: 440,
    image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=800&q=80",
    ingredients: ["rice", "black beans", "tomato", "onion", "lemon", "corn"],
    instructions: [
      "Warm cooked rice and black beans in a pan with a splash of water.",
      "Top with diced tomato, finely chopped onion, and sweet corn.",
      "Drizzle with fresh lemon juice and serve."
    ]
  },
  {
    id: 18,
    title: "Savory Garlic Chicken Stir-Fry",
    diet: "High-Protein",
    prepTime: 20,
    difficulty: "Easy",
    calories: 380,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80",
    ingredients: ["chicken", "bell pepper", "onion", "garlic", "soy sauce", "olive oil"],
    instructions: [
      "Slice chicken and bell peppers into thin strips.",
      "Stir-fry chicken in hot olive oil for 5 minutes until cooked through.",
      "Add bell peppers, onion, garlic, and soy sauce; cook 3 more minutes."
    ]
  }
];

const QUICK_STAPLES = [
  "Eggs", "Onion", "Garlic", "Rice", "Tomato", "Potato",
  "Chicken", "Pasta", "Cheese", "Milk", "Spinach", "Lemon", "Bread", "Olive Oil"
];

// ==========================================
// 2. APPLICATION STATE
// ==========================================
const state = {
  pantry: JSON.parse(localStorage.getItem("pantryChef_pantry")) || ["eggs", "tomato", "garlic"],
  savedIds: JSON.parse(localStorage.getItem("pantryChef_saved")) || [],
  currentView: "explore", // "explore" | "saved"
  strictMode: false,
  dietFilter: "all",
  timeFilter: "all",
  sortBy: "match"
};

// ==========================================
// 3. DOM ELEMENTS
// ==========================================
const ingredientForm = document.getElementById("ingredient-form");
const ingredientInput = document.getElementById("ingredient-input");
const selectedTagsEl = document.getElementById("selected-tags");
const quickStaplesEl = document.getElementById("quick-staples");
const clearAllBtn = document.getElementById("clear-all-btn");
const strictToggle = document.getElementById("strict-mode-toggle");
const dietFilter = document.getElementById("diet-filter");
const timeFilter = document.getElementById("time-filter");
const sortSelect = document.getElementById("sort-select");
const recipeGrid = document.getElementById("recipe-grid");
const resultsCount = document.getElementById("results-count");
const emptyState = document.getElementById("empty-state");
const resetFiltersBtn = document.getElementById("reset-filters-btn");
const savedCountEl = document.getElementById("saved-count");
const tabExplore = document.getElementById("tab-explore");
const tabSaved = document.getElementById("tab-saved");
const modal = document.getElementById("recipe-modal");
const modalBody = document.getElementById("modal-body");
const closeModalBtn = document.getElementById("close-modal-btn");
const toastEl = document.getElementById("toast");

// ==========================================
// 4. NORMALIZATION & MATCHING ALGORITHM
// ==========================================
function normalizeWord(word) {
  let clean = word.trim().toLowerCase();
  // Basic singularization so "tomatoes" matches "tomato" and "eggs" matches "egg"
  if (clean.endsWith("oes")) return clean.slice(0, -2);
  if (clean.endsWith("s") && clean.length > 3 && !clean.endsWith("ss")) {
    return clean.slice(0, -1);
  }
  return clean;
}

function evaluateRecipes() {
  const normalizedPantry = state.pantry.map(normalizeWord);

  return RECIPES.map((recipe) => {
    const matched = [];
    const missing = [];

    recipe.ingredients.forEach((ing) => {
      const normIng = normalizeWord(ing);
      const isMatch = normalizedPantry.some(
        (pItem) => pItem === normIng || normIng.includes(pItem) || pItem.includes(normIng)
      );
      if (isMatch) {
        matched.push(ing);
      } else {
        missing.push(ing);
      }
    });

    const matchPercent = Math.round((matched.length / recipe.ingredients.length) * 100);

    return {
      ...recipe,
      matched,
      missing,
      matchPercent
    };
  });
}

// ==========================================
// 5. RENDERING FUNCTIONS
// ==========================================
function saveState() {
  localStorage.setItem("pantryChef_pantry", JSON.stringify(state.pantry));
  localStorage.setItem("pantryChef_saved", JSON.stringify(state.savedIds));
}

function renderPantry() {
  // Render selected tags
  if (state.pantry.length === 0) {
    selectedTagsEl.innerHTML = `<span class="subtext">No ingredients added yet. Pick a quick staple below!</span>`;
  } else {
    selectedTagsEl.innerHTML = state.pantry
      .map(
        (item) => `
        <span class="ingredient-tag">
          ${item}
          <button type="button" aria-label="Remove ${item}" onclick="removeIngredient('${item}')">&times;</button>
        </span>
      `
      )
      .join("");
  }

  // Render quick staples
  quickStaplesEl.innerHTML = QUICK_STAPLES.map((staple) => {
    const lower = staple.toLowerCase();
    const isSelected = state.pantry.includes(lower);
    return `
      <button type="button" class="staple-chip ${isSelected ? "selected" : ""}" onclick="toggleStaple('${lower}')">
        ${isSelected ? "✓ " : "+ "}${staple}
      </button>
    `;
  }).join("");

  savedCountEl.textContent = state.savedIds.length;
}

function renderRecipes() {
  let evaluated = evaluateRecipes();

  // View Filter (Explore vs Saved)
  if (state.currentView === "saved") {
    evaluated = evaluated.filter((r) => state.savedIds.includes(r.id));
  } else if (state.pantry.length > 0) {
    // Only filter out 0-match recipes when the user has entered at least 1 ingredient
    evaluated = evaluated.filter((r) => r.matched.length > 0);
  }

  // Strict 100% Match Filter
  if (state.strictMode) {
    evaluated = evaluated.filter((r) => r.missing.length === 0);
  }

  // Diet Filter
  if (state.dietFilter !== "all") {
    evaluated = evaluated.filter((r) => r.diet === state.dietFilter);
  }

  // Prep Time Filter
  if (state.timeFilter !== "all") {
    const maxMins = Number(state.timeFilter);
    evaluated = evaluated.filter((r) => r.prepTime <= maxMins);
  }

  // Sorting
  evaluated.sort((a, b) => {
    if (state.sortBy === "match") {
      return b.matchPercent - a.matchPercent || a.missing.length - b.missing.length;
    }
    if (state.sortBy === "time") {
      return a.prepTime - b.prepTime;
    }
    if (state.sortBy === "calories") {
      return a.calories - b.calories;
    }
    return 0;
  });

  // Update Meta Count
  resultsCount.textContent =
    state.currentView === "saved"
      ? `Showing ${evaluated.length} saved recipe(s)`
      : `Found ${evaluated.length} matching recipe(s)`;

  // Empty State Handling
  if (evaluated.length === 0) {
    recipeGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  // Render Cards
  recipeGrid.innerHTML = evaluated
    .map((recipe) => {
      const isSaved = state.savedIds.includes(recipe.id);
      const badgeClass = recipe.matchPercent >= 75 ? "high" : "partial";

      return `
        <article class="recipe-card">
          <div class="card-image-wrap">
            <img src="${recipe.image}" alt="${recipe.title}" loading="lazy" />
            <span class="match-badge ${badgeClass}">${recipe.matchPercent}% Match</span>
            <button class="fav-btn" onclick="toggleSave(${recipe.id})" title="${isSaved ? "Remove from Saved" : "Save Recipe"}">
              ${isSaved ? "❤️" : "🤍"}
            </button>
          </div>

          <div class="card-body">
            <div class="card-meta">
              <span>⏱ ${recipe.prepTime}m</span>
              <span>🔥 ${recipe.calories} kcal</span>
              <span>🥗 ${recipe.diet}</span>
            </div>

            <h3 class="card-title">${recipe.title}</h3>

            <div class="progress-track" title="${recipe.matchPercent}% ingredients matched">
              <div class="progress-fill" style="width: ${recipe.matchPercent}%"></div>
            </div>

            <div class="ingredient-pills">
              ${recipe.matched.map((ing) => `<span class="ing-pill have">✓ ${ing}</span>`).join("")}
              ${recipe.missing.map((ing) => `<span class="ing-pill missing">+ ${ing}</span>`).join("")}
            </div>

            <div class="card-footer">
              <button class="btn-view" onclick="openRecipeModal(${recipe.id})">View Recipe</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function updateUI() {
  saveState();
  renderPantry();
  renderRecipes();
}

// ==========================================
// 6. USER INTERACTIONS & MODAL
// ==========================================
function addIngredient(raw) {
  const clean = raw.trim().toLowerCase();
  if (!clean) return;
  if (!state.pantry.includes(clean)) {
    state.pantry.push(clean);
    updateUI();
  }
}

window.removeIngredient = function (item) {
  state.pantry = state.pantry.filter((i) => i !== item);
  updateUI();
};

window.toggleStaple = function (item) {
  if (state.pantry.includes(item)) {
    removeIngredient(item);
  } else {
    addIngredient(item);
  }
};

window.toggleSave = function (id) {
  if (state.savedIds.includes(id)) {
    state.savedIds = state.savedIds.filter((savedId) => savedId !== id);
    showToast("Removed from saved recipes");
  } else {
    state.savedIds.push(id);
    showToast("Recipe saved!");
  }
  updateUI();
};

window.openRecipeModal = function (id) {
  const recipe = evaluateRecipes().find((r) => r.id === id);
  if (!recipe) return;

  const missingListText = recipe.missing.join(", ");

  modalBody.innerHTML = `
    <img class="modal-hero" src="${recipe.image}" alt="${recipe.title}" />
    <div class="card-meta">
      <span>⏱ ${recipe.prepTime} mins</span>
      <span>📊 ${recipe.difficulty}</span>
      <span>🔥 ${recipe.calories} kcal</span>
      <span>🥗 ${recipe.diet}</span>
    </div>
    <h2>${recipe.title}</h2>

    <div class="modal-section">
      <h4>Ingredients (${recipe.matched.length}/${recipe.ingredients.length} available)</h4>
      <ul class="checklist">
        ${recipe.matched.map((ing) => `<li>✅ <strong>${ing}</strong> (In pantry)</li>`).join("")}
        ${recipe.missing.map((ing) => `<li>🛒 <span style="color:#B84A2E">${ing}</span> (Missing)</li>`).join("")}
      </ul>
      ${
        recipe.missing.length > 0
          ? `<button class="btn-ghost" onclick="copyShoppingList('${missingListText}')">📋 Copy Missing Ingredients</button>`
          : `<p style="color:var(--primary);font-weight:600;font-size:0.9rem;">🎉 You have all the ingredients for this recipe!</p>`
      }
    </div>

    <div class="modal-section">
      <h4>Instructions</h4>
      <ol class="steps-list">
        ${recipe.instructions.map((step) => `<li>${step}</li>`).join("")}
      </ol>
    </div>
  `;

  modal.classList.remove("hidden");
};

window.copyShoppingList = function (text) {
  navigator.clipboard.writeText(`Shopping List: ${text}`);
  showToast("Missing ingredients copied to clipboard!");
};

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.add("hidden"), 2500);
}

// ==========================================
// 7. EVENT LISTENERS
// ==========================================
ingredientForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addIngredient(ingredientInput.value);
  ingredientInput.value = "";
});

clearAllBtn.addEventListener("click", () => {
  state.pantry = [];
  updateUI();
});

strictToggle.addEventListener("change", (e) => {
  state.strictMode = e.target.checked;
  renderRecipes();
});

dietFilter.addEventListener("change", (e) => {
  state.dietFilter = e.target.value;
  renderRecipes();
});

timeFilter.addEventListener("change", (e) => {
  state.timeFilter = e.target.value;
  renderRecipes();
});

sortSelect.addEventListener("change", (e) => {
  state.sortBy = e.target.value;
  renderRecipes();
});

resetFiltersBtn.addEventListener("click", () => {
  state.strictMode = false;
  state.dietFilter = "all";
  state.timeFilter = "all";
  strictToggle.checked = false;
  dietFilter.value = "all";
  timeFilter.value = "all";
  renderRecipes();
});

tabExplore.addEventListener("click", () => {
  state.currentView = "explore";
  tabExplore.classList.add("active");
  tabSaved.classList.remove("active");
  renderRecipes();
});

tabSaved.addEventListener("click", () => {
  state.currentView = "saved";
  tabSaved.classList.add("active");
  tabExplore.classList.remove("active");
  renderRecipes();
});

closeModalBtn.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});

// Initial Render
updateUI();