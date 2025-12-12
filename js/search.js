    import productsArr from "./data.js";

    import { UpdateUi } from "./updateUi.js";




    let searchInput = document.querySelector(".search");

    UpdateUi(productsArr);



    function search(query) {
    let filter = query.trim().toLowerCase();
    return productsArr.filter((item) => {
        return item.name.toLowerCase().includes(filter);
    });
    }

    searchInput.addEventListener("input", (e) => {
        
        let searchCountr = e.target.value;
        let res = search(searchCountr);
        
    UpdateUi(res);
    
    });
