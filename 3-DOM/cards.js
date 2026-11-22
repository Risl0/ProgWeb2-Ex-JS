// import { shuffle } from '../utils/array.js';

const deckE1 = document.querySelector('.deck');

// 1) Écrire une fonction clearSelection qui sélectionne toutes les cartes du paquet d'origine avec querySelectorAll, les parcourt et retire la classe selected de chacune avec classList.
function clearSelection() {
    const cards = deckE1.querySelectorAll('playing-card')

    cards.forEach(card => {
        card.classList.remove('selected')

    });
}

window.clearSelection = clearSelection;

//2) Programmer les six boutons ci-dessous. Pour chaque bouton :

//Sélectionner le bouton avec querySelector et lui associer un écouteur de l'événement click avec addEventListener.
//Lors du clic, appeler clearSelection pour retirer la sélection précédente.
//Sélectionner les cartes demandées, puis leur ajouter la classe selected avec classList.

// Utiliser querySelector lorsqu'une seule carte est attendue, et querySelectorAll pour une collection de cartes. Pour chaque bouton, la sélection des cartes doit reposer sur un seul sélecteur CSS : ne pas filtrer les cartes en JavaScript.

// A) Ace of spades(select - ace - spade) : sélectionner l'as de pique par son identifiant.
const btnA = document.querySelector('#select-ace-spade')

btnA.addEventListener('click', () => {
    clearSelection()
    const card = deckE1.querySelector('#SPADE-ACE')
    card.classList.add('selected')
})

// B) Hearts(select - hearts) : sélectionner toutes les cartes de cœur par leur classe.
const btnB = document.querySelector('#select-hearts')

btnB.addEventListener('click', () => {
    clearSelection()
    const cards = deckE1.querySelectorAll('.heart')
    cards.forEach(card => {
        card.classList.add('selected')
    })
})

// C) Red cards(select - red) : sélectionner les cœurs et les carreaux.Chercher comment exprimer un OU entre deux sélecteurs CSS.
const btnC = document.querySelector('#select-red')

btnC.addEventListener('click', () => {
    clearSelection()
    const cards = deckE1.querySelectorAll('.heart, .diamond')
    cards.forEach(card => {
        card.classList.add('selected')
    })
})

// D) Face cards(select - face - cards) : sélectionner les valets, dames et rois à l'aide de l'attribut data - face - card.
const btnD = document.querySelector('#select-face-cards')

btnD.addEventListener('click', () => {
    clearSelection()
    const cards = deckE1.querySelectorAll('[data-face-card]')
    cards.forEach(card => {
        card.classList.add('selected')
    })
})

//  E) Red face cards(select - red - face - cards) : sélectionner uniquement les figures de cœur ou de carreau, en combinant classes et attribut.
const btnE = document.querySelector('#select-red-face-cards')

btnE.addEventListener('click', () => {
    clearSelection()
    const cards = deckE1.querySelectorAll('.heart[data-face-card], .diamond[data-face-card]')
    cards.forEach(card => {
        card.classList.add('selected')
    })
})

//  F) All except spades(select - not - spades) : sélectionner toutes les cartes qui ne sont pas des piques à l'aide de la pseudo-classe :not(). Veiller à sélectionner les cartes elles-mêmes, pas leurs éléments enfants.
const btnF = document.querySelector('#select-not-spades')

btnF.addEventListener('click', () => {
    clearSelection()
    const cards = deckE1.querySelectorAll('playing-card:not(.spade)')
    cards.forEach(card => {
        card.classList.add('selected')
    })
})

// 3) Tester les boutons dans différents ordres.Chaque clic doit remplacer la sélection précédente, et non la compléter.Vérifier que les boutons A à F sélectionnent respectivement 1, 13, 26, 12, 6 et 39 cartes.
document.querySelectorAll('.selected').length


//Le bouton Draw a hand (draw-hand) et le conteneur vide #hand sont déjà présents dans le HTML. Nous allons y afficher cinq cartes aléatoires, sans déplacer ni modifier celles du paquet d'origine.

// 4) Au démarrage du script, récupérer les 52 éléments <playing-card> du paquet d'origine et les convertir en un tableau nommé deck. Cette récupération doit être effectuée une seule et unique fois, avant les clics sur les boutons. L'opérateur de décomposition ... permet de convertir la collection retournée par querySelectorAll en tableau.

const deck = [...deckE1.querySelectorAll('playing-card')]
console.log(deck.length)

// 5) Reprendre la fonction shuffleInPlace du TP sur les tableaux. Associer un écouteur de l'événement click au bouton Draw a hand. À chaque clic :

function shuffleInPlace(cards) {
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = cards[i];
        cards[i] = cards[j];
        cards[j] = temp;
    }
}

const btnDraw = document.querySelector('#draw-hand')
const handE1 = document.querySelector('#hand')

btnDraw.addEventListener('click', () => {
    //1. Créer une copie du tableau deck, puis mélanger cette copie avec shuffleInPlace.

    const copydeck = [...deck]

    shuffleInPlace(copydeck)
    //2. Prendre les cinq premiers éléments du tableau mélangé.
    const element5 = copydeck.slice(0, 5)

    //5. Stocker les cinq clones dans un tableau nommé handCards.
    const handcards = element5.map(card => {
        //3. Cloner chacune de ces cartes avec cloneNode(true) pour copier également ses éléments enfants.

        const clone = card.cloneNode(true)
        //4. Retirer l'attribut id du clone avec removeAttribute pour ne pas créer d'identifiants en double, puis retirer sa classe selected.
        clone.removeAttribute('id')
        clone.classList.remove('selected')
        return clone
    })
    //6. Remplacer le contenu du conteneur #hand en une seule opération avec replaceChildren(...handCards).
    handE1.replaceChildren(...handcards)
})

// 6) Tirer plusieurs mains et vérifier que chaque tirage remplace les cinq cartes précédentes.Tester aussi les boutons A à F après un tirage: ils doivent toujours sélectionner uniquement les cartes du paquet d'origine, jamais celles de la main.

//oui