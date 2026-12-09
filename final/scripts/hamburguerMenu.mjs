export function hamburguerMenu() {
    const hamburguer = document.querySelector(".hamburguer");
    const nav = document.querySelector("nav");

    hamburguer.addEventListener('click', () => {
        nav.classList.toggle("show");
        hamburguer.classList.toggle("show");
    });
}