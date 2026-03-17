// Recipe Data
const recipes = [
    {
        name: "Pancakes",
        category: "Breakfast",
        ingredients: ["flour", "milk", "egg"],
        instructions: "Mix ingredients and cook on pan.",
        image: "https://via.placeholder.com/150"
    },
    {
        name: "Burger",
        category: "Lunch",
        ingredients: ["bun", "meat", "cheese"],
        instructions: "Assemble and grill.",
        image: "https://via.placeholder.com/150"
    },
    {
        name: "Cake",
        category: "Dessert",
        ingredients: ["flour", "sugar", "egg"],
        instructions: "Bake in oven.",
        image: "https://via.placeholder.com/150"
    }
];

let favorites = [];

// SEARCH FUNCTION
function searchRecipes() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const resultDiv = document.getElementById("results");
    resultDiv.innerHTML = "";

    if (input === "") {
        alert("Please enter something!");
        return;
    }

    let filtered = recipes.filter(recipe =>
        recipe.name.toLowerCase().includes(input) ||
        recipe.category.toLowerCase().includes(input) ||
        recipe.ingredients.includes(input)
    );

    if (filtered.length === 0) {
        resultDiv.innerHTML = "<p>No recipes found 😢</p>";
        return;
    }

    filtered.forEach(recipe => {
        displayRecipe(recipe);
    });
}

// DISPLAY RECIPE
function displayRecipe(recipe) {
    const resultDiv = document.getElementById("results");

    const div = document.createElement("div");
    div.className = "recipe";

    div.innerHTML = `
        <h3>${recipe.name}</h3>
        <img src="${recipe.image}">
        <p>Category: ${recipe.category}</p>
        <button onclick="toggleInstructions(this)">Show Instructions</button>
        <p class="instructions" style="display:none;">${recipe.instructions}</p>
        <button onclick="addToFavorites('${recipe.name}')">Add to Favorites</button>
    `;

    resultDiv.appendChild(div);
}

// COLLAPSIBLE INSTRUCTIONS
function toggleInstructions(button) {
    let instruction = button.nextElementSibling;

    if (instruction.style.display === "none") {
        instruction.style.display = "block";
        button.innerText = "Hide Instructions";
    } else {
        instruction.style.display = "none";
        button.innerText = "Show Instructions";
    }
}

// ADD TO FAVORITES
function addToFavorites(name) {
    const favDiv = document.getElementById("favorites");

    // Check duplicate
    if (favorites.includes(name)) {
        alert("Already in favorites!");
        return;
    }

    favorites.push(name);

    const item = document.createElement("div");
    item.className = "favorite-item";

    item.innerHTML = `
        ${name}
        <button onclick="removeFavorite(this)">Remove</button>
    `;

    favDiv.appendChild(item);
}

// REMOVE FAVORITE
function removeFavorite(btn) {
    const parent = btn.parentNode;
    parent.remove();
}