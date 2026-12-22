const hoursEl=document.querySelector("#hours");
const minutesEl=document.querySelector("#minutes");
const secondsEl=document.querySelector("#seconds");
const AmPmEl=document.querySelector("#AM-PM");

function updateClock() {
  const now=new Date();
   let hours=now.getHours();
   let minutes=now.getMinutes();
   let seconds=now.getSeconds();
   let ampm="AM";
   if(hours>=12){
    ampm="PM";
   }
   hours=hours%12||12;
   if(hours <10){
    hours="0"+hours;
   }
    if(minutes <10){
    minutes="0"+minutes;
   }
    if(seconds <10){
    seconds="0"+seconds;
   }
   hoursEl.textContent=hours;
   minutesEl.textContent=minutes;
   secondsEl.textContent=seconds;
   AmPmEl.textContent=ampm;

}
updateClock();
setInterval(updateClock,1000);