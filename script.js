// Welcome message when website loads

window.onload = function() {
    alert("Welcome to AgroBridge 🌱 Connecting Farmers Worldwide!");
};


// Explore Products button action

let button = document.querySelector("button");

button.addEventListener("click", function() {

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });

});


// Product card hover effect

let cards = document.querySelectorAll(".card");

cards.forEach(function(card){

    card.addEventListener("mouseover", function(){
        card.style.transform = "scale(1.05)";
        card.style.transition = "0.3s";
    });


    card.addEventListener("mouseout", function(){
        card.style.transform = "scale(1)";
    });

});


// Contact form validation (if you add a form later)

function validateForm(){

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;


    if(name == "" || email == ""){

        alert("Please fill all details");

        return false;
    }

    else{

        alert("Thank you for contacting AgroBridge!");

        return true;
    }

}
let images = [
    "images/farm.jpg",
    "images/farm2.jpg",
    "images/farm3.jpg"
];


let index = 0;

let hero = document.querySelector(".home");


function changeImage(){

    hero.style.backgroundImage = 
    `url(${images[index]})`;

    index++;

    if(index >= images.length){
        index = 0;
    }

}


changeImage();

setInterval(changeImage, 3000);
function showExport(){

    document.getElementById("title").innerHTML =
    "🌍 Export Products";

    document.getElementById("info").innerHTML =
    "We export premium quality Rice, Turmeric Powder, Spices, Honey and other organic agricultural products from Indian farmers to international markets.";

    document.getElementById("details").scrollIntoView({
        behavior:"smooth"
    });

}



function showImport(){

    document.getElementById("title").innerHTML =
    "🚢 Import Products";

    document.getElementById("info").innerHTML =
    "We import selected agricultural products and resources from trusted global suppliers to provide quality products for customers.";

    document.getElementById("details").scrollIntoView({
        behavior:"smooth"
    });

}