let cookieBtn = document.getElementById("cookie");
const reset = document.getElementById("reset");
let counterDisplay = document.getElementById("counter");
let grandmotherBtn = document.getElementById("item-1");
let bakerBtn = document.getElementById("item-2");
let factoryBtn = document.getElementById("item-3");
cpsDisplay = document.getElementById("cps");
let cookieCount = Number(localStorage.getItem("cookieCount"));
let cookiesPerSecond = Number(localStorage.getItem("cookiesPerSecond"));
cpsDisplay.innerText = `${cookiesPerSecond}/S`;
counterDisplay.innerText = cookieCount;
cookieBtn.addEventListener("click", function(){
    cookieCount++;
    counterDisplay.innerText = cookieCount;
})
grandmotherBtn.addEventListener("click", function(){
  if(cookieCount >= 100) {
    cookieCount -=100;
     cookiesPerSecond = cookiesPerSecond +1;
  cpsDisplay.innerText = `${cookiesPerSecond}/S`
  } else {
    alert ("You can't afford that!")
  }
  cookiesPerSecond = cookiesPerSecond +1;
  cpsDisplay.innerText = `${cookiesPerSecond}/S`
  
})
bakerBtn.addEventListener("click", function(){
  if(cookieCount >= 500) {
    cookieCount -=500;
    cookiesPerSecond = cookiesPerSecond +10;
  cpsDisplay.innerText = `${cookiesPerSecond}/S`
  } else {
    alert ("You can't afford that!")
  }
})
factoryBtn.addEventListener("click", function(){
  if(cookieCount >= 5000) {
    cookieCount -= 5000;
    cookiesPerSecond = cookiesPerSecond +100;
  cpsDisplay.innerText = `${cookiesPerSecond}/S`
  } else {
    alert ("You can't afford that!")
  }
})
setInterval(function(){
    cookieCount = cookieCount + cookiesPerSecond;
    counterDisplay.innerText = cookieCount;
}, 1000)
saveGame();

reset.addEventListener("click", function(){
  cookieCount = 0;
  cookiesPerSecond = 0;
})

function saveGame() {
  localStorage.setItem("cookieCount", cookieCount);
  localStorage.setItem("cookiesPerScecond", cookiesPerSecond);
}