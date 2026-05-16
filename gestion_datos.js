const products = [
    {
        id: 1,
        name: "Laptop",
        price: 2500
    },
    {
        id: 2,
        name: "Mouse",
        price: 80
    },
    {
        id: 3,
        name: "Teclado",
        price: 150
    }
];

products.forEach((product) => {
    if(!product.id) {
        console.error("Error: El producto no tiene id válido.");
    }

    if (!product.name) {
        console.error("Error: El producto no tiene nombre válido.")
    }

    if (typeof product.price !== "number") {
        console.error("Error: El producto no tiene un precio válido.");
    }

});

console.log("===== LISTA DE PRODUCTOS =====");
console.log(products);

const numbers = new Set([1, 2, 2, 3, 4, 4, 5]);

console.log("===== SET ORIGINAL =====");
console.log(numbers);

numbers.add(10);

console.log("¿Existe el número 3?");
console.log(numbers.has(3));

numbers.delete(2);

console.log("===== RECORRIENDO EL SET =====");

for (const number of numbers) {
    console.log(number);
}

const categories = new Map();

categories.set("Tecnología", "Laptop");
categories.set("Accesorios", "Mouse");
categories.set("Periféricos", "Teclado");

console.log("===== PROPIEDADES DEL PRIMER PRODUCTO =====");

for (const property in products[0]) {
    console.log(property + ": " + products[0][property]);
}

console.log("===== OBJECT.KEYS =====");
console.log(Object.keys(products[0]));

console.log("===== OBJECT.VALUES =====");
console.log(Object.values(products[0]));

console.log("===== OBJECT.ENTRIES =====");

Object.entries(products[0]).forEach(([key, value]) => {
    console.log(key + ": " + value);
});

console.log("===== SET CON for...of =====");

for (const number of numbers) {
    console.log(number);
}

console.log("===== MAP DE CATEGORÍAS =====");

categories.forEach((value, key) => {
    console.log(`Categoría: ${key} -> Producto: ${value}`);
});

console.log("===== PRODUCTOS ÚNICOS (SET) =====");
console.log(numbers);

console.log("===== CATEGORÍAS Y PRODUCTOS (MAP) =====");
console.log(categories);
