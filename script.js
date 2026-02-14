const correctCode = "I Love You!";
const herName = "METANOIA...."

function checkCode(){
    const input = document.getElementById("codeInput").value;
    if(input === correctCode){
        const loginBox = document.getElementById("loginBox");
        const mainContent = document.getElementById("mainContent");

        if (loginBox && mainContent) {
            loginBox.style.display = "none";
            mainContent.style.display = "block";
        }
    
        typeText();
        startHearts();
    }else{
        alert("Wrong Code");
    }
}


const message = "You Are The Only Owner Of My Heart, " + herName;
let i = 0;

function typeText(){
    if(i < message.length){
        document.getElementById("typedText").innerHTML += message.charAt(i);
        i++;
        setTimeout(typeText, 60);
    }
}

const surpriseMessage = [
        "You Are My Favorite Part Of Everyday.",
        "My Heart Is Happiest When I'm With YOU.",
        "You Make Everything Brighter Just By Being Here.",
        "You Are The Only Love Of My Life.",
        "Being With You Feels Like Home.",
        "I Fall For You More Every Single Day.",
        "You Turn My Ordinary Days Into Infinite Loops Of Love.",
        "I Love You More Than Anything Else."
    ];

    let surpriseIndex = 0;
    let surpriseInterval = null;
    

function surprise(){
    const surpriseElement = document.getElementById("surpriseText");
    if(!surpriseElement) return;

    const showMessage = () =>{
        surpriseElement.classList.remove("fade-in");
        surpriseElement.classList.add("fade-out");

        setTimeout(() => {
            surpriseElement.innerText = surpriseMessage[surpriseIndex];
            surpriseIndex++;
            if(surpriseIndex >= surpriseMessage.length){
                surpriseIndex = 0;
            }
            if(!surpriseInterval){
                surpriseInterval = setInterval(() => {
                    surpriseElement.innerText = surpriseMessage[surpriseIndex];
                    surpriseIndex++;
                    
                },3000);
            }

            surpriseElement.classList.remove("fade-out");
            void surpriseElement.offsetWidth;
            surpriseElement.classList.add("fade-in");
        }, 600);
    }

    showMessage();
    
    if(!surpriseInterval){
        surpriseInterval = setInterval(showMessage, 3000);
    }
    

}

function playMusic(){
    const music = document.getElementById("bgMusic");
    music.play();
}

function startHearts() {
    setInterval(() => {
        const heart = document.createElement("div");
        heart.innerText = "❤";
        heart.style.position = "fixed";
        heart.style.bottom = "0px";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = Math.random() * 20 + 10 + "px";
        heart.style.animation = "float 5s linear forwards";
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 5000);
    }, 300);
}