//gets all the of the drum elements 
const drums = document.querySelectorAll('.drum');
//get all the keyboard keys that will be used to play
const keyboardsKeys =  ["b","n","v","m","g","h","j","i","t"];

//add touch event to every drum elememt (touchscreen)
for(let i = 0; i < drums.length; i++){
drums[i].addEventListener("touchstart", () => play(drums[i]));
}

//play function
function play(drum){
    //gets the corresponding audio track for the drums
    const audio = document.getElementById(drum.dataset.note);
    //reset audio(allow the key to played even when there is one already playing)
    audio.currentTime = 0;
    //play the audio
    audio.play();
    //add the styles for the played drums
    drum.classList.add('drum-active');
    //remove the styles right after the 'hit' of the drum
    setTimeout(() => {
        //remove styles
        drum.classList.remove('drum-active');
    }, 50); 
}
    //Add a keydown event listener (play with keyboard)
    document.addEventListener('keydown', e => {
        //Allows the key to be pressed and held
        if(e.repeat) return;
        //Get the value of a keyboard key
        const key = e.key;
        //Get the array index of the key
        const keyIndex = keyboardsKeys.indexOf(key);
        //Play the drum according to the keys that is pressed
        if(keyIndex > -1) play(drums[keyIndex]);
});
