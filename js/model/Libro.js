export class Libro {

    constructor(isbn, titulo, autor, precioBase, estadoConservacion) {
        this.isbn = isbn;
        this.titulo = titulo;
        this.autor = autor;
        this.precioBase = precioBase;
        this.estadoConservacion = estadoConservacion;
    }

    calcularPrecioVenta() {

        let ajuste = 0;

        switch (this.estadoConservacion) {

            case 'N':
                ajuste = 30000;
                break;

            case 'B':
                ajuste = 20000;
                break;

            case 'R':
                ajuste = 10000;
                break;

            case 'D':
                ajuste = 0;
                break;
        }

        return parseInt(this.precioBase) + ajuste;
    }
}