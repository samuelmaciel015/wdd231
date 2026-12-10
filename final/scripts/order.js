const cellphones = [
    'Samsung Galaxy A17',
    'Samsung Galaxy A26',
    'Samsung Galaxy A56',
    'Apple iPhone 16e',
    'Apple iPhone 16',
    'Apple iPhone 17',
    'Motorola Moto G37',
    'Motorola Moto G67',
    'Motorola Edge 60 Fusion',
    'Xiaomi Redmi 14C',
    'Xiaomi Redmi Note 14',
    'Xiaomi POCO X7 Pro',
    'BBK Realme C75',
    'Infinix Note 50S',
    'Tecno Pova Curve 2',
];

const selectForm = document.querySelector('#product-form');

cellphones.forEach((cellphone) => {
    const option = document.createElement('option');
    option.value = cellphone;
    option.textContent = cellphone;

    selectForm.appendChild(option);
});