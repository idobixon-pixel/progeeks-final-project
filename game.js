let teacher = document.getElementById('teacher');
let player = document.getElementById('player');
let name1 = localStorage.getItem("name1"); 
let bestScore = localStorage.getItem(name1)
let nowScore = document.getElementById("scoreCounter")
let Best = document.getElementById("best")
let isRed = false
let playerTop = 500
let playerLeft = 1200
let score = 0
let moveAmount = 100
playerTop = Math.max(-82, Math.min(745, playerTop));
playerLeft = Math.max(0, Math.min(2305, playerLeft));



function checkScore() {
    nowScore.innerHTML = "Score: " + score;
    Best.innerHTML = "best: " + bestScore;
}
checkScore()

function fail() {
    alert("The teacher saw you! You failed!");
    score = 0;
    checkScore();
    back();
}

player.style.top = playerTop + "px"; 
player.style.left = playerLeft + "px"

function switchTeacher() {
    isRed = !isRed;
    
    teacher.src = isRed ? "teacher_look.png" : "teacher_back.png";

    let nextTime = Math.random() * 2000 + 1000;
    
    setTimeout(switchTeacher, nextTime);
}

switchTeacher();


document.addEventListener('keydown', (e) => {
    if (player.getAnimations().length > 0) {
        return; 
    }
    if (e.key === "w" || e.key === "ArrowUp") {
        
        if (!isRed) {
            if (playerTop >= -82) { 
                playerTop -= moveAmount;
                player.classList.add('moveUp')
            }
        } 
        else {
            fail()
        }
    }
    if(e.key === "a" || e.key === "ArrowLeft") {

        if (!isRed) {
            if (playerLeft >= 0) { 
                playerLeft -= moveAmount;
                player.classList.add('moveLeft')
            }
        } 
        else {
            fail()
        }
    }
    if(e.key === "d" || e.key === "ArrowRight") {

        if (!isRed) {
            if (playerLeft <= 2305) { 
                playerLeft += moveAmount;
                player.classList.add('moveRight')
            }
        } 
        else {
            fail()
        }
    }
    if(e.key === "s" || e.key === "ArrowDown") {

        if (!isRed) {
            if (playerTop + moveAmount <= 745) { 
                playerTop += moveAmount;
                player.classList.add('moveDown')
            }
        }   
        else {
            fail()
        }
    }
    if (playerTop < -80 && playerLeft < 250) {
        score++;
        alert("+1 point");
        if (score > bestScore) {
            bestScore = score;
            localStorage.setItem(name1, bestScore);
        }
        checkScore();
        back();
        return;
    }
});

player.addEventListener('animationend', () => {
    player.style.left = playerLeft + "px";
    player.style.top = playerTop + "px";

    player.classList.remove('moveLeft', 'moveRight', 'moveUp', 'moveDown');
})


function back() {
    playerTop = 500
    playerLeft = 1200
    player.style.top = playerTop + "px"
    player.style.left = playerLeft + "px"
}