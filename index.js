// ── All Inputs
let ProductNameInput = document.getElementById("ProductName");
let ProductNumInput = document.getElementById("ProductNum");
let ProductCategoryInput = document.getElementById("ProductCategory");
let productDescriptionInput = document.getElementById("productDescription");
let ProductImgInput = document.getElementById("ProductImg");
let SearchInput = document.getElementById("search");
let updateBtn = document.getElementById("update");
let addBtn = document.getElementById("add");

// array هضيف فيها
let productList;
let myIndex;
if (localStorage.getItem("products") == null) {
  productList = [];
} else {
  productList = JSON.parse(localStorage.getItem("products"));
  display(productList);
}

updateStats();

// عدلي باستخدام DOM
function addProduct() {
  // تأكدي إن الفيوز validate وبتحمل الكلاس الصحيح is-valid
  if (
    ProductNameInput.classList.contains("is-valid") &&
    ProductNumInput.classList.contains("is-valid") &&
    ProductCategoryInput.classList.contains("is-valid") &&
    productDescriptionInput.classList.contains("is-valid")
  ) {
    let product = {
      code: ProductNameInput.value,
      price: ProductNumInput.value,
      category: ProductCategoryInput.value,
      description: productDescriptionInput.value,
      img: ProductImgInput.files[0]
        ? URL.createObjectURL(ProductImgInput.files[0])
        : "",
    };
    productList.push(product);
    localStorage.setItem("products", JSON.stringify(productList));
    display(productList);
    clear();
  } else {
    alert("not data valid");
  }
}

function display(arr) {
  let cartona = "";

  for (let i = 0; i < arr.length; i++) {
    const realIdx = productList.indexOf(arr[i]);
    const imgHtml = arr[i].img
      ? `<img src="${arr[i].img}" alt="${arr[i].code}">`
      : `<div class="product-img-placeholder"><i class="fas fa-image"></i></div>`;

    cartona += `
      <div class="col-md-3 col-sm-6">
        <div class="product-card">
          ${imgHtml}
          <div class="product-body">
            <div class="product-name">${arr[i].code}</div>
            <div class="product-price">${Number(arr[i].price).toLocaleString()} EGP</div>
            <span class="product-cat">${arr[i].category}</span>
            <div class="product-desc">${arr[i].description ?? ""}</div>
            <div class="card-actions">
              <button onclick="deleteProduct(${realIdx})" class="btn btn-outline-danger">
                <i class="fas fa-trash"></i> Delete
              </button>
              <button onclick="edit(${realIdx})" class="btn btn-outline-warning">
                <i class="fas fa-pen"></i> Edit
              </button>
            </div>
          </div>
        </div>
      </div>`;
  }

  if (!arr.length) {
    cartona = `
      <div class="col-12">
        <div class="empty-state">
          <i class="fas fa-box-open"></i>
          No products yet — add one above
        </div>
      </div>`;
  }

  document.getElementById("myRow").innerHTML = cartona;
}

function deleteProduct(deletedIndex) {
  if (!confirm("Delete this product?")) return;
  productList.splice(deletedIndex, 1);
  localStorage.setItem("products", JSON.stringify(productList));
  display(productList);
  updateStats();
}

function search() {
  let word = SearchInput.value;
  let searchedProducts = [];
  for (let i = 0; i < productList.length; i++) {
    if (productList[i].code.toLowerCase().includes(word.toLowerCase())) {
      searchedProducts.push(productList[i]);
    }
  }
  display(searchedProducts);
}

// عشان بعد مادوس ادد يمسح القيم
function clear() {
  ProductNameInput.value = "";
  ProductNumInput.value = "";
  ProductCategoryInput.value = "";
  productDescriptionInput.value = "";

  // إزالة كلاس الفاليداشن لو حبيت تعيد الحالة
  ProductNameInput.classList.remove("is-valid", "is-invalid");
  ProductNumInput.classList.remove("is-valid", "is-invalid");
  ProductCategoryInput.classList.remove("is-valid", "is-invalid");
  productDescriptionInput.classList.remove("is-valid", "is-invalid");

  // إخفاء رسائل الخطأ
  document
    .querySelectorAll(".err-msg")
    .forEach((e) => e.classList.remove("show"));

  addBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");
}

function validateInputs(element) {
  var regex = {
    ProductName: /^[A-Z][a-z]{2,10}$/,
    ProductNum: /^[1-9][0-9]{1,5}$/,
    ProductCategory: /^(tv|mobile|laptop|screen)$/i,
    // السماح بمسافات وحروف عربية/انجليزية وأرقام (Unicode aware)
    productDescription: /^[\w\s\p{L}]{3,}$/u,
  };

  let pattern = regex[element.id];
  if (!pattern) return; // لو id مش موجود في الregex

  const errMap = {
    ProductName: "err-name",
    ProductNum: "err-price",
    ProductCategory: "err-cat",
    productDescription: "err-desc",
  };

  if (pattern.test(element.value) == true) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    // إخفاء رسالة الخطأ
    const errEl = document.getElementById(errMap[element.id]);
    if (errEl) errEl.classList.remove("show");
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    // إظهار رسالة الخطأ
    const errEl = document.getElementById(errMap[element.id]);
    if (errEl) errEl.classList.add("show");
  }
}

function edit(index) {
  myIndex = index;
  ProductNameInput.value = productList[index].code;
  ProductNumInput.value = productList[index].price;
  ProductCategoryInput.value = productList[index].category;
  productDescriptionInput.value = productList[index].description ?? "";

  addBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");

  ProductNameInput.classList.add("is-valid");
  ProductNumInput.classList.add("is-valid");
  ProductCategoryInput.classList.add("is-valid");
  productDescriptionInput.classList.add("is-valid");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function update() {
  if (
    ProductNameInput.classList.contains("is-valid") &&
    ProductNumInput.classList.contains("is-valid") &&
    ProductCategoryInput.classList.contains("is-valid") &&
    productDescriptionInput.classList.contains("is-valid")
  ) {
    productList[myIndex].code = ProductNameInput.value;
    productList[myIndex].price = ProductNumInput.value;
    productList[myIndex].category = ProductCategoryInput.value;
    productList[myIndex].description = productDescriptionInput.value;
    localStorage.setItem("products", JSON.stringify(productList));
    display(productList);
    updateStats();
    addBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");
  } else {
    alert("not valid");
  }
  clear();
}

function updateStats() {
  document.getElementById("sTotal").textContent = productList.length;
  if (productList.length) {
    const avg = Math.round(
      productList.reduce((s, p) => s + Number(p.price), 0) / productList.length,
    );
    document.getElementById("sAvg").textContent = avg.toLocaleString() + " EGP";
  } else {
    document.getElementById("sAvg").textContent = "—";
  }
  document.getElementById("sCats").textContent = new Set(
    productList.map((p) => p.category),
  ).size;
}

// ربط الـ validation بالـ inputs
["ProductName", "ProductNum", "ProductCategory", "productDescription"].forEach(
  (id) => {
    document.getElementById(id).addEventListener("input", function () {
      validateInputs(this);
    });
  },
);
