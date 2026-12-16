# 🍳 PantryChef — Recipe Finder by Ingredients

**PantryChef** is a lightweight, responsive web application that helps users discover recipes based on the ingredients they already have in their kitchen. It dynamically ranks recipes by match percentage, highlights missing ingredients, and generates a one-click shopping list.

---

## ✨ Features

- **Interactive Pantry Management:** Add custom ingredients via tag input or select from one-click common kitchen staples.
- **Smart Matching & Ranking Algorithm:** Normalizes singular/plural ingredient names (e.g., *tomato* / *tomatoes*) and calculates a live **Match Percentage** for every recipe.
- **Visual Ingredient Breakdown:** Clearly distinguishes between ingredients you **have** (green) and ingredients you are **missing** (terracotta).
- **Filtering & Sorting Controls:**
  - Toggle **100% Match Only** mode to see recipes you can cook immediately.
  - Filter by dietary preference (*Vegetarian*, *Vegan*, *High-Protein*) and max prep time (*Under 15 mins*, *Under 30 mins*).
  - Sort results by *Best Match (%)*, *Fastest Prep Time*, or *Lowest Calories*.
- **Recipe Modal & Shopping List:** View full step-by-step cooking instructions and copy missing ingredients directly to your clipboard.
- **LocalStorage Persistence:** Automatically saves your current pantry items and bookmarked favorite recipes across browser sessions.

---

## 🛠️ Tech Stack

- **HTML5:** Semantic structure and accessible modal dialogs.
- **CSS3:** Custom CSS variables, Flexbox, CSS Grid, and responsive design.
- **JavaScript (ES6+):** State management, ingredient normalization, dynamic DOM rendering, and `localStorage` persistence.

---

## 📂 Project Structure

```text
sip-project/
├── index.html      # Main HTML layout and modal structure
├── style.css       # Styling, variables, and responsive grid
├── script.js       # Recipe dataset, matching logic, and UI rendering
└── README.md       # Project documentation
