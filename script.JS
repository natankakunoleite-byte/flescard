function flipCard(card){

    if(card.classList.contains("flipped")){
        return;
    }

    card.classList.add("flipped");

    card.timer = setTimeout(function(){
        card.classList.remove("flipped");
    },10000);
}

function unflipCard(card){
    clearTimeout(card.timer);
    card.classList.remove("flipped");
}
