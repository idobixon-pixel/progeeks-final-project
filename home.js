let welcome = document.getElementById('Welcome');

let name1 = localStorage.getItem("name1");
welcome.innerHTML = "Welcome " + name1;

let bestScore = localStorage.getItem(name1);
score.innerHTML = "Best Score: " + bestScore;