window.onload = function(){

// Sample Products
let products = [
    { id:1, name:'T-Shirt', price:25, category:'Clothes', image:'https://via.placeholder.com/220', desc:'Cotton T-shirt' },
    { id:2, name:'Jeans', price:40, category:'Clothes', image:'https://via.placeholder.com/220', desc:'Denim Jeans' },
    { id:3, name:'Sneakers', price:50, category:'Footwear', image:'https://via.placeholder.com/220', desc:'Running Sneakers' },
    { id:4, name:'Boots', price:60, category:'Footwear', image:'https://via.placeholder.com/220', desc:'Leather Boots' },
    { id:5, name:'Headphones', price:35, category:'Electronics', image:'https://via.placeholder.com/220', desc:'Wireless Headphones' },
    { id:6, name:'Watch', price:70, category:'Accessories', image:'https://via.placeholder.com/220', desc:'Stylish Watch' }
];

let customers = JSON.parse(localStorage.getItem('customers')) || [];
let currentCustomer = JSON.parse(localStorage.getItem('currentCustomer')) || null;
let cart = JSON.parse(localStorage.getItem('cart')) || {};

// Display Products by Category
function displayProductsByCategory(){
    const categories = ['Clothes','Footwear','Electronics','Accessories'];
    categories.forEach(cat=>{
        const container = document.getElementById(cat+'Container');
        if(!container) return; // <-- Safely skip if element not found
        container.innerHTML='';
        products.filter(p=>p.category===cat).forEach(p=>{
            const card = document.createElement('div');
            card.className='product-card';
            card.innerHTML = `<img src="${p.image}" alt="${p.name}"><h3>${p.name}</h3><p>${p.desc}</p><p>$${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>`;
            container.appendChild(card);
        });
    });
}
displayProductsByCategory();

// Page Navigation
window.showPage = function(page){
    const prodSec = document.getElementById('productsSections');
    if(prodSec) prodSec.style.display = (page==='products' || page==='home')?'block':'none';
}

// Sign Up Modal
window.showSignUp = function(){ 
    const modal = document.getElementById('signupModal');
    if(modal) modal.style.display='block'; 
}

window.signUp = function(){
    const name=document.getElementById('username').value;
    const email=document.getElementById('email').value;
    if(name && email){
        currentCustomer={name,email};
        customers.push(currentCustomer);
        localStorage.setItem('customers',JSON.stringify(customers));
        localStorage.setItem('currentCustomer',JSON.stringify(currentCustomer));
        alert('Signed Up!');
        const modal = document.getElementById('signupModal');
        if(modal) modal.style.display='none';
        updateCart();
    } else alert('Enter name and email.');
}

// Add to Cart
window.addToCart = function(id){
    if(!currentCustomer){ showSignUp(); return; }
    if(!cart[currentCustomer.email]) cart[currentCustomer.email]={};
    if(cart[currentCustomer.email][id]) cart[currentCustomer.email][id].qty+=1;
    else cart[currentCustomer.email][id] = {...products.find(p=>p.id===id), qty:1};
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

// Update Cart Display
function updateCart(){
    const cartItems = document.getElementById('cartItems');
    if(!cartItems) return;
    cartItems.innerHTML='';
    let total=0;
    const userCart = cart[currentCustomer?.email] || {};
    for(const key in userCart){
        const item = userCart[key];
        total+=item.price*item.qty;
        const li=document.createElement('li');
        li.innerHTML = `${item.name} x ${item.qty} - $${item.price*item.qty} <button onclick="removeFromCart(${item.id})">X</button>`;
        cartItems.appendChild(li);
    }
    const totalEl = document.getElementById('totalPrice');
    if(totalEl) totalEl.textContent = total;
}
updateCart();

// Remove Item from Cart
window.removeFromCart = function(id){
    if(!currentCustomer) return;
    delete cart[currentCustomer.email][id];
    localStorage.setItem('cart',JSON.stringify(cart));
    updateCart();
}

// Cart Toggle
const cartToggle = document.getElementById('cartToggle');
if(cartToggle){
    cartToggle.addEventListener('click',()=>{
        const cartDiv=document.getElementById('cart');
        if(cartDiv) cartDiv.style.display=(cartDiv.style.display==='block')?'none':'block';
    });
}

// Owner Functions
window.showCustomers = function(){
    let text='Customers:\n';
    customers.forEach(c=>text+=`${c.name} - ${c.email}\n`);
    alert(text || 'No customers yet.');
}

window.showAddProduct = function(){ 
    const modal = document.getElementById('addProductModal');
    if(modal) modal.style.display='block'; 
}
window.closeAddProduct = function(){ 
    const modal = document.getElementById('addProductModal');
    if(modal) modal.style.display='none'; 
}
window.addProduct = function(){
    const name=document.getElementById('newName').value;
    const category=document.getElementById('newCategory').value;
    const price=parseFloat(document.getElementById('newPrice').value);
    const image=document.getElementById('newImage').value || 'https://via.placeholder.com/220';
    const desc=document.getElementById('newDesc').value;
    if(name && category && price && desc){
        const p={id:Date.now(),name,category,price,image,desc};
        products.push(p);
        localStorage.setItem('products',JSON.stringify(products));
        displayProductsByCategory();
        closeAddProduct();
        alert('Product Added!');
    } else alert('Fill all fields!');
}

}