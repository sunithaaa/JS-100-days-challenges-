import { products } from "./data.js"

export function renderProductCards() {
   const productsContainer = document.getElementsByClassName("products_container");
   const searchInput = document.getElementById("searchInput")
   const categorySelect = document.getElementById("categorySelect");
   const sortDropdown = document.getElementById("sortBySelect");
   const minPrice = document.getElementById("minPrice");
   const maxPrice = document.getElementById("maxPrice");
   const ratingSelect = document.getElementById("ratingSelect")
   const stockSelect = document.getElementById("stockSelect")
   const clearFilters = document.getElementById("clearFilters")
   const cartcount = document.getElementById("cartcount")
   const cart = [];



   function displayEachProduct(productsData) {

      productsContainer[0].innerHTML = "";

      if (productsData.length === 0) {
         productsContainer[0].innerHTML = `<div>No products found</div>`
         return
      }
      const eachProductCards = productsData.map((prod) => {
         const eachProduct = document.createElement("div");
         eachProduct.className = "border min-w-0 rounded-lg p-4 shadow-sm";

         eachProduct.innerHTML = `
            <img src=${prod.image} class="w-full h-46 object-cover">
            <h1 class="text-xl font-bold">${prod.name}</h1>
            <h2>${prod.category}</h2>
            <p>⭐ ${prod.rating}</p>
            <p class="font-bold mt-2">₹${prod.price}</p>
            <p>${prod.stock > 0 ? "In Stock" : "Out of Stock"}  </p>
            <button data-id=${prod.id} type="button" class="w-fit px-4 py-2 border border-gray-300 bg-gray-500 text-white cursor-pointer rounded-lg">Add to cart</button>
         `;


         return eachProduct
      })
      productsContainer[0].append(...eachProductCards)
   }


   let timer;


   function applyFilters() {
      const searchValue = searchInput.value.toLowerCase().trim();
      const categorySelectfilter = categorySelect.value.toLowerCase().trim();
      const sortSelection = sortDropdown.value.toLowerCase().trim();
      const minimumValue = Number(minPrice.value);
      const maximumValue = Number(maxPrice.value);
      const selectedRatingValue = Number(ratingSelect.value);
      const selectedStockValue = stockSelect.value

      const filteredProducts = products.filter((prod) => {
         const matchesSearch = prod.name.toLowerCase().includes(searchValue) ||
            prod.category.toLowerCase().includes(searchValue);

         const matchesCategory = categorySelectfilter === "all" ||
            prod.category.toLowerCase() === categorySelectfilter;

         const matchesMinPrice = minPrice.value === "" ||
            prod.price >= minimumValue

         const matchesMaxPrice = maxPrice.value === "" ||
            prod.price <= maximumValue

         const matchesRating = ratingSelect.value === "all" ||
            prod.rating >= selectedRatingValue

         const matchesStock = selectedStockValue === "all" ||
            selectedStockValue === "inStock" && prod.stock > 0 ||
            selectedStockValue === "outStock" && prod.stock === 0


         return matchesSearch &&
            matchesCategory &&
            matchesMinPrice &&
            matchesMaxPrice &&
            matchesRating &&
            matchesStock
      }
      )


      const sortoptions = {
         rating: (a, b) => b.rating - a.rating,
         lowtohigh: (a, b) => a.price - b.price,
         hightolow: (a, b) => b.price - a.price,
         name: (a, b) => a.name.localeCompare(b.name)
      }

      if (sortoptions[sortSelection]) {
         filteredProducts.sort(sortoptions[sortSelection])
      }


      // if(sortSelection === "rating"){

      // filteredProducts.sort((a,b)=>b.rating-a.rating)
      // }
      // else if(sortSelection === "lowtohigh"){
      //    filteredProducts.sort((a,b)=>a.price - b.price)
      // }
      // else if(sortSelection === "hightolow"){
      //    filteredProducts.sort((a,b)=>b.price - a.price)
      // }
      // else if(sortSelection === "name"){
      //    filteredProducts.sort((a,b)=>a.name.localeCompare(b.name))
      // }

      displayEachProduct(filteredProducts)

   }

   function clearFiltersss() {
      searchInput.value = "";
      categorySelect.value = "all";
      sortDropdown.value = "default";
      minPrice.value = ""
      maxPrice.value = "";
      ratingSelect.value = "all"
      stockSelect.value = "all"

      applyFilters();

   }

   searchInput.addEventListener("input", () => {
      clearTimeout(timer);

      timer = setTimeout(() => {
         applyFilters()
      }, 500)
   })

   categorySelect.addEventListener("change", () => {
      applyFilters();
   })

   sortDropdown.addEventListener("change", () => {
      applyFilters();
   })

   minPrice.addEventListener("input", applyFilters);
   maxPrice.addEventListener("input", applyFilters);

   ratingSelect.addEventListener("change", applyFilters);

   stockSelect.addEventListener("change", applyFilters);


   applyFilters();

   clearFilters.addEventListener("click", clearFiltersss)


   productsContainer[0].addEventListener("click",(e)=>{
      const productId = e.target.closest("[data-id]")
      const selectedProduct = products.find((prod)=>prod.id === Number(productId.dataset.id))
      const exisitngProduct = cart.findIndex((item)=>item.id === selectedProduct.id);

      if(selectedProduct.stock===0){
         alert("Item is out of stock")
         return
      }
      if(exisitngProduct!==-1){
         cart[exisitngProduct].quantity++;
      }else{
         cart.push({
            ...selectedProduct,
            quantity:1
         })
      }
      console.log(cart)
      const totalQuantity = cart.reduce((total, item)=>{
         return total+item.quantity
      },0)
      cartcount.textContent = totalQuantity;
      localStorage.setItem("cart",JSON.stringify(cart))
   })
}