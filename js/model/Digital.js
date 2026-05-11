import { Libro } from './Libro.js';

export class Digital extends Libro {

    constructor(
        isbn,
        titulo,
        autor,
        precioBase,
        estadoConservacion,
        formatoArchivo
    ) {

        super(
            isbn,
            titulo,
            autor,
            precioBase,
            estadoConservacion
        );

        this.tipo = 'Digital';

        this.formatoArchivo = formatoArchivo;
    }
}