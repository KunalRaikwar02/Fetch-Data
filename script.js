let btn = document.getElementById("fetchBtn");
let container = document.getElementById("productsContainer");

btn.addEventListener("click", async function() {
    try {
        container.innerHTML = "Loading...";

        let response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        let data = await response.json();

        container.innerHTML = data.map(product => `
            <div class="product-card">
                <img src="${product.image}" class="product-image">
                <h3>${product.title}</h3>
                <p>${product.category}</p>
                <h3>$${product.price}</h3>
                <p>Rating: ${product.rating.rate}</p>
            </div>
        `).join("");

    } catch (error) {
        container.innerHTML = "Something went wrong!";
        console.log(error);
    }
});