async function getApi() {
    const response = await fetch('https://dummyjson.com/products');
    const { products } = await response.json();

    displayCards(products);


}

function displayCards(products) {
    const container = document.getElementById('product-container');

    products.map(product => {
        const { price, title, description, thumbnail, id } = product;

        container.innerHTML += `
  <div class="card">
    <div style="overflow:hidden;">
      <img src="${thumbnail}" alt="${title}">
    </div>
    <div class="card-body">
        <div class="card-title">${title}</div>
        <p class="card-desc">${description}</p>
        <div class="price">$${price.toLocaleString()}</div>
        
        <div class="btns">
            <button class="view" onclick="viewDetails(${id})">Details</button>
            <button class="buy">Add to Cart</button>
        </div>
    </div>
  </div>
`;
    });

}
getApi();


function viewDetails(id) {
    window.location.href = `details.html?id=${id}`;
}         