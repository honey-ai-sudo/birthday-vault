function startMission(){


document.getElementById("identityMessage").innerHTML =
"🔍 SCANNING IDENTITY...<br><br>Identity Confirmed.<br><br>Welcome, Dady.";


setTimeout(function(){

document.getElementById("room1").scrollIntoView({

behavior:"smooth"

});

},2000);


}




function checkCode(){


let code =
document.getElementById("birthdayCode").value;



if(code==="01"){


document.getElementById("codeMessage").innerHTML =

"🔓 ACCESS GRANTED<br><br>🎂 Birthday Code Unlocked<br>+1 Year Recovered";



document.getElementById("codeMessage").style.color="#00ff88";



setTimeout(function(){

document.getElementById("room2").scrollIntoView({

behavior:"smooth"

});

},1500);


}

else{


document.getElementById("codeMessage").innerHTML =

"❌ Incorrect Code. Try Again";


document.getElementById("codeMessage").style.color="#ff5555";


}


}




function wrongObject(){

document.getElementById("cakeMessage").innerHTML =
"❌ Not here... Keep searching!";

document.getElementById("cakeMessage").style.color="#ff5555";

}





function findCake(){

document.getElementById("cakeMessage").innerHTML =
"🎂 CAKE FOUND!<br><br>🔑 Golden Key Obtained<br><br>Room 3 Unlocked!";


document.getElementById("cakeMessage").style.color="#00ff88";



setTimeout(function(){

document.getElementById("room3").scrollIntoView({

behavior:"smooth"

});

},1500);


}

// =========================
// ROOM 3 - FAMILY MEMORY
// =========================

function showMemory(){

    document.getElementById("familyPhoto").style.display = "block";

    document.getElementById("puzzleMessage").innerHTML =
    "🧩 MEMORY RESTORED!<br><br>🔑 Golden Key Obtained<br><br>+1 Year Unlocked";

    document.getElementById("puzzleMessage").style.color = "#00ff88";

    setTimeout(function(){

        let room4 = document.getElementById("room4");

        if(room4){

            room4.scrollIntoView({
                behavior:"smooth"
            });

        }

    },2500);

}

// =========================
// ROOM 4 BALLOONS
// =========================

let word = "";

function popBalloon(balloon, letter){

if(balloon.classList.contains("popped")) return;

balloon.classList.add("popped");

balloon.innerHTML = letter;

word += letter;

document.getElementById("balloonWord").innerHTML = word;

if(word.length === 4){

document.getElementById("balloonMessage").innerHTML =
"🎉 Secret Word: <b>CAKE</b><br><br>🔑 Another Year Unlocked!";

document.getElementById("balloonMessage").style.color="#00ff88";

setTimeout(function(){

document.getElementById("room5").scrollIntoView({
behavior:"smooth"
});

},2000);

}

}

// =========================
// ROOM 5 - HIDDEN KEYS
// =========================

let keysFound = 0;

function findKey(key){

    if(key.classList.contains("found")) return;

    key.classList.add("found");

    keysFound++;

    document.getElementById("keyMessage").innerHTML =
    "🔑 Keys Found: " + keysFound + " / 5";

    document.getElementById("keyMessage").style.color = "#00ff88";

    if(keysFound === 5){

        document.getElementById("keyMessage").innerHTML =
"🎉 ALL FIVE KEYS FOUND!<br><br>🗝️ Another Year Unlocked!";

        document.getElementById("keyMessage").style.color = "#00ff88";

        setTimeout(function(){

            document.getElementById("wheel").scrollIntoView({
                behavior:"smooth"
            });

        },2500);

    }

}

// =========================
// ROOM 6 - LUCKY WHEEL
// =========================

const blessings = [

"💪 Good Health",

"❤️ Family Happiness",

"🌍 New Adventures",

"⭐ Success",

"🍀 Good Fortune",

"😊 Endless Joy",

"🙏 God's Blessings",

"🎉 A Wonderful Year Ahead"

];

function spinWheel(){

    let result = document.getElementById("wheelResult");

    result.innerHTML = "🎰 Spinning...";

    setTimeout(function(){

        let blessing =
        blessings[Math.floor(Math.random() * blessings.length)];

        result.innerHTML =
        blessing +
        "<br><br>🔓 FINAL VAULT UNLOCKED";

        setTimeout(function(){

            document.getElementById("finalVault").scrollIntoView({
                behavior:"smooth"
            });

        },2500);

    },1500);

}

// =========================
// FINAL VAULT
// =========================


function openVault(){

    document.getElementById("vaultStatus").innerHTML =
    "🔐 ACCESSING FINAL MEMORY...";


    setTimeout(function(){

        document.getElementById("vaultGlow")
.classList.add("vault-open-animation");


        document.getElementById("celebration").style.display="block";

        createConfetti();

        document.getElementById("vaultStatus").innerHTML =
        "✨ Vault Opened ✨";


        startSlideshow();


    },2000);


}





function startSlideshow(){


let photos=[

"images/memory.jpg",

"images/waterfront.jpg",

"images/night.jpg",

"images/selfie.jpg",

"images/travel.jpg",

"images/portrait.jpg"

];


let index=0;


let image=document.getElementById("memoryPhoto");


setInterval(function(){


index++;


if(index>=photos.length){

index=0;

}


image.src=photos[index];


},3000);



setTimeout(function(){


document.getElementById("finalMessage").innerHTML=

`
💌 One Final Secret...

<br><br>

Happy Birthday, Dady! 🎂

<br><br>

Congratulations on unlocking the Birthday Vault.

<br><br>

Thank you for your love, guidance, sacrifices, and all the memories you have given us.

<br><br>

May this new year bring you good health, happiness, success, and many more beautiful moments.

<br><br>

We love you very much.

<br><br>

❤️ Happy 56th Birthday ❤️

`;

},20000);


}

// =========================
// CONFETTI GENERATOR
// =========================

function createConfetti(){

    let container =
    document.getElementById("confetti-container");


    for(let i=0;i<80;i++){

        let piece =
        document.createElement("div");


        piece.className="confetti";


        piece.style.left =
        Math.random()*100 + "%";


        piece.style.animationDelay =
        Math.random()*3 + "s";


        piece.style.background =
        [
        "#d4af37",
        "#ffffff",
        "#00ff88",
        "#ff5555"
        ]
        [Math.floor(Math.random()*4)];


        container.appendChild(piece);

    }

}