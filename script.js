
document.addEventListener("DOMContentLoaded", function() {

    console.log("Welcome to My Creative Beach! 🌴");

    const projectCards = document.querySelectorAll(".card");

    projectCards.forEach(function(card) {
        card.addEventListener("click", function() {
            console.log("Thanks for exploring my projects! ☀️");
        });
    });

});
