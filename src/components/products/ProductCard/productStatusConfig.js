    const productStatusConfig = {
        available: {
            label: "Disponible",
            buttonText: "Añadir al Carrito",
            disabled: false
        },
        preorder: {
            label: "Preventa",
            buttonText: "Reservar Producto",
            disabled: false
        },
        "sold-out": {
            label: "Agotado",
            buttonText: "Agotado",
            disabled: true
        }
    }

    export {productStatusConfig}