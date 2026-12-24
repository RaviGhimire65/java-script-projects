
const paidAmount = document.querySelector("#paid-amount");
const backBtn = document.querySelector("#back-btn");


paidAmount.innerText = localStorage.getItem("paidAmount") || "$0.00";

backBtn.addEventListener("click", () => {
  window.location.href = "../main/index.html";
});