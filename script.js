const Espressobtn=document.getElementById("Espresso");
const Shortbreakbtn=document.getElementById("Shortbreak");
const Longbreakbtn=document.getElementById("Longbreak");
const Startbtn=document.getElementById("Start");
const Timerbtn=document.getElementById("Timer");
const restartbtn=document.getElementById("restartsvg");
const settingbtn=document.getElementById("setting-modalandwork");
const closebtn=document.getElementById("setting-svg");
const savebtn= document.getElementById("save-btn");
const closeBottomBtn=document.getElementById("close-btn") ;
const settingbar=document.getElementById("Setting-bar") ;
const navGeneral =document.getElementById("nav-general");
const navTimers=document.getElementById("nav-timers");
const navSounds=document.getElementById("nav-sounds");
const navAccounts=document.getElementById("nav-accounts");
const generalBox=document.getElementById("bar-right-content");
const timersBox=document.getElementById("bar-right-timers");
const soundsBox=document.getElementById("bar-right-sounds");
const accountsBox=document.getElementById("bar-right-accounts");
const alarmsound= new Audio("Assests/popup-sound-modal.mp3") ; 
const soundtoggle =document.getElementById("soundtoggle") ;
const soundstatus=document.getElementById("soundsetting");
const espressoinput=document.getElementById("espresso-input");
const shortinput=document.getElementById("short-input");
const longinput=document.getElementById("long-input");
const themeSelect=document.getElementById("theme");
const fullscreen=document.getElementById("fullscreen");
const resetSettingbutton = document.getElementById("Reset-button");
const taskinput = document.getElementById("taskinput");
const taskpriority = document.getElementById("taskpriority");
const addTaskbutton = document.getElementById("add-ask-button");
const tasklist = document.getElementById("tasklist");
const cleartasksbutton = document.getElementById("clear-tasks-btn");
const greedySortbutton = document.getElementById("greedy-button");
 
 let timeleft = 60*60;
 let timerid=null;
 let currenttime=60;




function showtime(){

let minutes = Math.floor(timeleft/60);
let seconds= timeleft % 60;

 if(minutes< 10) {
    minutes="0"+ minutes;
  }
  if (seconds<10) {
    seconds="0"+seconds;
  }

  Timerbtn.textContent=minutes+":"+seconds;

}

function choosetime(minutes){
currenttime = minutes;
    clearInterval(timerid);
    timerid=null;
    timeleft=minutes*60;
    showtime();
}

function toggleTimer() {

    if(timerid===null){

        
        if(timeleft === 0){
            return;
        }
        timerid=setInterval(function(){
            timeleft=timeleft -1;
            showtime();

            
            if(timeleft ===0){
                clearInterval(timerid);
                timerid=null;
                Startbtn.textContent= "Start";
                alert("time is up");
            }
        }, 1000);
        Startbtn.textContent="Pause";

    }else {
       
       
        clearInterval(timerid);
     timerid= null;
        Startbtn.textContent="Start";
    }
     if (soundtoggle.checked === true) {
        alarmsound.currentTime = 0;
        alarmsound.play();
}
}

/* .checked*/
soundtoggle.addEventListener("change",function(){
    if(soundtoggle.checked === true){
        soundstatus.textContent = "ON";
    }else{
        soundstatus.textContent = "OFF";
    }
});

/* Timer setting*/
let espressomins=60;
let shortbreakmins= 45;
let longbreakmins= 25;
let currentmode="espresso";  //state

Espressobtn.addEventListener("click",function(){
    currentmode="espresso";
    choosetime(espressomins);
});

Shortbreakbtn.addEventListener("click",function(){
    currentmode="short";
    choosetime(shortbreakmins);
});

Longbreakbtn.addEventListener("click",function(){
    currentmode="long";
    choosetime(longbreakmins);
});


//Number is a built in js for converting text to numbers .

