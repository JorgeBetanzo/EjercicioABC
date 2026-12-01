document.querySelectorAll(".name1").forEach(function(name) {
    name.addEventListener("click", function() {
        let randomNumber = Math.floor(Math.random() * 3) + 1;
        if (randomNumber === 1) {
            name.style.color = "red";
        } else if (randomNumber === 2) {
            name.style.color = "blue";
        } else {
            name.style.color = "green";
        }
    });
});
