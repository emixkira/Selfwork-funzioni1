function giocoDadi() {


    let numeroTiri = Number(prompt("Quanti tiri vuoi effettuare?"));


    let punteggioGiocatore1 = 0;

    let punteggioGiocatore2 = 0;



    for (let i = 1; i <= numeroTiri; i++) {


        let dado1 = Math.floor(Math.random() * 6) + 1;

        let dado2 = Math.floor(Math.random() * 6) + 1;



        punteggioGiocatore1 = punteggioGiocatore1 + dado1;

        punteggioGiocatore2 = punteggioGiocatore2 + dado2;


    }



    console.log("Il giocatore 1 ha totalizzato " + punteggioGiocatore1 + " punti");

    console.log("Il giocatore 2 ha totalizzato " + punteggioGiocatore2 + " punti");



    if (punteggioGiocatore1 > punteggioGiocatore2) {


        console.log("Ha vinto il giocatore 1");


    } else if (punteggioGiocatore2 > punteggioGiocatore1) {


        console.log("Ha vinto il giocatore 2");


    } else {


        console.log("Pareggio");


    }


}



// questa riga è FUORI dalla funzione
// serve per avviare il gioco

giocoDadi();