function alerte() {
    alert("Ca marche !")
}

const signButton = document.querySelector("#signButton");
// Cherche ce qui a un id "signButton"

const log = document.querySelector("#log");

signButton.addEventListener("click", () => {
    let age = prompt("Ton âge ? ");

    if (age >= 18) {
        log.innerText = "Tu es majeur";
    }
    else if (age <0) {
        log.innerText = "Impossible";
    }
    else {
        log.innerText = "Tu es mineur";
    }
});


function multiply(num1, num2) {
    if (num1 === null || num2 === null) {
        alert("Tu as annulé une entrée");
    } else if (num1 === "" || num2 === "") { 
        alert("Une entrée est vide")
    } else {
        let result = num1 * num2;
        alert(num1 + " x " + num2 + " = " + result);
    }
}

const multButton = document.querySelector("#x")
multButton.addEventListener("click", () => {
    let num1 = prompt("num1 = ?");
    let num2 = prompt("num2 = ?");

    multiply(num1, num2)
});

