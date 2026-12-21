const display=document.getElementById("display");
const boxs=document.querySelectorAll(".box");

boxs.forEach(function(box){
box.addEventListener("click",()=>{
    console.log('clicked');   
    const value=box.textContent;
    if(value ==="AC"){
       display.value="";
    }else if(value ==="=") {
      try{
       display.value=eval(display.value);
      }catch{
        display.value="Error";
      }
    }else{
      display.value +=value;
    }
      function evalute(){
    if(value ==="+"){
        
    }
}
})
});