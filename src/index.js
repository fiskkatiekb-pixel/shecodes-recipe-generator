function generateRecipe(event) {
  event.preventdefault();
}

new Typewriter("#recipe", {
  strings: ["Chicken piccata"],
  autoStart: true,
  loop: false,
  keepLastString: true,
  cursor: null,
});

let recipeForm = document.querySelector("#recipe-generator-form");
recipeForm.addEventListener("submit", generateRecipe);
