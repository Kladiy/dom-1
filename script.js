const product = [
    {id:0, name:"Baskets", price:100},
    {id:1, name:"Socks", price:20},
    {id:2, name:"Bag", price:50},
];

let quantities = [0,0,0];

const quantityElement = [
    document.querySelector(".quantity1"),
    document.querySelector(".quantity2"),
    document.querySelector(".quantity3"),
];

let totalElement = document.querySelector(".total");

function increment(productI){
    quantities[productI]++;
    updateDisplay(productI);
    updateTotal();
}

function decrement(productI){
    if (quantities[productI] > 0) {
        quantities[productI]--;
        updateDisplay(productI);
        updateTotal();
    }
}

function updateTotal(){
    let total = 0;
    for(let i = 0; i < product.length; i++){
        total += product[i].price * quantities[i];
    }
    totalElement.textContent = total + " $";
}

function removeItems(productI){
    const bodyCard = document.getElementById(`delete${productI + 1}`).closest(".card-body");
    
    quantities[productI] = 0;
    updateDisplay(productI);
    updateTotal();
    
    bodyCard.style.display = "none";
    console.log(`${product[productI].name} removed from cart`);
}

function toggleLike(productI){
    const heartIcon = document.getElementById(`like${productI + 1}`);
    heartIcon.classList.toggle('liked');
}

function updateDisplay(productI){
    quantityElement[productI].textContent = quantities[productI];
}

// Increment event listeners
document.getElementById("plus1").addEventListener("click", function(){
    increment(0);
});
document.getElementById("plus2").addEventListener("click", function(){
    increment(1);
});
document.getElementById("plus3").addEventListener("click", function(){
    increment(2);
});

// Decrement event listeners
document.getElementById("minus1").addEventListener("click", function(){
    decrement(0);
});
document.getElementById("minus2").addEventListener("click", function(){
    decrement(1);
});
document.getElementById("minus3").addEventListener("click", function(){
    decrement(2);
});

// Delete event listeners
document.getElementById("delete1").addEventListener("click", function(){
    removeItems(0);
});
document.getElementById("delete2").addEventListener("click", function(){
    removeItems(1);
});
document.getElementById("delete3").addEventListener("click", function(){
    removeItems(2);
});

// Like event listeners
document.getElementById("like1").addEventListener("click", function(){
    toggleLike(0);
});
document.getElementById("like2").addEventListener("click", function(){
    toggleLike(1);
});
document.getElementById("like3").addEventListener("click", function(){
    toggleLike(2);
});

// Initialize display
updateTotal();
console.log('Shopping cart functionality initialized');
