//get data from json file
async function getData() {
    const response = await fetch('https://samuelmaciel015.github.io/wdd231/final/data/cellphones.json');
    const data = await response.json();
    displayCards(data.cellphones);
}

getData();

const displayCards = (cellphones) => {
    cellphones.forEach((cellphone) => {
        const div = document.querySelector("#flex-products");

        //picture
        const picture = document.createElement("div");
        picture.classList.add("picture");

        //image
        const image = document.createElement("div");
        image.classList.add("images");

        //h2
        const h2 = document.createElement('h2');
        h2.textContent = `${cellphone.company} ${cellphone.model} ${cellphone.name}`;
        h2.classList.add("phone-name");
        
        //h3
        const h3 = document.createElement('h3');
        h3.textContent = cellphone.price;  

        picture.appendChild(image);
        picture.appendChild(h2);
        picture.appendChild(h3);

        div.appendChild(picture);
    });
}