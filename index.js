
import { select, input } from "@inquirer/prompts";
import { Guitarra, Piano, Bateria } from "./InstrumentoMusical.js";

let tienda = [];

while (true) {
    const rol = await select({
        message: "🎵 Bienvenido a la Tienda de Instrumentos Musicales",
        choices: [
            { name: "👨‍💼 Vendedor", value: "vendedor" },
            { name: "🧑‍🦱 Cliente", value: "cliente" },
            { name: "📑 Catálogo", value: "catalogo" },
            { name: "🚪 Salir", value: "exit" }
        ]
    });

    if (rol === "exit") {
        console.log("👋 Saliendo de la tienda...");
        break;
    }

    if (rol === "vendedor") {
        const opcionVendedor = await select({
            message: "👨‍💼 Menú del Vendedor",
            choices: [
                { name: "Añadir instrumento", value: "añadir" },
                { name: "Afinar instrumento", value: "afinar" },
                { name: "Regresar", value: "back" }
            ]
        });

        if (opcionVendedor === "añadir") {
            const tipo = await select({
                message: "¿Qué tipo de instrumento deseas añadir?",
                choices: [
                    { name: "Guitarra", value: "guitarra" },
                    { name: "Piano", value: "piano" },
                    { name: "Batería", value: "bateria" }
                ]
            });

            const nombre = await input({ message: "Nombre del instrumento:" });
            const precio = await input({ message: "Precio:" });

            let instrumento;
            if (tipo === "guitarra") {
                const cuerdas = await input({ message: "Número de cuerdas:" });
                instrumento = new Guitarra(nombre, precio, cuerdas);
            } else if (tipo === "piano") {
                const teclas = await input({ message: "Número de teclas:" });
                instrumento = new Piano(nombre, precio, teclas);
            } else {
                const tambores = await input({ message: "Número de tambores:" });
                instrumento = new Bateria(nombre, precio, tambores);
            }

            tienda.push(instrumento);
            console.log(`🎸🎹🥁 Instrumento ${nombre} añadido a la tienda.`);
        }

        if (opcionVendedor === "afinar") {
            const nombre = await input({ message: "Nombre del instrumento a afinar:" });
            const instrumento = tienda.find(i => i.nombre === nombre);

            if (instrumento && instrumento.getEstado() === "En reparación") {
                instrumento.solicitarAfinacion(true);
            } else {
                console.log("❌ No se encontró el instrumento en reparación.");
            }
        }
    }

    if (rol === "cliente") {
        const opcionCliente = await select({
            message: "🧑‍🦱 Menú del Cliente",
            choices: [
                { name: "Comprar instrumento", value: "comprar" },
                { name: "Devolver instrumento", value: "devolver" },
                { name: "Pedir afinación", value: "afinar" },
                { name: "Regresar", value: "back" }
            ]
        });

        if (opcionCliente === "comprar") {
            const nombre = await input({ message: "Nombre del instrumento a comprar:" });
            const instrumento = tienda.find(i => i.nombre === nombre);

            if (instrumento && instrumento.getEstado() === "Disponible") {
                instrumento.setEstado("Vendido");
                console.log(`✅ Compraste el instrumento ${nombre}.`);
            } else {
                console.log("❌ No disponible.");
            }
        }

        if (opcionCliente === "devolver") {
            const nombre = await input({ message: "Nombre del instrumento a devolver:" });
            const instrumento = tienda.find(i => i.nombre === nombre);

            if (instrumento && instrumento.getEstado() === "Vendido") {
                instrumento.setEstado("Disponible");
                console.log(`📦 Instrumento ${nombre} devuelto y disponible en la tienda.`);
            } else {
                console.log("❌ Ese instrumento no se puede devolver.");
            }
        }

        if (opcionCliente === "afinar") {
            const nombre = await input({ message: "Nombre del instrumento a afinar:" });
            const instrumento = tienda.find(i => i.nombre === nombre);

            if (instrumento && instrumento.getEstado() === "Disponible") {
                instrumento.solicitarAfinacion(false);
            } else {
                console.log("❌ No puedes enviar este instrumento a afinar.");
            }
        }
    }

    if (rol === "catalogo") {
        console.log("\n📑 Catálogo de la Tienda:");
        tienda.forEach(i => {
            if (i.getEstado() !== "En reparación") { 
                console.log("   " + i.mostrarInfo());
            }
        });
    }
}
