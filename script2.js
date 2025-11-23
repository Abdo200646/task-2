let statValue1 = document.getElementById("stat-value-1");
let statValue2 = document.getElementById("stat-value-2");
let statValue3 = document.getElementById("stat-value-3");
let statValue4 = document.getElementById("stat-value-4");
let statValue5 = document.getElementById("stat-value-5");
let statValue6 = document.getElementById("stat-value-6");
let blueBar1 = document.querySelectorAll(".blue-bar-1");
let stat1 = Number(prompt("الإنتاجية من 0 ل 100 :"));
let stat2 = Number(prompt("الالتزام من 0 ل 100 :"));
let stat3 = Number(prompt("روح التعاون مع الفريق من 0 ل 100 :"));

statValue1.textContent = stat1;
statValue2.textContent = stat2;
statValue3.textContent = stat3;
statValue4.textContent = ((stat1 + stat2 + stat3) / 3).toFixed(2);
statValue5.textContent = ((stat1 + stat2 + stat3) / 3).toFixed(2);
let statAvg = (stat1 + stat2 + stat3) / 3;
if (statAvg >= 90) {
    statValue6.innerHTML = `ممتاز جدًا <i class="fas fa-gem diamond-icon"></i>`;
    blueBar1[0].style.backgroundColor = "green";
    blueBar1[1].style.backgroundColor = "green";
} else if( isNaN(statAvg) || stat1 < 50 || stat2 < 50 || stat3 < 50) {
    statValue6.innerHTML = `راسب بسبب ضعف في أحد الجوانب <i class="fas fa-exclamation-circle alert-icon"></i>`;
    blueBar1[0].style.backgroundColor = "red";
    blueBar1[1].style.backgroundColor = "red";
} else if (statAvg >= 75) {
    statValue6.innerHTML = `جيد جدًا <i class="fas fa-star star-icon"></i>`;
} else if (statAvg >= 60) {
    statValue6.innerHTML = `مقبول <i class="fas fa-thumbs-up thumbs-up-icon"></i>`;
    blueBar1[0].style.backgroundColor = "#eef140ff";
    blueBar1[1].style.backgroundColor = "#eef140ff";
} else if (statAvg >= 50) {
    statValue6.innerHTML = `ضعيف <i class="fas fa-meh meh-icon"></i>`;
    blueBar1[0].style.backgroundColor = "#f19340ff";
    blueBar1[1].style.backgroundColor = "#f19340ff";
}else {
    statValue6.innerHTML = `راسب <i class="fas fa-exclamation-circle alert-icon"></i>`;
    blueBar1[0].style.backgroundColor = "red";
    blueBar1[1].style.backgroundColor = "red";
}