const billInput = document.querySelector("#bill");
const tipButtons = document.querySelectorAll(".tip-jar");
const customBtn = document.querySelector(".custom");
const peopleInput = document.querySelector(".people");
const totalTip = document.querySelector(".tip-amt");
const totalBill = document.querySelector(".total-bill");
const calculate = document.querySelector(".calculate");
const reset = document.querySelector(".reset-btn");
let tip=0;
tipButtons.forEach((buttons)=>{
    buttons.addEventListener("click",()=>{
      tip=parseFloat(buttons.innerText);
     console.log("tip is ",tip);
    });
});
customBtn.addEventListener("input",()=>{
    const customValue=Number(customBtn.value);
    if(customValue>=0){
       tip=customValue;
    }
});

calculate.addEventListener("click",()=>{
    const bill=Number(billInput.value);
    const people=Number(peopleInput.value)||1;
    if(bill>0){
       const tipAmt=(tip/100)*bill;
       const perPerson=(bill +tipAmt)/people;
    totalTip.value="$"+tipAmt;
    totalBill.value="$"+perPerson;
    }else{
        alert("enter valid bill or tip");
    }
});
reset.addEventListener("click",()=>{
    billInput.value="";
    peopleInput.value="";
    totalTip.value="";
    totalBill.value="";
})
const payment=document.querySelectorAll(".payment");

payment.forEach((button) => {
  button.addEventListener("click", () => {
    localStorage.setItem("paidAmount", totalBill.value || "$0.00");
    window.location.href = "../payment/payment.html";
  });
});