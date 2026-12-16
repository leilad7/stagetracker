import { charger, sauvegarder } from "./persistence.js";
import {prochainId, creerCandidature, ajouter, changerStatut,
    compterParStatut, aRelancer, resume, supprimer
} from "./candidatures.js";
import { chercherEntreprise } from "./api.js";

let liste= await charger();
console.log("affichage avant l'ajout :")
console.log(liste);
console.log("affichage après l'ajout: ")
let date = new Date("2026-12-16");
let c2=creerCandidature(prochainId(liste), "bpi", date,"a_contacter" );
ajouter(liste,c2 );
console.log(liste);
await sauvegarder(liste);