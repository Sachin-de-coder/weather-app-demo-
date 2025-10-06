document.addEventListener("DOMContentLoaded",() => {
    const products = [
        {id: 1,name: "Product 1",price: 29.99},
        {id: 2,name: "Product 2",price: 19.99},
        {id: 3,name: "Product 3",price: 49.99},
    ];

    const productlist = document.getElementById("product-list");
    const cartitem = document.getElementById("cart-item");
    const emptycartmsg = document.getElementById("empty-cart");
    const carttotal = document.getElementById("cart-total");
    const totalprice = document.getElementById("totalprice");
    const cheakoutbtn = document.getElementById("cheakout-btn");
    
    const cart =JSON.parse(localStorage.getItem("cart")) || [];

    cart.forEach((carts) =>updateCart(carts));

    products.forEach((product) => {
        const productdiv = document.createElement("div");
        productdiv.innerHTML = 
        `<span>${product.name} - $${product.price.toFixed(2)}</span>
        <button data-id="${product.id}">Add to Cart</button>`
        productlist.appendChild(productdiv);
    });

     productlist.addEventListener("click",(e) => {
         if(e.target.tagName === "BUTTON"){
             const productid = parseInt(e.target.getAttribute("data-id"));
             const product = products.find((p) => p.id === productid);
             addToCart(product);
         }
     });

     function addToCart(product){
         cart.push(product);
         updateCart();
     }

    function updateCart(){
        cartitem.innerText = "";
        let totalPrice = 0;
        if(cart.length > 0){
            carttotal.classList.remove("hidden");
            emptycartmsg.classList.add("hidden");
            cart.forEach((item,index) =>{
                totalPrice += item.price;
                const cartitemdiv = document.createElement("div");
                cartitemdiv.innerHTML = `
                ${item.name} - $${item.price.toFixed(2)}<button>delete</button>`
                const deletebtn = cartitemdiv.querySelector("button");
                deletebtn.addEventListener("click",()=>{
                    cart.splice(index,1);
                    updateCart();
                })
                cartitem.appendChild(cartitemdiv);
                totalprice.textContent =`$${totalPrice.toFixed(2)}`;
                savetask();
            });
        }else{
            emptycartmsg.classList.remove("hidden");
            totalprice.textContent =`$0.00`;
        }
    } 
    cheakoutbtn.addEventListener("click",() =>{
        cart.length = 0;
        alert("cheakout successfully")
        updateCart()
    });
    
    function savetask(){
        localStorage.setItem("cart",JSON.stringify(cart));
    }

});