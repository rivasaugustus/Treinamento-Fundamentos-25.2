const itemQtd = document.getElementById('item_qtd');

const prices = [400, 800, 5000];
let itemsInCart = 0;
let totalPrice = 0;
itemQtd.textContent = 0;

const bluePuffle = {
    name: "Puffle Azul",
    quantity: 10,
    price: 400,
    button: document.getElementById('item1cart')
}


const rainbowPuffle = {
    name: "Puffle Arco-Íris",
    quantity: 10,
    price: 800,
    button: document.getElementById('item2cart')
}


const goldenPuffle = {
    name: "Puffle Dourado",
    quantity: 10,
    price: 5000,
    button: document.getElementById('item3cart')
}


function addItemToCart(item) {
    totalPrice += item.price;
    itemsInCart += 1;
    itemQtd.textContent = itemsInCart;
} 

itemQtd.addEventListener('click', () => {
    itemsInCart = 0;
    itemQtd.textContent = itemsInCart; 
});

bluePuffle.button.addEventListener('click', () => addItemToCart(bluePuffle));
rainbowPuffle.button.addEventListener('click', () => addItemToCart(rainbowPuffle));
goldenPuffle.button.addEventListener('click', () => addItemToCart(goldenPuffle));


