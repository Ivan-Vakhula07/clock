function Clock() {
var now = new Date();
var hour = now.getHours();
var minute = now.getMinutes();
var second = now.getSeconds();

hour = hour < 10 ? "0" + hour : hour;
minute = minute < 10 ? "0" + minute : minute;
second = second < 10 ? "0" + second : second;

var time = hour + ":" + minute + ":" + second;

document.getElementById("clock").innerHTML = time;
}
function day() {
    var now = new Date();
    var day = now.getDate();
    var month = now.getMonth() + 1;
    var year = now.getFullYear();

    day = day < 10 ? "0" + day : day;
    month = month < 10 ? "0" + month : month;
    
    var date = day + "/" + month + "/" + year;
    document.getElementById("date").innerHTML = date;
}

setInterval(Clock, 1000);
Clock();

setInterval(day, 1000);
day();