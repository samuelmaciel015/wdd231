const serviceCards = document.querySelectorAll(".services-card");

serviceCards.forEach((card) => {
    card.addEventListener("click", () => {
        card.classList.toggle("is-flipped");
    });

    card.addEventListener("keydown", (event) => {
        if(event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            card.classList.toggle("is-flipped");
        }
    });
});

//get data from json file
async function getData() {
    const response = await fetch('https://samuelmaciel015.github.io/wdd231/final/data/cellphones.json');
    const data = await response.json();
    displayCards(data.cellphones);
}

getData();

const displayCards = (cellphones) => {
    cellphones.forEach((cellphone) => {

        if (cellphone.company == 'Samsung') {
            const div = document.querySelector("#flex-products");

            //picture
            const picture = document.createElement("div");
            picture.classList.add("picture");

            //image container
            const container = document.createElement("div");
            container.classList.add("images");

            //image
            const image = document.createElement("img");
            image.setAttribute("src", `images/${cellphone.image}`);
            image.setAttribute("alt", `${cellphone.company} ${cellphone.model} ${cellphone.name}`);
            image.setAttribute("loading", 'lazy');

            //h2
            const h2 = document.createElement('h2');
            h2.textContent = `${cellphone.company} ${cellphone.model} ${cellphone.name}`;
            h2.classList.add("phone-name");
            
            //h3
            const h3 = document.createElement('h3');
            h3.textContent = `$${cellphone.price}`; 
            
            
            container.appendChild(image);

            picture.appendChild(container);
            picture.appendChild(h2);
            picture.appendChild(h3);

            div.appendChild(picture);   
        }
    });
}

//modal server
const openServer = document.querySelector('#open-server');
const closeServer = document.querySelector('#close-server');
const modalServer = document.querySelector('#modal-server');

openServer.addEventListener("click", () => {
    modalServer.show();
});

closeServer.addEventListener("click", () => {
    modalServer.close();
});

//modal support
const openSupport = document.querySelector('#open-support');
const closeSupport = document.querySelector('#close-support');
const modalSupport = document.querySelector('#modal-support');

openSupport.addEventListener("click", () => {
    modalSupport.show();
});

closeSupport.addEventListener("click", () => {
    modalSupport.close();
});




