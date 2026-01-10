const API_URL = "https://dummyjson.com/products";
const grid = document.getElementById("productGrid");
const loading = document.getElementById("loading");
const form = document.getElementById("productForm");

const idField = document.getElementById("productId");
const titleField = document.getElementById("title");
const priceField = document.getElementById("price");
const categoryField = document.getElementById("category");
const imageField = document.getElementById("image");

//GET Product
async function loadProducts() {
  loading.style.display = "block";
  grid.innerHTML = "";

  try {
    const res = await fetch(`${API_URL}?limit=10`);
    const data = await res.json();

    loading.style.display = "none";

    data.products.forEach(p => {
      const col = document.createElement("div");
      col.className = "col-md-3 mb-4";
      col.id = `product-${p.id}`;

      col.innerHTML = `
        <div class="card h-100">
          <img src="${p.thumbnail}" class="card-img-top" height="160">
          <div class="card-body">
            <h6>${p.title}</h6>
            <p>$${p.price}</p>
            <small class="text-muted">${p.category}</small>
          </div>
          <div class="card-footer text-center">
            <button class="btn btn-sm btn-warning" onclick="editProduct(${p.id})">Edit</button>
            <button class="btn btn-sm btn-danger" onclick="deleteProduct(${p.id})">Delete</button>
          </div>
        </div>
      `;

      grid.appendChild(col);
    });

  } catch (error) {
    loading.innerHTML = "<p class='text-danger'>Failed to load products</p>";
    console.error("Network Error:", error);
  }
}

// CREATE & UPDATE
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const product = {
    title: titleField.value,
    price: priceField.value,
    category: categoryField.value,
    thumbnail: imageField.value
  };

  try {
    if (idField.value) {
        
      // UPDATE
      await fetch(`${API_URL}/${idField.value}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product)
      });
      alert("Product Updated");
    } else {

      // CREATE
      const res = await fetch(`${API_URL}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product)
      });

      const newProduct = await res.json();
      console.log("New Product:", newProduct);
      alert("Product Added");
    }

    form.reset();
    idField.value = "";
    bootstrap.Modal.getInstance(document.getElementById("productModal")).hide();
    loadProducts();

  } catch (error) {
    console.error("Error:", error);
    alert("Operation failed");
  }
});


   // EDIT PRODUCT
async function editProduct(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    const p = await res.json();

    idField.value = p.id;
    titleField.value = p.title;
    priceField.value = p.price;
    categoryField.value = p.category;
    imageField.value = p.thumbnail;

    new bootstrap.Modal(document.getElementById("productModal")).show();
  } catch (error) {
    console.error("Edit Error:", error);
  }
}

//DELETE Product
async function deleteProduct(id) {
  if (!confirm("Delete this product?")) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });

    if (res.status === 200) {
      document.getElementById(`product-${id}`).remove();
      alert("Product Deleted");
    }
  } catch (error) {
    console.error("Delete Error:", error);
  }
}

loadProducts();

