const checknotify= document.getElementById("check-notification");
const checkposture=document.getElementById("check-posture");
const checkgoal=document.getElementById("check-goal");
const checkessentials=document.getElementById("check-essentials");
const readinesspreparedscorecore= document.getElementById("preparedscore");
const getStartedbutton = document.getElementById("get-started-btn");
const readysound = new Audio("Assests/popup-sound-modal.mp3");

function updatepercentage() {
    let count = 0;
 if(checknotify.checked === true){
    count = count + 1;
 }
    if(checkposture.checked === true){
        count = count + 1;
    }

    if(checkgoal.checked === true){
        count = count + 1; 
    }
    if(checkessentials.checked === true){
        count = count + 1; 
    }

      let percent = count * 25;
   readinesspreparedscorecore.textContent = percent + "% Ready";

    if(percent===100){
       readinesspreparedscorecore.classList.add("ready");
           getStartedbutton.classList.add("show");
            readysound.currentTime = 0; // built-in state

    readysound.play();
    readinesspreparedscorecore.textContent= "You are 100% ready";

    }else{
       readinesspreparedscorecore.classList.remove("ready");
           getStartedbutton.classList.remove("show");


    }
    
}

window.addEventListener("pageshow",function(){
    checknotify.checked=false;
    checkposture.checked =false;
    checkgoal.checked =false;
    checkessentials.checked =false;

    updatepercentage(); // Resets text to "0% Ready", removes green & hides button!
});
/* .checked*/
checknotify.addEventListener("click", updatepercentage);
checkposture.addEventListener("click", updatepercentage);
checkgoal.addEventListener("click",updatepercentage);
checkessentials.addEventListener("click", updatepercentage);
 