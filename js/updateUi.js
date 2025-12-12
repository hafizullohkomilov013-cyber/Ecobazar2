import productsArr from "./data.js";

let mainSection1 = document.querySelector(".main-section1");

export function UpdateUi(data) {
  mainSection1.innerHTML = "";
  data.forEach((item) => {
    mainSection1.innerHTML += `
      <div class="product" data-id="${item.id}">
        <img class="grup-img" src="./img/icon-like-header.svg" alt="">
        <img src="${item.image}" alt="">
        <div class="product-child-box">
          <div class="chili-box">
            <div class="chili-coust">
              <p>${item.name}</p>
              <h2>$${item.price}</h2>
            </div>
            <img src="./img/Add To Cart.svg" alt="">
          </div>
          <img src="./img/yulduz.svg" alt="">
        </div>
      </div>
    `;
  });
}

mainSection1.addEventListener("click", (e) => {
  let li = e.target.closest(".product");

  if (!li) return;

  let id = li.dataset.id;

  window.location.href = `/detailst.html?id=${id}`;
});

// <!-- <div class="count2">
//                                 <button onclick="minus(2)" >-</button>
//                                 <spam class="count-product" data-id="2">0</spam>
//                                 <button onclick="plus(2)">+</button>
//                             </div> -->
