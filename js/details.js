const urlParams = new URLSearchParams(window.location.search);
const recipeId = urlParams.get('id');

if (!recipeId) {
  console.error('No se encontró el ID en la URL');
} else {
  axios({
    method: 'get',
    url: `https://api.spoonacular.com/recipes/${recipeId}/information`,
    params: {
      apiKey: 'e46037b1b8034fd398e4dda1d2dac1f0'
    }
  })
    .then(response => {
      const data = response.data;

      const detalleDiv = document.querySelector('.recipe__detail');
      const ingredients = data.extendedIngredients.map(ing => `
        <li>
          ${ing.original}
          <button class="item__list--add" data-name="${ing.name}"></button>
        </li>
      `).join('');

      detalleDiv.innerHTML = `
        <h2>${data.title}</h2>
        <img src="${data.image}" alt="${data.title}">
        <h3>Ingredientes</h3>
        <ul class="details__ingredients">${ingredients}</ul>
        <p>${data.summary}</p>
      `;

      document.querySelectorAll('.item__list--add').forEach(btn => {
        btn.addEventListener('click', () => {
          const name = btn.dataset.name;
          let cart = JSON.parse(localStorage.getItem('list')) || [];
          if (!cart.includes(name)) cart.push(name);
          localStorage.setItem('list', JSON.stringify(cart));
          alert(`${name} agregado a la lista`);
        });
      });
    })
    .catch(error => {
      console.error('Error al obtener los datos:', error);
    });
}

 