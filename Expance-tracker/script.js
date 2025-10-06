document.addEventListener("DOMContentLoaded",() =>{

   
   const productname = document.getElementById("product-name");
   const productamount = document.getElementById("product-amount");
   const inputbtn = document.getElementById("input-btn");
   const inputfield = document.getElementById("input-field");
   const totalvalue = document.getElementById("total-value");
   const clearbtn = document.getElementById("clear-btn");

   let expansetask = JSON.parse(localStorage.getItem("expansetask")) || [];

   let totalPrice = 0;

   renderexpanse();

   inputbtn.addEventListener("click",(e) => {
      e.preventDefault();
      
      const inpname = productname.value.trim();
      const inpamount = parseFloat(productamount.value.trim());
      if(inpname !== "" && !isNaN(inpamount)&& inpamount > 0){
      
      const expanse = {
         id: Date.now(),
         name: inpname,
         amount: inpamount,
       };
       expansetask.push(expanse);
       saveexpanse();
       renderexpanse();
       productname.value = "";
       productamount.value = "";
      }
   });

   function renderexpanse(){
      inputfield.innerText = "";
      totalPrice = 0;
      expansetask.forEach((expanse) =>{
    const productlist = document.createElement("li");
         productlist.innerHTML = 
            `<p><strong>${expanse.name}</strong> - $${expanse.amount}<button title="Delete">
      <i class="fas fa-trash-alt"></i></button>
      </p>`;
            const deletebtn = productlist.querySelector("button");
               deletebtn.addEventListener("click",() => {
                  
                  expansetask = expansetask.filter((e) => e.id !== expanse.id);
                  saveexpanse();
                  renderexpanse();
               }
            );
             inputfield.appendChild(productlist);
             totalPrice += expanse.amount;
            });
             totalvalue.textContent = `$${totalPrice.toFixed(2)}`;
             // Add animation class temporarily
totalvalue.classList.add("total-animate");
setTimeout(() => {
  totalvalue.classList.remove("total-animate");
}, 300);

         }

    function saveexpanse(){
       localStorage.setItem("expansetask",JSON.stringify(expansetask))
    }

clearbtn.addEventListener("click",()=>{
   if(confirm("Are you sure you want to clear all expanses?")){
      expansetask = [];
      saveexpanse();
      renderexpanse();
   }
})
   
   


});