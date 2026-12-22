let span = document.getElementById("word");
let words = [
    "I want to beacome AI/ML Engineer 😇","Righteousness In Your Heart 💜", "Bravery in Your soul 🫵"
];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function word_Slider(){
    let letters = Array.from(words[wordIndex]);
    charIndex += isDeleting ? -1 : 1;
    span.textContent = letters.slice(0,charIndex).join("");
    let delay = isDeleting ? 50 : 200;
    if(!isDeleting && charIndex === letters.length){
        isDeleting = true;
        delay = 2000;
    }
    else if(isDeleting && charIndex === 0){
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 2000;
    }
    setTimeout(word_Slider,delay);
}
 word_Slider();
