let btn = document.querySelector("button");
let img = document.querySelector("img");
let spinner = document.getElementById("spinner");
let errorText = document.getElementById("error");

let lastImage = img.src;

async function getImg() {
    try {
        btn.classList.add("buton");
        setTimeout(() => btn.classList.remove("buton"), 100);

        btn.disabled = true;
        errorText.textContent = "";

        spinner.classList.add("active");

        const response = await fetch("https://dog.ceo/api/breeds/image/random");

        if (!response.ok) {
            throw new Error("Network response was not ok");
        }

        const data = await response.json();

        const newImg = new Image();
        newImg.src = data.message;

        newImg.onload = () => {
            img.classList.add("fade");

            setTimeout(() => {
                img.src = data.message;
                lastImage = data.message;
                img.classList.remove("fade");
            }, 200);

            spinner.classList.remove("active");
            btn.disabled = false;
        };


    } catch (error) {
        spinner.classList.remove("active");
        btn.disabled = false;

        errorText.textContent = "Failed to load image. Try again.";

        img.src = lastImage;
    }
}

btn.addEventListener("click", getImg);