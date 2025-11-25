// All Inputs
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
      img: ProductImgInput.files[0] ? `images/${ProductImgInput.files[0].name}` : "images/default.png",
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
    cartona += ` <div class="col-md-2">
          <div class="text-center  item">
            <img src="${arr[i].img}" class="w-100" alt="">
         <h2 class="h4">Name: ${arr[i].code}</h2>
            <p>Price: ${arr[i].price}</p>
            <p>Category: ${arr[i].category}</p>
            <p>Desc: ${arr[i].description ?? ""}</p>
            <button onclick="deleteProduct(${i})" class="btn btn-outline-danger w-100">Delete <i class="fas fa-trash" ></i>  </button>
            <button onclick="edit(${i})" class="btn btn-outline-warning w-100 my-2">Update <i class="fas fa-pen " ></i>  </button>
          </div>
        </div>`;
  }
  document.getElementById("myRow").innerHTML = cartona;
}

function deleteProduct(deletedIndex) {
  productList.splice(deletedIndex, 1);
  localStorage.setItem("products", JSON.stringify(productList));
  display(productList);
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

  if (pattern.test(element.value) == true) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    if (element.nextElementSibling) element.nextElementSibling.classList.add("d-none");
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    if (element.nextElementSibling) element.nextElementSibling.classList.remove("d-none");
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
    ProductNumInput.classList.add("is-valid") ;
    ProductCategoryInput.classList.add("is-valid") ;
    productDescriptionInput.classList.add("is-valid")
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
  localStorage.setItem("products", JSON.stringify(productList))
  display(productList)
 addBtn.classList.remove("d-none");
 updateBtn.classList.add("d-none");
  }
else{
  alert("not valid")
  }
  clear();
}





















   