let train = document.getElementById("train")
let pos=0;
let move;

document.getElementById("start").addEventListener("click",function(){
    move = setInterval(()=>{  // interval again and aiagin
        if(pos>=window.innerWidth -200){
            pos=0; // reset
        }
        pos+=10;
        train.style.left = pos + "px";
    },100);
});
document.getElementById("stop").addEventListener("click",function(){
    clearInterval(move); // stop 
    move = null;

});    

