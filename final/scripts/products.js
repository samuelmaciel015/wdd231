let currentCurrency = "BRL";
let exchangeRate = 1;

async function getData() {
    try {
        const response = await fetch('https://samuelmaciel015.github.io/wdd231/final/data/cellphones.json');
        const data = await response.json();
        displayCards(data.cellphones);
    } catch (error) {
        console.error("Erro ao carregar celulares:", error);
    }
}

async function convertPrice() {
    try {
        const response = await fetch('https://api.frankfurter.dev/v2/rate/BRL/USD');

        if (!response.ok) {
            throw new Error("Erro ao buscar cotação.");
        }

        const data = await response.json();
        exchangeRate = data.rate;
    } catch (error) {
        console.error("Erro na conversão:", error);
    }
}

const displayCards = (cellphones) => {
    const div = document.querySelector("#flex-products");
    div.innerHTML = "";
    cellphones.forEach((cellphone) => {

        // Picture
        const picture = document.createElement("div");
        picture.classList.add("picture");

        // Image container
        const container = document.createElement("div");
        container.classList.add("images");

        // Image
        const image = document.createElement("img");
        image.setAttribute("src", `images/${cellphone.image}`);
        image.setAttribute("alt",`${cellphone.company} ${cellphone.model} ${cellphone.name}`);
        image.setAttribute("loading", "lazy");

        // H2
        const h2 = document.createElement("h2");
        h2.textContent = `${cellphone.company} ${cellphone.model} ${cellphone.name}`;
        h2.classList.add("phone-name");

        // H3 - Price
        const h3 = document.createElement("h3");

        // Convert price
        const price = currentCurrency === "BRL" ? cellphone.price * exchangeRate : cellphone.price;

        // Formatar preço
        h3.textContent = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: currentCurrency
        }).format(price);

        container.appendChild(image);

        picture.appendChild(container);
        picture.appendChild(h2);
        picture.appendChild(h3);

        div.appendChild(picture);
    });
};

document.querySelector("#change-currency").addEventListener("click", async () => {
    if (currentCurrency === "USD") {
        await convertPrice();
        currentCurrency = "BRL";
    } 
    else {

        currentCurrency = "USD";
    }

    document.querySelector("#change-currency").textContent = currentCurrency === "USD" ? "Mostrar preços em US$" : "Mostrar preços em R$";

    getData();
});

getData();
