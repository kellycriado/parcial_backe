export function mostrarLibros(libros) {

    const tabla = document.getElementById('tablaLibros');

    tabla.innerHTML = '';

    libros.forEach(libro => {

        tabla.innerHTML += `
            <tr>
                <td>${libro.isbn}</td>
                <td>${libro.titulo}</td>
                <td>${libro.autor}</td>
                <td>${libro.tipo}</td>
                <td>${libro.estadoConservacion}</td>
                <td>$${libro.precioBase}</td>
                <td>$${libro.precioVenta}</td>
                <td>${libro.ubicacion || libro.formatoArchivo}</td>
            </tr>
        `;
    });
}

export function mostrarTotal(total) {

    document.getElementById('totalInventario').textContent =
        `Total Inventario: $${total}`;
}