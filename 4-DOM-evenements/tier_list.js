import { getNode, getNodes, forEach, on, delegateOn, swapNodes } from './dom.js';

//Au démarrage du script, préparer une constante tmplItem en clonant l'élément article.item contenu dans le template #item-template :
//const tmplItem = getNode('article.item', getNode('#item-template').content).cloneNode(true);

//1) À la soumission du formulaire #add-item-form, créer une nouvelle carte à partir du modèle tmplItem, lui donner le nom saisi par l'utilisateur et l'ajouter à la fin de #tier-s.
//Vérifier que le bouton Add et la touche Entrée dans le champ permettent tous deux de créer un élément.
const TIERS = ['S', 'A', 'B', 'C', 'D'];
const tmplItem = tmplClone('#item-template');

// Create
on('#add-item-form', 'submit', (form, event) => {
    event.preventDefault();
    const itemName = getNode('#item-name').value;
    getNode('#item-name').value = '';
    const tierS = getNode('[ data-tier="S"] .items');
    const clone = tmplItem.cloneNode(true);
    getNode('.item-name', clone).textContent = itemName;
    tierS.append(clone);
});

// Delete
delegateOn('#tiers', '[data-action="delete"]', 'click', (btnTrash) => {
    const card = btnTrash.closest('.item');
    if (confirm('Are you sure ?')) card.remove();
});

// Go down
delegateOn('#tiers', '[data-action="down"]', 'click', (btnDown) => {
    const card = btnDown.closest('.item')
    const tierActual = card.closest('.tier').dataset.tier;
    const tierTarget = TIERS[TIERS.findIndex(t => t == tierActual) + 1] ?? false;
    if (!tierTarget) return;
    card.remove();
    getNode(`[data-tier="${tierTarget}"] .items`).append(card);
});

// Go up
delegateOn('#tiers', '[data-action="up"]', 'click', (btnUp) => {
    const card = btnUp.closest('.item')
    const tierActual = card.closest('.tier').dataset.tier;
    const tierTarget = TIERS[TIERS.findIndex(t => t == tierActual) - 1] ?? false;
    if (!tierTarget) return;
    card.remove();
    getNode(`[data-tier="${tierTarget}"] .items`).append(card);
});

// Go prev
delegateOn('#tiers', '[data-action="previous"]', 'click', (btnPrev) => {
    const card = btnPrev.closest('.item')
    const cardPrevious = card.previousElementSibling ?? false;
    if (!cardPrevious) return;
    swapNodes(card, cardPrevious);
});

// Go next
delegateOn('#tiers', '[data-action="next"]', 'click', (btnNext) => {
    const card = btnNext.closest('.item')
    const cardNext = card.nextElementSibling ?? false;
    if (!cardNext) return;
    swapNodes(card, cardNext);
});