const lista = document.querySelector('.list');
const cart = JSON.parse(localStorage.getItem('list')) || [];

function renderCart() {
  lista.innerHTML = '';
  cart.forEach((item, index) => {
    const li = document.createElement('li');
    li.innerHTML = `${item} <button onclick="deleteItem(${index})"><i class="fa-solid fa-trash-can"></i></button>`;
    lista.appendChild(li);
  });
}

function deleteItem(i) {
  cart.splice(i, 1);
  localStorage.setItem('list', JSON.stringify(cart));
  renderCart();
}

function add(item) {
  cart.push(item);
  localStorage.setItem('list', JSON.stringify(cart));
  renderCart();
}

document.getElementById('list__download').addEventListener('click', () => {
  const csvContent = "data:text/csv;charset=utf-8," + cart.join("\n");
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "listaDeIngredientes.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});

document.getElementById('list__btn--add').addEventListener('click', () => {
    const item = document.getElementById("list__item").value.trim();
    add(item);
});

renderCart();