const books = [
  {
    id: 1,
    title: "Java Programming",
    author: "Herbert Schildt",
    price: 550,
    img: "https://covers.openlibrary.org/b/id/8231856-L.jpg"
  },
  {
    id: 2,
    title: "Clean Code",
    author: "Robert C. Martin",
    price: 650,
    img: "https://covers.openlibrary.org/b/id/9610936-L.jpg"
  },
  {
    id: 3,
    title: "Spring in Action",
    author: "Craig Walls",
    price: 700,
    img: "https://covers.openlibrary.org/b/id/8091016-L.jpg"
  },
  {
    id: 4,
    title: "JavaScript Guide",
    author: "David Flanagan",
    price: 400,
    img: "https://covers.openlibrary.org/b/id/7352161-L.jpg"
  },
  {
    id: 5,
    title: "Effective Java",
    author: "Joshua Bloch",
    price: 800,
    img: "https://covers.openlibrary.org/b/id/8228691-L.jpg"
  }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const bookList = document.getElementById("bookList");
const search = document.getElementById("search");
const message = document.getElementById("message");

/* DISPLAY BOOKS */
function displayBooks(data) {
  if (!bookList) return;

  bookList.innerHTML = "";

  if (data.length === 0) {
    message.innerText = "❌ Book Not Found";
    return;
  } else {
    message.innerText = "";
  }

  data.forEach(book => {
    bookList.innerHTML += `
      <div class="book">
        <img src="${book.img}">
        <h3>${book.title}</h3>
        <p class="author">by ${book.author}</p>
        <p class="price">₹${book.price}</p>
        <button onclick="addToCart(${book.id})">Add to Cart</button>
      </div>
    `;
  });
}

/* SEARCH */
if (search) {
  search.addEventListener("keyup", () => {
    const value = search.value.toLowerCase();
    const filtered = books.filter(b =>
      b.title.toLowerCase().includes(value)
    );
    displayBooks(filtered);
  });
}

/* ADD TO CART */
function addToCart(id) {
  const book = books.find(b => b.id === id);
  cart.push(book);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart");
}

/* CART PAGE */
const cartItems = document.getElementById("cartItems");

if (cartItems) {
  displayCart();
}

function displayCart() {
  let total = 0;
  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    total += item.price;

    cartItems.innerHTML += `
      <div class="cart-item">
        <h3>${item.title}</h3>
        <p>${item.author}</p>
        <p>₹${item.price}</p>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  document.getElementById("total").innerText = "Total: ₹" + total;
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}
function checkout() {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

  alert("🎉 Order placed successfully!");

  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

/* INITIAL LOAD */
displayBooks(books);