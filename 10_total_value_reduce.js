const items = [
    { name: "Apple", price: 0.5, quantity: 10 },
    { name: "Banana", price: 0.3, quantity: 20 },
    { name: "Orange", price: 0.8, quantity: 15 }
];

function calculateTotalValue(itemsArray) {
    return itemsArray.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
}

const totalValue = calculateTotalValue(items);
console.log(`Total Value: $${totalValue}`);
