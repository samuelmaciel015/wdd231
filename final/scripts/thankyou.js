const myInfo = new URLSearchParams(window.location.search);

console.log(window.location.search);
console.log(myInfo.get("timestamp"));

const results = document.querySelector("#results");

results.innerHTML = `
    <h2>${myInfo.get("firstName")} ${myInfo.get("lastName")}</h2>
    <h3>Born in ${myInfo.get("birthdate")}</h3>
    <p>E-mail: ${myInfo.get("email")}</p>
    <p>Phone Number: ${myInfo.get("phone")}</p>
    <p>Your order is been processed</p>
    <p>Service: ${myInfo.get("service")}</p>
    <p>Product: ${myInfo.get("product")}</p>
`;