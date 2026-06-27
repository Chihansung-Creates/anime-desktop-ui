function updateClock(){

    const now = new Date();

    const hours = now.getHours();
    let minutes = now.getMinutes();

    if(minutes < 10){
        minutes = "0" + minutes;
    }

    document.getElementById("clock").innerText =
        hours + ":" + minutes;
}
updateClock();
setInterval(updateClock,1000);


const today = new Date();

const monthNames = ["january","february","march","april",
                    "may","june","july","august","september",
                    "october","november","december"];


document.getElementById("month").innerText = monthNames[today.getMonth()];

const year = today.getFullYear();
const month = today.getMonth();


const daysInMonth = new Date(year,month+1, 0).getDate()

let daysHTML = "";

for(let i = 1; i<=daysInMonth; i++){
    daysHTML += `<div>${i}</div>`
}

document.getElementById("days").innerHTML = daysHTML;
