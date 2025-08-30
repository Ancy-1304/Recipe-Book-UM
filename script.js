const recipeForm = document.getElementById("recipeForm");
const recipeList = document.getElementById("recipeList");
const searchInput = document.getElementById("searchInput");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalImage = document.getElementById("modalImage");
const modalIngredients = document.getElementById("modalIngredients");
const modalSteps = document.getElementById("modalSteps");

let recipes = JSON.parse(localStorage.getItem("recipes")) || [];

function saveRecipes() {
  localStorage.setItem("recipes", JSON.stringify(recipes));
}

function renderRecipes() {
  recipeList.innerHTML = "";
  const term = searchInput.value.trim().toLowerCase();


    const filtered = recipes.filter(r =>
        r.name.toLowerCase().includes(term) ||
        r.ingredients.some(i => i.toLowerCase().includes(term))
       );

  if (filtered.length === 0) {
    recipeList.innerHTML = "<p>No recipes found.</p>";
    return;
  }

  filtered.forEach((recipe, index) => {
    const card = document.createElement("div");
    card.className = "recipe-card";
    card.onclick = () => openModal(recipe);
    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.name}" />
      <h3>${recipe.name}</h3>
      <button class="delete-btn"
              onclick="deleteRecipe(${recipe.id}, event)">x</button>
    `;
    recipeList.appendChild(card);
  });
}

function openModal(recipe) {
  modalTitle.textContent = recipe.name;
  modalImage.src = recipe.image;
  modalIngredients.innerHTML = recipe.ingredients.map(i => `<li>${i}</li>`).join("");
  modalSteps.textContent = recipe.steps;
  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
}

recipeForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const ingredients = document.getElementById("ingredients").value.trim().split(",");
  const steps = document.getElementById("steps").value.trim();
  const imageInput = document.getElementById("image");
  const file = imageInput.files[0];

  if (!name || ingredients.length === 0 || !steps || !file) {
    alert("Please fill in all fields.");
    return;
  }

  const reader = new FileReader();
  reader.onload = function () {
    const newRecipe = {
      id: Date.now(), 
      name,
      ingredients: ingredients.map(i => i.trim()),
      steps,
      image: reader.result
    };

    recipes.push(newRecipe);
    saveRecipes();
    renderRecipes();
    recipeForm.reset();
  };

  reader.readAsDataURL(file);
});

searchInput.addEventListener("input", renderRecipes);

searchInput.addEventListener("keyup", e => {
  if (e.key === "Enter") renderRecipes();
});

document.getElementById("searchButton").addEventListener("click", renderRecipes);

renderRecipes();

function deleteRecipe(id, event) {
  event.stopPropagation();

  if (confirm("Are you sure you want to delete this recipe?")) {
    recipes = recipes.filter(r => r.id !== id);
    saveRecipes();
    renderRecipes();
  }
}