document.getElementById("name1").addEventListener("click", function() {

    let randomNumber = Math.floor(Math.random() * 3) + 1;
    if (randomNumber === 1) {
        document.getElementById("name1").style.color = "red";
    } else if (randomNumber === 2) {
        document.getElementById("name1").style.color = "blue";
    } else {
        document.getElementById("name1").style.color = "green";
    }
});
