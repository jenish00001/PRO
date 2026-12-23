
const cart = [
    { name: "Moblie", price: 50000, quantity: 1 },
    { name: "Buds", price: 600, quantity: 2 },
    { name: "Charger", price: 800, quantity: 1 },
    { name: "Cable", price: 300, quantity: 5 }
];
const products = cart.map(product => ({
    ...product,
    total: product.price * product.quantity
}));

console.log("SHOPPING BILL");

products.forEach(product => {
    console.log(
        `${product.name}: ₹${product.price} x ${product.quantity} = ₹${product.total}`
    );
});

const finalBill = products.reduce(
    (sum, product) => sum + product.total, 0
);

console.log("\nFinal Bill: ₹" + finalBill);

const expensiveProducts = products.filter(
    product => product.price > 500
);

console.log("\nProducts costing more than ₹500:");

expensiveProducts.forEach(product => {
    console.log(`${product.name} - ₹${product.price}`);
});