savebtn.addEventListener("click",function() {
    if
    (Number(espressoinput.value)>0) {
        espressomins=Number(espressoinput.value);
    }if(Number(shortinput.value)>0) {
        shortbreakmins=Number(shortinput.value);
    }if(Number(longinput.value)>0) {
        longbreakmins=Number(longinput.value);
    }if(currentmode==="espresso") {
        choosetime(espressomins);
    }else if(currentmode=== "short") {
        choosetime(shortbreakmins);
    }else if(currentmode==="long"){
        choosetime(longbreakmins);
    }
    document.body.classList.remove("winter-mountain","brown-coffee","blossom");
document.body.classList.add(themeSelect.value);


    settingbar.classList.remove("active");
});

//*teacher*//
/*reset*/


resetSettingbutton.addEventListener("click", function(){
    
espressomins=60;
shortbreakmins=45;
longbreakmins =25;


    if(currentmode==="espresso"){

        choosetime(espressomins);

    }else if (currentmode==="short"){

        choosetime(shortbreakmins);

    }else if (currentmode==="long"){
        choosetime(longbreakmins);
    }
/*reset wallpaper*/


    document.body.classList.remove("winter-mountain","brown-coffee","blossom");
themeSelect= 0;

    soundtoggle.checked = true;
    soundstatus.textContent = "ON";
});










function switchTab(activeNav,activeBox) {
    navGeneral.classList.remove("active");
    navTimers.classList.remove("active");
    navSounds.classList.remove("active");
    navAccounts.classList.remove("active");
    generalBox.classList.remove("active");
    timersBox.classList.remove("active");
    soundsBox.classList.remove("active");
    accountsBox.classList.remove("active");

    activeNav.classList.add("active");
    activeBox.classList.add("active");
}

/* TASKS */

let tasks = [];

function updatingtasks() {
    tasklist.innerHTML = "";

    if (tasks.length === 0) {
        tasklist.innerHTML = '<p class="emptymsg">No tasks yet. Add one below!</p>';
        return;
    }

    for (let i = 0; i < tasks.length; i++) {
        let task = tasks[i];

        let item = document.createElement("div");
        item.className = "task-item";

        // Left: checkbox + task text
        let left = document.createElement("div");
        left.className = "task-left";

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        checkbox.addEventListener("change", function () {
            task.done = checkbox.checked;
           updatingtasks();
        });

        let title = document.createElement("span");
        title.className = "task-title";
        if (task.done === true) {
            title.classList.add("done");
        }
        title.textContent = task.title;

        left.appendChild(checkbox);
        left.appendChild(title);

        
        let right = document.createElement("div");
        right.className = "task-right";

        let badge = document.createElement("span");
        badge.className = "priority-badge " + task.priority;
        badge.textContent = task.priority;

        let delBtn = document.createElement("button");
        delBtn.className = "delete-task-btn";
        delBtn.textContent = "×";
        delBtn.addEventListener("click", function () {
            tasks.splice(i, 1);
            renderTasks();
        });

        right.appendChild(badge);
        right.appendChild(delBtn);

        item.appendChild(left);
        item.appendChild(right);
        tasklist.appendChild(item);
    }
}




fullscreen.addEventListener("click",function(){
    if(document.fullscreenElement===null){
        document.documentElement.requestFullscreen(); 
    }else {
        document.exitFullscreen();
    }
});

Startbtn.addEventListener("click",toggleTimer);

restartbtn.addEventListener("click",function(){
  restartbtn.classList.toggle("rotate");
   choosetime(currenttime);
})
settingbtn.addEventListener("click",function(){
    settingbar.classList.add("active");
});


closebtn.addEventListener("click",function(){
    settingbar.classList.remove("active");
});


closeBottomBtn.addEventListener("click",function(){
    settingbar.classList.remove("active");
});
settingbtn.addEventListener("click",function(){
    settingbar.classList.add("active");
});

closebtn.addEventListener("click",function(){
    settingbar.classList.remove("active");
});

closeBottomBtn.addEventListener("click",function(){
    settingbar.classList.remove("active");
});

navGeneral.addEventListener("click",function(){
    switchTab(navGeneral,generalBox);
});

navTimers.addEventListener("click", function(){
    switchTab(navTimers,timersBox);
});

navSounds.addEventListener("click", function(){
    switchTab(navSounds,soundsBox);
});

navAccounts.addEventListener("click",function(){
    switchTab(navAccounts,accountsBox);
});

showtime();





