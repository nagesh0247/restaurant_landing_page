const images = [
    "pizza.png",
    "paneer.png",
    "dosa.png",
    "restro_dish.png"
];

let index = 0;

const slider = document.getElementById("slider");

setInterval(() => {

    index++;

    if(index >= images.length){
        index = 0;
    }

    slider.style.opacity = 0;

    setTimeout(() => {

        slider.src = images[index];

        slider.style.opacity = 1;

    }, 500);

}, 3000);
