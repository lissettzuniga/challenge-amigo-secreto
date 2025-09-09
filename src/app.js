// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación.
//  Aquí deberás desarrollar la lógica para resolver el problema.


// Lista donde se guardarán los amigos
let friends = [];

// Función para agregar un amigo a la lista
function addFriend() {
    let input = document.getElementById("friend");
    let name = input.value.trim();

    if (name === "") {
        alert("Please enter a valid name.");
        return;
    }
    friends.push(name);
    displayList();
    input.value = ""; // clear the field
}

// Función para mostrar la lista en pantalla
function displayList() {
    let list = document.getElementById("friendList");
    list.innerHTML = "";

    friends.forEach(function(friend){
        let li = document.createElement("li");
        li.textContent = friend;
        list.appendChild(li);
    });
}

// Función para sortear un amigo al azar
function randomFriend() {
    if (friends.length === 0) {
        alert("Please add at least one name before drawing.");
        return;
    }
    let index = Math.floor(Math.random() * friends.length);
    let result = document.getElementById("result");
    result.innerHTML = `The secret friend is: <strong>${friends[index]}</strong>`;
}



