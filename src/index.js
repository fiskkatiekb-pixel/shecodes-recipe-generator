function showRecipe(response) {
  console.log("generated recipe");
  new Typewriter("#recipe", {
    strings: response.data.answer,
    autoStart: true,
    delay: 2,
    loop: false,
    cursor: null,
  });
}

function generateRecipe(event) {
  event.preventDefault();

  let ingredientsInput = document.querySelector("#user-ingredients-list");
  let apiKey = "3a2b7b79ct44f197028583982o0fd192";
  let prompt = `generate a recipe using ingredients listed in ${ingredientsInput.value}`;
  let context =
    "You are a great cook and you will help create recipes based on ingredients the user types in. You will include clear and consise cooking instructions in basic HTML and separate each line with a <br/>. Include other staple ingredients to make it a functioning recipe";
  let apiUrl = `https://api.shecodes.io/ai/v1/generate?prompt=${prompt}&context=${context}&key=${apiKey}`;

  console.log("generating recipe");
  console.log(`prompt: ${prompt}`);
  console.log(`context: ${context}`);

  axios.get(apiUrl).then(showRecipe);
}
let recipeForm = document.querySelector("#recipe-generator-form");
recipeForm.addEventListener("submit", generateRecipe);
