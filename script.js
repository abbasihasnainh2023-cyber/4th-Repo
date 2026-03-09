 
  
   
//    const clock = document.getquerySelector(".clock");

//    for(let i = 1; i <= 12; i++){

//    let num = document.createElement("div");
//    num.className = "number";
//    num.innerText = i; 
 
//   num.style.transform = `rotate(${i*30}deg)`;

//   clock.appendChild(num);

//   }  

const deg = 6 
const hr = document.querySelector("hr") 
const mn = document.querySelector("mn") 
const sc = document.querySelector("sc") 
 
 
function setClock(){
     const day = new Date(); 
     const hh =  day.getHours()  *30  
     const mn =  day.getMinutes()  * deg;
     const sc=  day.getSeconds()  * deg; 
      
     hr.style.transform = `rotateZ(${hh + mn/12}deg)` 
     mm.style.transform = `rotateZ(${mn}deg)` 
     sc.style.transform = `rotateZ(${ss}deg)`
     
} 
  
setClock(); 
 
setInterval(setClock,1000);
 

 
