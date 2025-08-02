let homescore=0;
let guestscore=0;
function one_h(){
    homescore+=1;
    document.getElementById("ctr1").innerText=homescore;
    updateHighlight();
   
}
function two_h(){
    homescore+=2;
    document.getElementById("ctr1").innerText=homescore;
    updateHighlight();
}
function three_h(){
    homescore+=3;
    document.getElementById("ctr1").innerText=homescore;
    updateHighlight();
}
function one_g(){
     guestscore+=1;
    document.getElementById("ctr2").innerText=guestscore;
    updateHighlight();
}
function two_g(){
     guestscore+=2;
    document.getElementById("ctr2").innerText=guestscore;
    updateHighlight();
}
function three_g(){
     guestscore+=3;
    document.getElementById("ctr2").innerText=guestscore;
    updateHighlight();
}
function reset(){
    guestscore=0;
    homescore=0;
    document.getElementById("ctr1").innerText=homescore;
    document.getElementById("ctr2").innerText=guestscore;
    updateHighlight();

}

function updateHighlight(){
    const homeBG=document.getElementById("homebg");
    const guestBG=document.getElementById("guestbg");

    if(homescore>guestscore)
    {
        homeBG.classList.add("highlight");
        guestBG.classList.remove("highlight");
    }
    else if(guestscore>homescore)
    {
        homeBG.classList.remove("highlight");
        guestBG.classList.add("highlight");
    }
    else
    {
        homeBG.classList.remove("highlight");
        guestBG.classList.remove("highlight");
    }
}