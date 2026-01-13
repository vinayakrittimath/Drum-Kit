var number = document.querySelectorAll(".drum").length;
for(let i = 0; i<number; i++)
{
document.querySelectorAll(".drum")[i].addEventListener("click" , function(){
   
    
// If you don't want to mess with HTML elements:

var buttonInnerHTML = this.innerHTML;

makesound(buttonInnerHTML);
});
}


 document.addEventListener("keypress" , function(event){
  makesound(event.key);
 });

function makesound(key){

switch(key){
    case "w":
        var audio = new Audio("sounds/tom-1.mp3");
        audio.play();
        break;
    case "a":
        var audio = new Audio("sounds/tom-2.mp3");
        audio.play();
     case "s":
        var audio = new Audio("sounds/tom-3.mp3");
        audio.play();
      case "d":
        var audio = new Audio("sounds/tom-4.mp3");
        audio.play();
      case "j":
        var audio = new Audio("sounds/snare.mp3");
        audio.play();
         case "k":
        var audio = new Audio("sounds/crash.mp3");
        audio.play();
         case "l":
        var audio = new Audio("sounds/kick-bass.mp3");
        audio.play();
        default:console.log(buttonInnerHTML);

}

}

// document.addEventListener("keypress" , function(event) {
// console.log(event);
// });


//first step
// var audio = new Audio("sounds/tom-1.mp3");
// audio.play();

//second step
// console.log(this);


//third step
//this.style.color="yellow";