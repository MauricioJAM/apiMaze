const BASE_URL = 'https://api.spoonacular.com/recipes/findByIngredients';
const API_KEY = 'e46037b1b8034fd398e4dda1d2dac1f0';

const searchBtn = document.getElementById('search__btn');
const searchInput = document.getElementById('search__input');

// Función para buscar recetas
async function fetchRecipes(ingredientsList) {
  try {
    const response = await axios({
      method: 'get',
      url: BASE_URL,
      params: {
        ingredients: ingredientsList.join(','),
        number: 50,
        apiKey: API_KEY
      }
    });

    // Guardar en localStorage
    localStorage.setItem('lastIngredients', ingredientsList.join(','));
    localStorage.setItem('recipesData', JSON.stringify(response.data));

    renderResults(response.data);
  } catch (error) {
    if (error.response) {
      console.error('Error en la respuesta del servidor:', error.response.data);
    } else if (error.request) {
      console.error('No se recibió respuesta del servidor:', error.request);
    } else {
      console.error('Error al configurar la solicitud:', error.message);
    }
  }
}

// Evento del botón de búsqueda
searchBtn.addEventListener('click', () => {
  const ingredientsUser = searchInput.value.trim();
  const ingredientsList = ingredientsUser.split(',').map(i => i.trim());
  const lastIngredients = localStorage.getItem('lastIngredients');

  // Solo hacer nueva búsqueda si los ingredientes cambiaron
  if (ingredientsList.join(',') !== lastIngredients) {
    fetchRecipes(ingredientsList);
  } else {
    const cachedData = localStorage.getItem('recipesData');
    if (cachedData) {
      renderResults(JSON.parse(cachedData));
    }
  }
});

// Al cargar la página, intenta usar datos guardados
window.addEventListener('DOMContentLoaded', () => {
  const cachedIngredients = localStorage.getItem('lastIngredients');
  const cachedData = localStorage.getItem('recipesData');

  if (cachedIngredients && cachedData) {
    searchInput.value = cachedIngredients; // Opcional: autocompletar el input
    renderResults(JSON.parse(cachedData));
  }
});

// Función para renderizar recetas
function renderResults(recipes) {
  const resultsDiv = document.querySelector('.results');
  resultsDiv.innerHTML = '';

  if (recipes.length === 0) {
    resultsDiv.innerHTML = '<p>No se encontraron recetas con esos ingredientes.</p>';
    return;
  }

  recipes.forEach(recipe => {
    const card = document.createElement('div');
    card.className = 'recipe__card';

    const allIngredients = [
      ...(recipe.usedIngredients || []),
      ...(recipe.missedIngredients || [])
    ];

    const ingredientsList = allIngredients.map(ing => `<li>${ing.name}</li>`).join('');

    card.innerHTML = `
      <h3>${recipe.title}</h3>
      <img src="${recipe.image}" alt="${recipe.title}"/>
      <div class="recipe__ingredients">
        <h4>Ingredientes:</h4>
        <ul>${ingredientsList}</ul>
        <button class="details__btn" data-id="${recipe.id}"> View More! </button>
      </div>
    `;

    card.querySelector('.details__btn').addEventListener('click', (e) => {
      const recipeId = e.target.dataset.id;
      window.location.href = `details.html?id=${recipeId}`;
    });

    resultsDiv.appendChild(card);
  });
}
