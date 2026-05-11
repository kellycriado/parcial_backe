import { Libro } from './Libro.js';

export class Fisico extends Libro {

    constructor(isbn, titulo, autor, precioBase, estadoConservacion, ubicacion) {

        super(isbn, titulo, autor, precioBase, estadoConservacion);

        this.tipo = 'Físico';
        this.ubicacion = ubicacion;
    }
}