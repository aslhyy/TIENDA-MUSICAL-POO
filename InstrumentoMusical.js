class InstrumentoMusical {
    #estado; 

    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
        this.#estado = "Disponible"; 
    }

    getEstado() {
        return this.#estado;
    }

    setEstado(nuevoEstado) {
        this.#estado = nuevoEstado;
    }

    #afinar() {
        console.log(`🔧 Afinando el instrumento: ${this.nombre}...`);
        this.#estado = "Disponible";
    }

    solicitarAfinacion(esVendedor = false) {
        if (esVendedor) {
            this.#afinar();
            console.log(`✅ El vendedor afinó ${this.nombre}.`);
        } else {
            this.#estado = "En reparación";
            console.log(`📌 El cliente envió ${this.nombre} a reparación.`);
        }
    }

    mostrarInfo() {
        return `${this.nombre} - $${this.precio} - Estado: ${this.#estado}`;
    }
}

class Guitarra extends InstrumentoMusical {
    constructor(nombre, precio, cuerdas) {
        super(nombre, precio);
        this.cuerdas = cuerdas;
    }

    mostrarInfo() {
        return super.mostrarInfo() + ` - Cuerdas: ${this.cuerdas}`;
    }
}

class Piano extends InstrumentoMusical {
    constructor(nombre, precio, teclas) {
        super(nombre, precio);
        this.teclas = teclas;
    }

    mostrarInfo() {
        return super.mostrarInfo() + ` - Teclas: ${this.teclas}`;
    }
}

class Bateria extends InstrumentoMusical {
    constructor(nombre, precio, tambores) {
        super(nombre, precio);
        this.tambores = tambores;
    }

    mostrarInfo() {
        return super.mostrarInfo() + ` - Tambores: ${this.tambores}`;
    }
}

export { InstrumentoMusical, Guitarra, Piano, Bateria };




