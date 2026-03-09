/* Only timer */
/* timer mode */
let modes = [20, 5, 20];
let currentMode = 0;
let seconds = modes[currentMode] * 60;

let timer = null;
let running = false;

const display = document.getElementById("display");
const tabs = document.querySelectorAll(".tab");
const startBtn = document.getElementById("startBtn");

function updateDisplay(){
    let min = Math.floor(seconds / 60);
    let sec = seconds % 60;
    display.innerText =
        String(min).padStart(2,"0") + ":" +
        String(sec).padStart(2,"0");
}

/* start/pause */
function toggleTimer(){

    if(!running){
        running = true;
        startBtn.innerText = "Pause";
        startBtn.classList.add("pause");

        timer = setInterval(()=>{
            if(seconds > 0){
                seconds--;
                updateDisplay();
            }else{
                clearInterval(timer);
                running = false;
                startBtn.innerText = "Start";
                startBtn.classList.remove("pause");
            }
        },1000);

    }else{
        clearInterval(timer);
        running = false;
        startBtn.innerText = "Start";
        startBtn.classList.remove("pause");
    }
}

function resetTimer(){
    clearInterval(timer);
    running = false;
    seconds = modes[currentMode] * 60;
    startBtn.innerText = "Start";
    updateDisplay();
}

function switchMode(index){
    currentMode = index;
    tabs.forEach(tab => tab.classList.remove("active"));
    tabs[index].classList.add("active");
    resetTimer();
}

function openSettings() {
    document.getElementById("timerView").style.display = "none";
    document.getElementById("settingsView").style.display = "block";
}

function closeSettings() {
    document.getElementById("settingsView").style.display = "none";
    document.getElementById("timerView").style.display = "block";
}

function setTime(){
    modes[0] = parseInt(document.getElementById("play1").value) || 0;
    modes[1] = parseInt(document.getElementById("breakTime").value) || 0;
    modes[2] = parseInt(document.getElementById("play2").value) || 0;

    switchMode(0);
    updateDisplay();
    closeSettings();
}

updateDisplay();



/* card */
const card = document.getElementById('card');
const readMoreBtn = document.getElementById('readMoreBtn');
const closeBtn = document.getElementById('closeBtn');

// เมื่อกด READ MORE ให้เพิ่ม class 'expanded'
readMoreBtn.addEventListener('click', () => {
  card.classList.add('expanded');
});

// เมื่อกด Close ให้ลบ class 'expanded' ออก
closeBtn.addEventListener('click', () => {
  card.classList.remove('expanded');
});



/* rating */
const stars = document.querySelectorAll("#ratingStars .star");

stars.forEach(star => {
    star.addEventListener("click", function () {

        let rating = this.getAttribute("data-value");

        stars.forEach(s => {
            s.classList.remove("active");
            s.classList.remove("spin");

            if (s.getAttribute("data-value") <= rating) {
                s.classList.add("active");
                s.classList.add("spin");

                // ลบ spin หลังจบ animation
                setTimeout(() => {
                    s.classList.remove("spin");
                }, 500);
            }
        });

    });
});

/* 4 cards ขี้เกียจๆ */
const recommendSection = document.querySelector(".recommend");
const firstRecommend = document.querySelector(".recommend-box");

for(let i = 0; i < 3; i++){
    const clone = firstRecommend.cloneNode(true);
    recommendSection.appendChild(clone);
}


/* card func */
document.querySelectorAll(".recommend-box").forEach(card => {

    const readBtn = card.querySelector(".readmore");
    const closeBtn = card.querySelector(".close-btn");
    const stars = card.querySelectorAll(".star");

    readBtn.addEventListener("click", () => {
        card.classList.add("expanded");
    });

    closeBtn.addEventListener("click", () => {
        card.classList.remove("expanded");
    });

    stars.forEach(star => {
        star.addEventListener("click", () => {

            let rating = star.getAttribute("data-value");

            stars.forEach(s => {
                s.classList.remove("active");
                s.classList.remove("spin");

                if (s.getAttribute("data-value") <= rating) {
                    s.classList.add("active");
                    s.classList.add("spin");

                    setTimeout(() => {
                        s.classList.remove("spin");
                    }, 500);
                }
            });

        });
    });

});



const items = document.querySelectorAll(".nav-item");
const circle = document.querySelector(".circle");

function movecircle(index) {
  const item = items[index];
  const itemRect = item.getBoundingClientRect();
  const navRect = item.parentElement.getBoundingClientRect();

  const center = itemRect.left - navRect.left + itemRect.width / 2;

  circle.style.left = `${center - circle.offsetWidth / 2}px`;
}

items.forEach((item, index) => {
  item.addEventListener("click", () => {

    document.querySelector(".active").classList.remove("active");
    item.classList.add("active");

    movecircle(index);
  });
});

movecircle(0);