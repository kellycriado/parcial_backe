import { Fisico } from '../model/Fisico.js';
import { Digital } from '../model/Digital.js';

const formLibro = document.getElementById('formLibro');
const tablaLibros = document.getElementById('tablaLibros');
const totalInventario = document.getElementById('totalInventario');

let libros = [];

formLibro.addEventListener('submit', function (e) {

    e.preventDefault();

    const isbn = document.getElementById('isbn').value;
    const titulo = document.getElementById('titulo').value;
    const autor = document.getElementById('autor').value;
    const precioBase = document.getElementById('precioBase').value;
    const estado = document.getElementById('estadoConservacion').value;
    const tipo = document.getElementById('tipoLibro').value;
    const extra = document.getElementById('extra').value;

    let libro;

    if (tipo === 'Fisico') {

        libro = new Fisico(
            isbn,
            titulo,
            autor,
            precioBase,
            estado,
            extra
        );

    } else {

        libro = new Digital(
            isbn,
            titulo,
            autor,
            precioBase,
            estado,
            extra
        );
    }

    libros.push(libro);

    mostrarLibros();

    formLibro.reset();
});

function mostrarLibros() {

    tablaLibros.innerHTML = '';

    let total = 0;

    libros.forEach(libro => {

        const fila = document.createElement('tr');

        let extraDato = '';

        if (libro.tipo === 'Físico') {
            extraDato = libro.ubicacion;
        } else {
            extraDato = libro.formatoArchivo;
        }

        const precioVenta = libro.calcularPrecioVenta();

        total += precioVenta;

        fila.innerHTML = `
            <td>${libro.isbn}</td>
            <td>${libro.titulo}</td>
            <td>${libro.autor}</td>
            <td>${libro.tipo}</td>
            <td>${libro.estadoConservacion}</td>
            <td>${libro.precioBase}</td>
            <td>${precioVenta}</td>
            <td>${extraDato}</td>
        `;

        tablaLibros.appendChild(fila);
    });

    totalInventario.textContent =
        'Total Inventario: $' + total;
}