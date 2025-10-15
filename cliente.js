// 🔹 Cargar productos desde localStorage (si existen)
let products = JSON.parse(localStorage.getItem("products")) || [
  { id: 0, image: 'image-path/aa-1.png', title: 'Mangurindo', price: 10000, inStock: true },
  { id: 1, image: 'image-path/aa-2.png', title: 'MixGuut', price: 10000, inStock: true },
  { id: 2, image: 'image-path/aa-3.png', title: 'ManGuvita', price: 10000, inStock: true },
  { id: 3, image: 'image-path/aa-4.png', title: 'ManGuyá', price: 10000, inStock: true },
  { id: 4, image: 'image-path/aa-5.png', title: 'CofiGuut', price: 10000, inStock: true },
  { id: 5, image: 'image-path/aa-6.png', title: 'GuanaGuut', price: 10000, inStock: true },
  { id: 6, image: 'image-path/aa-7.png', title: 'FresaGuut', price: 16000, inStock: true },
  { id: 7, image: 'image-path/aa-8.png', title: 'MexiGuut', price: 12000, inStock: true },
  { id: 8, image: 'image-path/aa-9.png', title: 'GuutCream', price: 12000, inStock: true }
];

// Carrito
let cart = JSON.parse(localStorage.getItem("cartCliente")) || [];

// Render productos
function renderProductos() {
  document.getElementById('root').innerHTML = products.map((item, index) => {
    return `
      <div class='box'>
        <div class='img-box'>
          <img class='images' src=${item.image}>
        </div>
        <div class='bottom'>
          <p>${item.title}</p>
          <h2>${item.price.toLocaleString('es-CO', { style: 'currency', currency: 'COP' })}</h2>
          <button id="btn-${index}" onclick='addToCart(${index})' ${item.inStock ? "" : "disabled"}>
            ${item.inStock ? "Agregar" : "Agotado"}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// Añadir al carrito
function addToCart(a) {
  if (!products[a].inStock) {
    alert("Este producto está agotado.");
    return;
  }

  const prod = products[a];
  const index = cart.findIndex(item => item.id === prod.id);

  if (index === -1) {
    cart.push({ ...prod, quantity: 1 });
  } else {
    cart[index].quantity += 1;
  }

  updateStorage();
  displayCart();
}

// Cambiar cantidad
function changeQuantity(a, type) {
  if (type === 'plus') {
    cart[a].quantity += 1;
  } else {
    cart[a].quantity -= 1;
    if (cart[a].quantity <= 0) {
      cart.splice(a, 1);
    }
  }
  updateStorage();
  displayCart();
}

// Mostrar carrito
function displayCart() {
  let total = 0;
  document.getElementById("count").innerHTML =
    cart.reduce((sum, item) => sum + item.quantity, 0);

  if (cart.length === 0) {
    document.getElementById('cartItem').innerHTML = "Tu carrito está vacío";
    document.getElementById("total").innerHTML = "$ 0";
  } else {
    document.getElementById("cartItem").innerHTML = cart.map((item, index) => {
      var { image, title, price, quantity } = item;
      total += price * quantity;
      document.getElementById("total").innerHTML =
        total.toLocaleString('es-CO', { style: 'currency', currency: 'COP' });

      return (
        `<div class='cart-item'>
          <div class='row-img'>
            <img class='rowimg' src=${image}>
          </div>
          <p style='font-size:12px;'>${title}</p>
          <h2 style='font-size: 15px;'>${(price * quantity).toLocaleString('es-CO', { style: 'currency', currency: 'COP' })}</h2>
          <div class="quantity-controls">
            <span onclick="changeQuantity(${index}, 'minus')"> - </span>
            <span>${quantity}</span>
            <span onclick="changeQuantity(${index}, 'plus')"> + </span>
          </div>
        </div>`
      );
    }).join('');
  }
}

// Vaciar carrito
function clearCart() {
  let confirmClear = confirm("¿Seguro que quieres vaciar el carrito?");
  if (confirmClear) {
    cart = [];
    updateStorage();
    displayCart();
  }
}

// Guardar en localStorage
function updateStorage() {
  localStorage.setItem("cartCliente", JSON.stringify(cart));
}

// Sidebar menú
function toggleMenu() {
  document.getElementById("menuSidebar").classList.toggle("active");
}

// Confirmar orden
function confirmarOrden() {
  if (cart.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }

  const nombre = document.getElementById("nombreCliente").value.trim();
  const telefono = document.getElementById("telefonoCliente").value.trim();
  const direccion = document.getElementById("direccionCliente").value.trim();
  const metodoPago = document.getElementById("metodoPago").value; // ⬅️ Nuevo campo

  if (!nombre || !telefono) {
    alert("Por favor completa tu nombre y teléfono.");
    return;
  }

  // 🔹 Mensaje predeterminado cambiado aquí
  let mensaje = `Hola Manguut Col! Quiero realizar mi pedido cachi%0A`;
  mensaje += `👤 Nombre: ${nombre}%0A📞 Teléfono: ${telefono}`;
  if (direccion) mensaje += `%0A🏠 Dirección: ${direccion}`;
  mensaje += `%0A💳 Método de pago: ${metodoPago}`;

  mensaje += `%0A🛒 Pedido:%0A`;

  cart.forEach(item => {
    mensaje += `- ${item.title} x${item.quantity} = ${(item.price * item.quantity).toLocaleString('es-CO', { style: 'currency', currency: 'COP' })}%0A`;
  });

  mensaje += `➡️ Total: ${document.getElementById("total").innerText}`;

  window.open(`https://wa.me/573224299192?text=${mensaje}`, "_blank");
}

// Inicializar
document.addEventListener("DOMContentLoaded", () => {
  renderProductos();
  displayCart();
});

// 🔄 Refrescar productos cada 2 segundos desde localStorage
setInterval(() => {
  products = JSON.parse(localStorage.getItem("products")) || products;
  renderProductos();
}, 20000);
