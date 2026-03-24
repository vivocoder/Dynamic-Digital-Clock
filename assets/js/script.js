const body = document.querySelector("body");
const icons = document.querySelector(".icons");

icons.addEventListener("click", ()=>{
    body.classList.toggle("dark")
});


setInterval(()=>{
    let date = new Date();
    let hour =date.getHours(),
    min = date.getMinutes(),

    sec = date.getSeconds();


    let dateStore;

    dateStore = hour < 12 ? "AM" : "PM";

    hour = hour > 12 ? hour - 12 :hour;

    hour = hour === 0 ? hour = 12 : hour;


    hour = hour < 10 ? "0" + hour : hour;

    min =  min < 10 ? "0" + min : min;

    sec = sec < 10 ? "0" + sec : sec;


    document.querySelector(".hour-num").innerText = hour;
    document.querySelector(".min-num").innerText = min;
    document.querySelector(".sec-num").innerText = sec



},1000)

