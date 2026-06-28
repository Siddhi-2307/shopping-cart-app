let main = document.querySelector("main");

let cartProducts = JSON.parse(localStorage.getItem("cart")) || [];

let totalPrice = 0;

function displayCart() {

    main.innerHTML = "";
    totalPrice = 0;

    if (cartProducts.length === 0) {
        let empty = document.createElement("h2");
        empty.innerText = "Your Cart is Empty";
        main.append(empty);
        return;
    }

    cartProducts.forEach((product, index) => {

        let outerdiv = document.createElement("div");
        let image = document.createElement("img");
        let title = document.createElement("h2");
        let description = document.createElement("p");
        let price = document.createElement("h3");
        let remove = document.createElement("button");

        image.src = product.thumbnail;
        title.innerText = product.title;
        description.innerText = product.description;
        price.innerText = `Rs ${Math.ceil(product.price * 95)}/-`;
        remove.innerText = "Remove";

        totalPrice += Math.ceil(product.price * 95);

        // Styling
        outerdiv.style.border = "2px solid black";
        outerdiv.style.padding = "20px";
        outerdiv.style.margin = "20px";
        outerdiv.style.display = "flex";
        outerdiv.style.gap = "30px";
        outerdiv.style.alignItems = "center";
        outerdiv.style.backgroundColor = "#FFDDE6";

        image.style.width = "180px";
        image.style.height = "180px";
        image.style.objectFit = "contain";

        remove.style.backgroundColor = "red";
        remove.style.color = "white";
        remove.style.border = "none";
        remove.style.padding = "10px 20px";
        remove.style.cursor = "pointer";

        remove.addEventListener("click", () => {

            cartProducts.splice(index, 1);

            localStorage.setItem("cart", JSON.stringify(cartProducts));

            displayCart();

        });

        let details = document.createElement("div");

        details.append(title, description, price, remove);

        outerdiv.append(image, details);

        main.append(outerdiv);

    });

    let total = document.createElement("h2");
    total.innerText = `Total Price : Rs ${totalPrice}/-`;
    total.style.textAlign = "center";
    total.style.color = "green";

    main.append(total);

}

displayCart();