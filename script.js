const btns=document.querySelectorAll(".order");

btns.forEach(btn=>{

btn.onclick=function(e){

e.preventDefault();

alert("Thanks for choosing Foodie's Restaurant!");

}

});