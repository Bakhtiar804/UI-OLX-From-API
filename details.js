function gettingUrl() {
    const idUrl  = new URLSearchParams(window.location.search);
    const id = idUrl.get('id');
console.log(id);
    getDetails(id);
}       
async function getDetails(id) {
    const response = await fetch(`https://dummyjson.com/products/${id}`);
    const product = await response.json();

    displayDetails(product);
}

function displayDetails(product) {
    const detailCard = document.getElementById('details-container');

        const {
        title,
        description,
        price,
        discountPercentage,
        rating,
        brand,
        availabilityStatus,
        thumbnail,
        images,
        warrantyInformation,
        shippingInformation,
        stock,
        sku 

    } = product;

      const discountedPrice = (price - (price * discountPercentage / 100)).toFixed(2);

  detailCard.innerHTML = `
<div class="olx-container">
    <div class="main-content">
        <div class="image-viewer">
            <div class="featured-badge">Featured</div>
            <img src="${images}" alt="${title}">
            <div class="image-count">1/1</div>
        </div>

        <div class="info-section">
            <div class="price-header">
                <div class="main-price">$${discountedPrice}</div>
                <div class="icons">
                   <span class="icon">♡</span>
                   <span class="icon">➦</span>
                </div>
            </div>
            <h1 class="product-title">${brand} - ${title}</h1>
            <div class="location-time">
                <span>📍 Global Shipping</span>
                <span>• 11 hours ago</span>
            </div>

            <div class="details-box">
                <h2>Details</h2>
                <div class="details-grid">
                    <div class="detail-item"><span>Brand</span><strong>${brand}</strong></div>
                    <div class="detail-item"><span>Status</span><strong>${availabilityStatus}</strong></div>
                    <div class="detail-item"><span>Rating</span><strong>⭐ ${rating}</strong></div>
                    <div class="detail-item"><span>SKU</span><strong>${sku}</strong></div>
                </div>
            </div>

            <div class="description-box">
                <h2>Description</h2>
                <p>${description}</p>
                <p><strong>Warranty:</strong> ${warrantyInformation}</p>
                <p><strong>Shipping:</strong> ${shippingInformation}</p>
            </div>
        </div>
    </div>

    <div class="sidebar">
        <div class="seller-card">
            <div class="seller-header">
                <div class="seller-avatar">${brand}</div>
                <div class="seller-name">
                    <span>Posted by</span>
                    <strong>Official ${brand} Store</strong>
                </div>
                <span class="arrow">❯</span>
            </div>
            <div class="seller-stats">
                <div>Member since 2024</div>
                <div>Stock: ${stock}</div>
            </div>
        </div>

        <button class="btn-phone">📞 Show Phone Number</button>
        <button class="btn-chat">💬 Chat</button>
        
        <div class="report-link">⚐ Report this ad</div>
        
        <button class="back-btn" onclick="goBack()">⬅ Back to Gallery</button>
    </div>
</div>
`;
    
}

function goBack() {
    window.location.href = "index.html";
}

gettingUrl()