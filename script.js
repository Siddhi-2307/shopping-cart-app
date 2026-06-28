let main = document.querySelector("main");

(async function productlisting() {
    let products = [];
    let url = 'https://dummyjson.com/products?limit=194';

    let apires = await fetch(url);
    let productdata = await apires.json();

    products = [...productdata.products];

    products.map((el) => {

        // ---------------- CREATE ELEMENTS ----------------
        let linkingpage = document.createElement("a");
        let outerdiv = document.createElement("div");
        let heading = document.createElement("h1");
        let image = document.createElement("img");
        let description = document.createElement("p");

        let price_cart = document.createElement("div");
        let price = document.createElement("p");
        let cart = document.createElement("button");

        // ---------------- SET DATA ----------------
        heading.innerText = el.title;
        image.src = el.thumbnail;
        description.innerText = el.description;
        price.innerText = `Rs ${Math.ceil(el.price * 95)}/-`;
        cart.innerText = "Add to Cart";

        // ---------------- CARD LINK ----------------
        linkingpage.href = `productdetail.html?id=${el.id}`;
        linkingpage.style.textDecoration = "none";
        linkingpage.style.color = "black";

        // ---------------- STYLING ----------------
        outerdiv.classList.add("outerdiv");
        outerdiv.style.backgroundColor = "#FFDDE6";
        outerdiv.style.width = "350px";
        outerdiv.style.height = "500px";
        outerdiv.style.padding = "15px";
        outerdiv.style.border = "2px solid black";
        outerdiv.style.boxSizing = "border-box";
        outerdiv.style.display = "flex";
        outerdiv.style.flexDirection = "column";
        outerdiv.style.justifyContent = "space-between";

        image.style.width = "100%";
        image.style.height = "250px";
        image.style.objectFit = "contain";

        description.style.height = "70px";
        description.style.overflow = "hidden";

        heading.style.fontWeight = "900";
        heading.style.fontSize = "24px";
        heading.style.height = "70px";

        price_cart.style.display = "flex";
        price_cart.style.backgroundColor = "#D3D3D3";
        price_cart.style.justifyContent = "space-between";
        price_cart.style.alignItems = "center";
        price_cart.style.width = "100%";
        price_cart.style.marginTop = "auto";
        price_cart.style.height = "70px";
        price_cart.style.border = "2px solid black";

        price.style.fontSize = "20px";
        price.style.fontWeight = "bold";
        price.style.marginLeft = "5px";

        cart.style.backgroundColor = "black";
        cart.style.fontSize = "16px";
        cart.style.marginRight = "5px";
        cart.style.color = "white";
        cart.style.fontWeight = "bolder";
        cart.style.border = "none";
        cart.style.width = "120px";
        cart.style.cursor = "pointer";

        // ---------------- ADD TO CART LOGIC ----------------
        cart.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation(); // IMPORTANT: prevents anchor click

            let cartData = JSON.parse(localStorage.getItem("cart")) || [];

            let existing = cartData.find(item => item.id === el.id);

            if (existing) {
                existing.quantity += 1;
            } else {
                cartData.push({
                    id: el.id,
                    title: el.title,
                    price: el.price,
                    thumbnail: el.thumbnail,
                    quantity: 1
                });
            }

            localStorage.setItem("cart", JSON.stringify(cartData));

            alert("Product added to cart!");
        });

        // ---------------- BUILD STRUCTURE ----------------
        price_cart.append(price, cart);
        linkingpage.append(heading, image, description);
        outerdiv.append(linkingpage, price_cart);
        main.append(outerdiv);

    });

})();