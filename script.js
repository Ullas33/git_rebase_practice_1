// Counter Functionality

let count = 0;

document.getElementById("counterBtn").addEventListener("click", () => {

    count++;

    document.getElementById("count").innerText = `Counter: ${count}`;

});


// Random Background Color Functionality

document.getElementById("colorBtn").addEventListener("click", () => {

    const colors = [
        "#FFCDD2",
        "#C8E6C9",
        "#BBDEFB",
        "#FFF9C4",
        "#E1BEE7"
    ];

    const random = colors[Math.floor(Math.random() * colors.length)];

    document.body.style.background = random;

});


// Dark Mode Functionality

document.getElementById("darkBtn").addEventListener("click", () => {

    const body = document.body;

    body.classList.toggle("dark");

    const button = document.getElementById("darkBtn");

    if (body.classList.contains("dark")) {
        button.innerText = "Light Mode";
    } else {
        button.innerText = "Dark Mode";
    }

});


