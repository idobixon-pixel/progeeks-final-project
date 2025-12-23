let nameInput = document.getElementById('name');
let score = document.getElementById('score');

function enter() {
    let username = nameInput.value;
    localStorage.setItem("name1", username);
    if (localStorage.getItem(username) == null) {
        localStorage.setItem(username, 0);
    }
    window.location.href = "home.html";
}






