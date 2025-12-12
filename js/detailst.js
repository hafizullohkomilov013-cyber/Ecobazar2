import productsArr from "./data.js";


let detels = document.querySelector(".container");


let params = new URLSearchParams(window.location.search);
let id = Number(params.get("id"));


let findArr = productsArr.find((item) => item.id === id);

detels.innerHTML = `
        <a style="margin-left: 100px;" href="./index.html"><i class="fa-solid fa-arrow-left"></i> beak page</a>
      <main class="detailst">
        <img class="img-page2" src="${findArr.image}" alt="" />
        <div class="parent-box">
            <div class="child-box1">
                <div class="rewiew">
                    <h1>${findArr.name}</h1>
                    <button>In Stock</button>
                </div>
                <img src="./img/rewiew.svg" alt="">
                <div class="price-box">
                    <h2>${findArr.oldPrice}</h2>
                    <h3>${findArr.price}</h3>
                    <p>64% Off</p>
                </div>
            </div>
            <div class="child-box2">
                <div class="brand-box">
                    <div class="brand-child-box1">
                        <h2>Brand:</h2>
                        <img src="./img/brand-img.svg" alt="">
                    </div>
                    <div class="brand-child-box2">
                        <h2>Share item:</h2>
                        <a href="#"><img src="./img/fazebook.svg" alt=""></a>
                        <a href="#"><img src="./img/twitter.svg" alt=""></a>
                        <a href="#"><img src="./img/Social Media.svg" alt=""></a>
                        <a href="#"><img src="./img/instagram.svg" alt=""></a>
                    </div>
                </div>
                <p class="p">
                    ${findArr.description}
                </p>
                <div class="brand-child-box3">
                    <div class="count2">
                        <button onclick="minus(2)" >-</button>
                        <span class="count-product" data-id="${findArr.id}">0</span>
                        <button onclick="plus(2)">+</button>
                    </div>
                    <div class="btn-box">
                        <button >Add to Cart <img src="./img/savatcha-white.svg" alt=""></button>
                    </div>
                    <img src="./img/green-sersa.svg" alt="">
                </div>
                <div class="brand-child-box4">
                    <h2>Category: <span>Vegetables</span></h2>
                    <h2>Tag: <span>Vegetables Healthy</span></h2>
                    <h2>Chinese: <span>Cabbage Green Cabbage</span></h2>
                </div>
            </div>
      </main>
`;
