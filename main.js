document.addEventListener("DOMContentLoaded", () => {
    let productos = [];
    let carrito = [];
  
    // Cargar productos desde JSON
    fetch("productos.json")
      .then(response => response.json())
      .then(data => {
        productos = data;
        mostrarProductos(productos);
      });
  
    // Mostrar productos con descripción
    function mostrarProductos(lista) {
      const contenedor = document.getElementById("productos");
      contenedor.innerHTML = "";
      lista.forEach(producto => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <img src="${producto.imagen}" alt="${producto.nombre}">
          <h3>${producto.nombre}</h3>
          <p>${producto.descripcion}</p>
          <p>Precio: $${producto.precio.toFixed(2)}</p>
          <button data-id="${producto.id}" class="btn-agregar">Agregar al carrito</button>
        `;
        contenedor.appendChild(card);
      });
  
      document.querySelectorAll(".btn-agregar").forEach(button =>
        button.addEventListener("click", agregarAlCarrito)
      );
    }
  
    // Agregar al carrito
    function agregarAlCarrito(event) {
      const idProducto = parseInt(event.target.dataset.id, 10);
      const producto = productos.find(p => p.id === idProducto);
  
      const productoEnCarrito = carrito.find(p => p.id === idProducto);
      if (productoEnCarrito) {
        productoEnCarrito.cantidad += 1;
      } else {
        carrito.push({ ...producto, cantidad: 1 });
      }
  
      actualizarCarrito();
    }
  
    // Actualizar carrito
    function actualizarCarrito() {
      const lista = document.getElementById("carrito-lista");
      lista.innerHTML = "";
      let total = 0;
  
      carrito.forEach(producto => {
        total += producto.precio * producto.cantidad;
        const li = document.createElement("li");
        li.innerHTML = `
          ${producto.nombre} - $${producto.precio.toFixed(2)} x ${producto.cantidad}
          <button class="btn-quitar" data-id="${producto.id}">Quitar</button>
        `;
        lista.appendChild(li);
      });
  
      document.getElementById("total").textContent = `Total: $${total.toFixed(2)}`;
  
      document.querySelectorAll(".btn-quitar").forEach(button =>
        button.addEventListener("click", quitarDelCarrito)
      );
    }
  
    // Quitar del carrito
    function quitarDelCarrito(event) {
      const idProducto = parseInt(event.target.dataset.id, 10);
      carrito = carrito.filter(p => p.id !== idProducto);
      actualizarCarrito();
    }
  
    // Finalizar compra
    document.getElementById("finalizar-compra").addEventListener("click", () => {
      alert("Redirigiendo a la pasarela de pago...");
      window.location.href = "https://www.mercadopago.com";
    });
  
    // Filtros
    document.getElementById("categoria").addEventListener("change", () => {
      const categoria = document.getElementById("categoria").value;
      const productosFiltrados =
        categoria === "todos"
          ? productos
          : productos.filter(p => p.categoria === categoria);
      mostrarProductos(productosFiltrados);
    });
  });
  
  