let main = document.querySelector("main");

// Get product ID from URL
let urlData = new URLSearchParams(window.location.search);
let id = urlData.get("id");

async function productFetch() {
    try {
        let response = await fetch(`https://dummyjson.com/products/${id}`);
        let pdata = await response.json();

        // Create elements
        let title = document.createElement("h1");
        let mainImage = document.createElement("img");
        let price = document.createElement("h2");
        let description = document.createElement("p");
        let rating = document.createElement("p");
        let brand = document.createElement("p");
        let category = document.createElement("p");
        let stock = document.createElement("p");
        let imageHeading = document.createElement("h2");
        let imageContainer = document.createElement("div");

        imageContainer.classList.add("imageContainer");

        // Set data
        title.innerText = pdata.title;
        mainImage.src = pdata.thumbnail;
        description.innerText = pdata.description;
        price.innerText = `Price : Rs ${Math.ceil(pdata.price * 95)}/-`;
        rating.innerText = `⭐ Rating : ${pdata.rating}`;
        brand.innerText = `Brand : ${pdata.brand}`;
        category.innerText = `Category : ${pdata.category}`;
        stock.innerText = `Stock Available : ${pdata.stock}`;
        imageHeading.innerText = "More Images";

        // Styling
        mainImage.style.width = "350px";
        mainImage.style.height = "350px";
        mainImage.style.objectFit = "contain";

        // Append main details
        main.append(
            title,
            mainImage,
            price,
            description,
            rating,
            brand,
            category,
            stock,
            imageHeading
        );

        // Display other images
        pdata.images.forEach((img) => {
            let image = document.createElement("img");
            image.src = img;
            image.style.width = "180px";
            image.style.height = "180px";
            image.style.objectFit = "contain";

            imageContainer.append(image);
        });

        main.append(imageContainer);

    } catch (error) {
        console.log(error);
    }
}

productFetch();