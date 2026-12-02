// Modèles réels : versions précisées et prix indicatifs d’occasion en euros.
// Sources consultées le 1er décembre 2026 ; liens présents sur les cartes.
const voitures = [
  {
    "id": 1,
    "nom": "Cadillac Escalade ESV",
    "categorie": "SUV",
    "prix": 117384,
    "annee": 2023,
    "energie": "Essence",
    "boite": "Automatique 10 rapports",
    "moteur": "V8 6.2 L",
    "puissance": "≈ 426 ch",
    "description": "Le grand SUV américain, en version longue ESV.",
    "auteur": "Kevauto",
    "licence": "CC BY-SA 4.0",
    "source": "https://www.autouncle.fr/fr/voitures-occasion/Cadillac/Escalade",
    "precision": "Référence import : homologation et frais supplémentaires non inclus.",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/2021_Cadillac_Escalade_ESV%2C_front_6.2.21.jpg/960px-2021_Cadillac_Escalade_ESV%2C_front_6.2.21.jpg",
    "sourcePhoto": "https://commons.wikimedia.org/wiki/File:2021_Cadillac_Escalade_ESV%2C_front_6.2.21.jpg",
    "prixAffiche": "117 384",
    "urlLicence": "https://creativecommons.org/licenses/by-sa/4.0/",
    "page": "fiche.html#voiture-1",
    "photoGrande": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/2021_Cadillac_Escalade_ESV%2C_front_6.2.21.jpg/1280px-2021_Cadillac_Escalade_ESV%2C_front_6.2.21.jpg"
  },
  {
    "id": 2,
    "nom": "Lamborghini Urus S",
    "categorie": "SUV",
    "prix": 275000,
    "annee": 2023,
    "energie": "Essence",
    "boite": "Automatique 8 rapports",
    "moteur": "V8 4.0 L biturbo",
    "puissance": "666 ch",
    "description": "Le caractère Lamborghini dans un SUV à transmission intégrale.",
    "auteur": "Alexandre Prevot",
    "licence": "CC BY-SA 4.0",
    "source": "https://www.autoscout24.fr/lst/lamborghini/urus/re_2023",
    "precision": "Prix de référence pour un Urus S de 2023.",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Lamborghini_Urus_S_-_55161193732.jpg/960px-Lamborghini_Urus_S_-_55161193732.jpg",
    "sourcePhoto": "https://commons.wikimedia.org/wiki/File:Lamborghini_Urus_S_-_55161193732.jpg",
    "prixAffiche": "275 000",
    "urlLicence": "https://creativecommons.org/licenses/by-sa/4.0/",
    "page": "fiche.html#voiture-2",
    "photoGrande": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Lamborghini_Urus_S_-_55161193732.jpg/1280px-Lamborghini_Urus_S_-_55161193732.jpg"
  },
  {
    "id": 3,
    "nom": "Audi RS6 Avant Performance",
    "categorie": "Break sportif",
    "prix": 139900,
    "annee": 2024,
    "energie": "Essence",
    "boite": "Tiptronic 8 rapports",
    "moteur": "V8 4.0 L biturbo",
    "puissance": "630 ch",
    "description": "La sportivité RS et la polyvalence d’un break quattro.",
    "auteur": "Alexander Migl",
    "licence": "CC BY-SA 4.0",
    "source": "https://www.segond-automobiles.com/vehicules/audi/rs6/3649-audi-rs6-avant-rs6-avant-v8-4-0-tfsi-630-tiptronic-8-quattro/",
    "precision": "Prix d’une annonce de référence, véhicule vendu.",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Audi_RS6_Avant_C8_1X7A0305.jpg/960px-Audi_RS6_Avant_C8_1X7A0305.jpg",
    "sourcePhoto": "https://commons.wikimedia.org/wiki/File:Audi_RS6_Avant_C8_1X7A0305.jpg",
    "prixAffiche": "139 900",
    "urlLicence": "https://creativecommons.org/licenses/by-sa/4.0/",
    "page": "fiche.html#voiture-3",
    "photoGrande": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Audi_RS6_Avant_C8_1X7A0305.jpg/1280px-Audi_RS6_Avant_C8_1X7A0305.jpg"
  },
  {
    "id": 4,
    "nom": "Mercedes-Benz CLS 63 AMG S",
    "categorie": "Berline",
    "prix": 59900,
    "annee": 2017,
    "energie": "Essence",
    "boite": "AMG MCT 7 rapports",
    "moteur": "V8 5.5 L biturbo",
    "puissance": "585 ch",
    "description": "Une berline quatre portes à la silhouette de coupé, avec transmission 4MATIC.",
    "auteur": "Charles",
    "licence": "CC0",
    "source": "https://www.gaillardauto.com/voiture/occasion-allemagne/mercedes/cls-63-amg/cls-63-amgvatunfallfrei2-hand-30193016/",
    "precision": "Prix de référence avant frais éventuels d’importation.",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Mercedes-Benz_CLS_63_S_AMG_Coup%C3%A9_%28C218%2C_2017%29_%2854870126725%29.jpg/960px-Mercedes-Benz_CLS_63_S_AMG_Coup%C3%A9_%28C218%2C_2017%29_%2854870126725%29.jpg",
    "sourcePhoto": "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_CLS_63_S_AMG_Coup%C3%A9_%28C218%2C_2017%29_%2854870126725%29.jpg",
    "prixAffiche": "59 900",
    "urlLicence": "https://creativecommons.org/publicdomain/zero/1.0/",
    "page": "fiche.html#voiture-4",
    "photoGrande": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Mercedes-Benz_CLS_63_S_AMG_Coup%C3%A9_%28C218%2C_2017%29_%2854870126725%29.jpg/1280px-Mercedes-Benz_CLS_63_S_AMG_Coup%C3%A9_%28C218%2C_2017%29_%2854870126725%29.jpg"
  },
  {
    "id": 5,
    "nom": "Chevrolet Camaro Cabriolet V8",
    "categorie": "Cabriolet",
    "prix": 56990,
    "annee": 2019,
    "energie": "Essence",
    "boite": "Automatique 8 rapports",
    "moteur": "V8 6.2 L",
    "puissance": "453 ch",
    "description": "Le V8 américain et le plaisir de rouler à ciel ouvert.",
    "auteur": "Rutger van der Maar",
    "licence": "CC BY 2.0",
    "source": "https://www.lacentrale.fr/auto-occasion-annonce-87103566523.html",
    "precision": "Référence hors carte grise et frais de mise à la route.",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/2019_Chevrolet_Camaro_Convertible_SS_6.2_V8_%2851702331118%29.jpg/960px-2019_Chevrolet_Camaro_Convertible_SS_6.2_V8_%2851702331118%29.jpg",
    "sourcePhoto": "https://commons.wikimedia.org/wiki/File:2019_Chevrolet_Camaro_Convertible_SS_6.2_V8_%2851702331118%29.jpg",
    "prixAffiche": "56 990",
    "urlLicence": "https://creativecommons.org/licenses/by/2.0/",
    "page": "fiche.html#voiture-5",
    "photoGrande": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/2019_Chevrolet_Camaro_Convertible_SS_6.2_V8_%2851702331118%29.jpg/1280px-2019_Chevrolet_Camaro_Convertible_SS_6.2_V8_%2851702331118%29.jpg"
  },
  {
    "id": 6,
    "nom": "Porsche 718 Boxster PDK",
    "categorie": "Cabriolet",
    "prix": 59900,
    "annee": 2019,
    "energie": "Essence",
    "boite": "PDK 7 rapports",
    "moteur": "4 cylindres à plat 2.0 L turbo",
    "puissance": "300 ch",
    "description": "Un roadster deux places à moteur central et boîte PDK.",
    "auteur": "Alexander Migl",
    "licence": "CC BY-SA 4.0",
    "source": "https://mistral-motors.com/products/porsche-718-boxster-300-ch-pdk",
    "precision": "Prix de référence d’un Boxster 300 ch PDK de 2019.",
    "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Porsche_718_Boxster_1X7A1677.jpg/960px-Porsche_718_Boxster_1X7A1677.jpg",
    "sourcePhoto": "https://commons.wikimedia.org/wiki/File:Porsche_718_Boxster_1X7A1677.jpg",
    "prixAffiche": "59 900",
    "urlLicence": "https://creativecommons.org/licenses/by-sa/4.0/",
    "page": "fiche.html#voiture-6",
    "photoGrande": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Porsche_718_Boxster_1X7A1677.jpg/1280px-Porsche_718_Boxster_1X7A1677.jpg"
  }
];

// Même fichier JavaScript pour les pages du site.
// Une condition vérifie que l'élément existe sur la page ouverte.
const listeVoitures = document.querySelector("#liste-voitures");

function afficherVoitures(collection) {
  listeVoitures.innerHTML = "";
  // for...of : afficher tous les véhicules, sans filtre.
  for (const voiture of collection) {
    listeVoitures.innerHTML += `
      <article class="voiture">
        <div class="photo-voiture">
          <img src="${voiture.photo}"
               alt="${voiture.nom} — photo représentative du modèle" width="800" height="500">
          <span class="badge">${voiture.categorie}</span>
        </div>
        <div class="contenu-voiture">
          <h3><a class="nom-voiture" href="${voiture.page}">${voiture.nom}</a></h3>
          <p class="description-voiture">${voiture.description}</p>
          <ul class="caracteristiques">
            <li>${voiture.annee}</li><li>${voiture.energie}</li>
            <li>${voiture.moteur}</li><li>${voiture.puissance}</li><li>${voiture.boite}</li>
          </ul>
          <div class="bas-carte">
            <span class="prix">${voiture.prixAffiche} €</span>
            <a href="rendez-vous.html#voiture-${voiture.id}">Prendre rendez-vous</a>
          </div>
          <p class="note-collection">Prix indicatif d’occasion. ${voiture.precision}
            <a href="${voiture.source}">Source du prix</a></p>
          <p class="credit-photo">Photo : <a href="${voiture.sourcePhoto}">${voiture.auteur}</a> ·
            <a href="${voiture.urlLicence}">${voiture.licence}</a> · recadrée à l’affichage.</p>
        </div>
      </article>`;
  }
}

if (listeVoitures) {
  afficherVoitures(voitures);
  document.querySelector("#nombre-resultats").innerHTML = `${voitures.length} véhicules dans la collection`;

  // map : obtenir les prix ; boucle et division : calculer leur moyenne.
  const prix = voitures.map((voiture) => voiture.prix);
  let total = 0;
  for (const montant of prix) {
    total += montant;
  }
  const moyenne = total / voitures.length;
  document.querySelector("#prix-moyen").innerHTML = `Prix moyen : ${moyenne} €`;

  // sort range les modèles, mais conserve les six véhicules à l'écran.
  document.querySelector("#tri-prix").onclick = function () {
    const voituresTriees = [...voitures].sort((a, b) => a.prix - b.prix);
    afficherVoitures(voituresTriees);
  };
  document.querySelector("#tri-prix-decroissant").onclick = function () {
    const voituresTriees = [...voitures].sort((a, b) => b.prix - a.prix);
    afficherVoitures(voituresTriees);
  };
  document.querySelector("#reinitialiser").onclick = function () {
    afficherVoitures(voitures);
  };
  console.table(voitures);
}

// Page contact : une fonction simple affiche des conseils au clic.
const boutonConseils = document.querySelector("#voir-conseils");
if (boutonConseils) {
  boutonConseils.onclick = function () {
    document.querySelector("#conseils-visite").innerHTML = `
      <p>Notez le nom du modèle, votre budget et vos questions sur son utilisation.</p>
      <p>Les prix sont des références d’occasion indicatives. Le showroom et ses horaires restent fictifs.</p>`;
  };
}

// FICHE UNIQUE : les objets et find sont présentés dans la séance 8.
// Chaque lien utilise une ancre, par exemple fiche.html#voiture-2 (séance 1).
// window.location.hash permet de lire cette ancre dans le navigateur.
const ficheVoiture = document.querySelector("#fiche-voiture");
if (ficheVoiture) {
  const voiture = voitures.find((voiture) => window.location.hash === `#voiture-${voiture.id}`);
  if (voiture) {
    document.querySelector("#titre-fiche").innerHTML = voiture.nom;
    document.querySelector("#description-fiche").innerHTML = voiture.description;
    ficheVoiture.innerHTML = `
      <section class="section-page conteneur">
        <img class="photo-fiche" src="${voiture.photoGrande}" alt="${voiture.nom} — photo représentative" width="1280" height="850">
        <p class="credit-photo">Photo : <a href="${voiture.sourcePhoto}">${voiture.auteur}</a> ·
          <a href="${voiture.urlLicence}">${voiture.licence}</a>. Année et finition de la photo non contractuelles.</p>
      </section>
      <section class="section-showroom">
        <div class="conteneur deux-colonnes fiche-informations">
          <div>
            <p class="surtitre">LE MODÈLE EN DÉTAIL</p>
            <h2>Les caractéristiques.</h2>
            <table>
              <caption>${voiture.nom} · ${voiture.annee}</caption>
              <tbody>
                <tr><th scope="row">Modèle</th><td>${voiture.nom}</td></tr>
                <tr><th scope="row">Carrosserie</th><td>${voiture.categorie}</td></tr>
                <tr><th scope="row">Année</th><td>${voiture.annee}</td></tr>
                <tr><th scope="row">Moteur</th><td>${voiture.moteur}</td></tr>
                <tr><th scope="row">Puissance</th><td>${voiture.puissance}</td></tr>
                <tr><th scope="row">Énergie</th><td>${voiture.energie}</td></tr>
                <tr><th scope="row">Boîte</th><td>${voiture.boite}</td></tr>
                <tr><th scope="row">Prix indicatif d’occasion</th><td>${voiture.prixAffiche} €</td></tr>
              </tbody>
            </table>
          </div>
          <aside class="selection">
            <p class="surtitre">VOTRE PROCHAIN DÉPART</p>
            <h3>${voiture.nom}</h3>
            <p>${voiture.description}</p>
            <p class="prix">${voiture.prixAffiche} €</p>
            <p>Prix indicatif d’occasion, variable selon l’état et le kilométrage.</p>
            <a class="bouton bouton-orange" href="rendez-vous.html#voiture-${voiture.id}">Prendre rendez-vous</a>
          </aside>
        </div>
      </section>
      <section class="section-page conteneur">
        <h2>Préparer votre achat.</h2>
        <p>${voiture.precision}</p>
        <p class="note-collection">Référence consultée le 1er décembre 2026 : <a href="${voiture.source}">source du prix</a>.</p>
        <a class="bouton bouton-orange" href="index.html#collection">Retour à la collection</a>
      </section>`;
  } else {
    ficheVoiture.innerHTML = `<section class="section-page conteneur"><h2>Choisissez une voiture.</h2>
      <p>Ouvrez une fiche en cliquant sur le nom d’un véhicule dans la collection.</p>
      <a class="bouton bouton-orange" href="index.html#collection">Voir les voitures</a></section>`;
  }
}

// CONTRÔLES : fonctions, conditions, boucles, comparaisons et modulo.
// Pas d'expression régulière ni d'objet Date.
function estNomValide(nom) {
  return nom.length >= 3 && nom[0] !== " ";
}

function estTelephoneValide(telephone) {
  if (telephone.length !== 8) {
    return false;
  }
  for (const caractere of telephone) {
    if (!"0123456789".includes(caractere)) {
      return false;
    }
  }
  return true;
}

function estEmailValide(email) {
  let arobase = -1;
  let dernierPoint = -1;
  const lettres = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const chiffres = "0123456789";
  const signesLocaux = ".!#$%&'*+-/=?^_`{|}~";

  // Repérer l'unique @ et interdire les espaces et les points consécutifs.
  for (let i = 0; i < email.length; i++) {
    if (email[i] === "@") {
      if (arobase !== -1) {
        return false;
      }
      arobase = i;
    } else if (arobase === -1) {
      if (!lettres.includes(email[i]) && !chiffres.includes(email[i]) && !signesLocaux.includes(email[i])) {
        return false;
      }
    } else {
      if (!lettres.includes(email[i]) && !chiffres.includes(email[i]) && email[i] !== "-" && email[i] !== ".") {
        return false;
      }
      if (email[i] === ".") {
        dernierPoint = i;
      }
    }
    if (email[i] === "." && email[i - 1] === ".") {
      return false;
    }
  }

  // Il faut du texte avant @, un domaine, puis une extension d'au moins 2 lettres.
  if (arobase < 1 || email[0] === "." || email[arobase - 1] === "." || dernierPoint <= arobase + 1 || dernierPoint > email.length - 3) {
    return false;
  }
  for (let i = arobase + 1; i < email.length; i++) {
    if (email[i] === "." && email[i - 1] === "@") {
      return false;
    }
    if (email[i] === "-" && (i === arobase + 1 || i === email.length - 1 || email[i - 1] === "." || email[i + 1] === ".")) {
      return false;
    }
    if (i > dernierPoint && !lettres.includes(email[i])) {
      return false;
    }
  }
  return true;
}

function estDateValide(date) {
  // Lecture manuelle de JJ/MM/AAAA : dix caractères, dont deux séparateurs.
  if (date.length !== 10 || date[2] !== "/" || date[5] !== "/") {
    return false;
  }
  for (let i = 0; i < date.length; i++) {
    if (i !== 2 && i !== 5 && !"0123456789".includes(date[i])) {
      return false;
    }
  }
  // La multiplication permet de calculer les nombres à partir des chiffres.
  const jour = date[0] * 10 + date[1] * 1;
  const mois = date[3] * 10 + date[4] * 1;
  const annee = date[6] * 1000 + date[7] * 100 + date[8] * 10 + date[9] * 1;
  if (jour <= 0 || jour > 31 || mois <= 0 || mois > 12 || annee < 1) {
    return false;
  }
  // Avril, juin, septembre et novembre n'ont que 30 jours.
  if ((mois === 4 || mois === 6 || mois === 9 || mois === 11) && jour > 30) {
    return false;
  }
  // Février : 28 jours, ou 29 lors d'une année bissextile.
  if (mois === 2) {
    let maximum = 28;
    if (annee % 400 === 0 || (annee % 4 === 0 && annee % 100 !== 0)) {
      maximum = 29;
    }
    if (jour > maximum) {
      return false;
    }
  }
  return true;
}

// CRÉATION DE COMPTE : les mêmes règles pour les noms et l'e-mail.
const formulaireCompte = document.querySelector("#formulaire-compte");
if (formulaireCompte) {
  // onsubmit exécute cette fonction quand le formulaire valide est envoyé.
  // return false garde la page ouverte : aucun envoi vers un serveur.
  formulaireCompte.onsubmit = function () {
    const motDePasse = document.querySelector("#mot-de-passe").value;
    const confirmation = document.querySelector("#confirmation-mot-de-passe").value;
    const message = document.querySelector("#message-compte");
    const nom = document.querySelector("#nom-compte").value;
    const prenom = document.querySelector("#prenom-compte").value;
    const email = document.querySelector("#email-compte").value;
    if (!estNomValide(prenom)) {
      message.textContent = "Le prénom doit contenir au moins 3 caractères et ne pas commencer par un espace : LE est refusé, LEE est accepté.";
    } else if (!estNomValide(nom)) {
      message.textContent = "Le nom doit contenir au moins 3 caractères et ne pas commencer par un espace : LE est refusé, LEE est accepté.";
    } else if (!estEmailValide(email)) {
      message.textContent = "Saisissez un e-mail valide, par exemple exemple@exemple.domaine.";
    } else if (motDePasse.length < 8) {
      message.textContent = "Le mot de passe doit contenir au moins 8 caractères.";
    } else if (motDePasse !== confirmation) {
      message.textContent = "La confirmation doit être exactement identique au mot de passe, y compris les majuscules et les espaces.";
    } else {
      message.textContent = "Formulaire de création de compte vérifié. Démonstration locale : aucun compte ni mot de passe n’est enregistré.";
    }
    return false;
  };
}

// RENDEZ-VOUS : liste déroulante construite avec une boucle.
const formulaireRendezVous = document.querySelector("#formulaire-rendez-vous");
if (formulaireRendezVous) {
  const choixVoiture = document.querySelector("#choix-voiture");
  for (const voiture of voitures) {
    choixVoiture.innerHTML += `<option value="${voiture.id}">${voiture.nom}</option>`;
  }
  // Préselection du véhicule lorsqu'on arrive depuis sa fiche.
  const voitureChoisie = voitures.find((voiture) => window.location.hash === `#voiture-${voiture.id}`);
  if (voitureChoisie) {
    choixVoiture.value = `${voitureChoisie.id}`;
  }
  formulaireRendezVous.onsubmit = function () {
    const nom = document.querySelector("#nom-rendez-vous").value;
    const email = document.querySelector("#email-rendez-vous").value;
    const telephone = document.querySelector("#telephone-rendez-vous").value;
    const voiture = voitures.find((voiture) => `${voiture.id}` === choixVoiture.value);
    const date = document.querySelector("#date-rendez-vous").value;
    const heure = document.querySelector("#heure-rendez-vous").value;
    const message = document.querySelector("#message-rendez-vous");
    if (!estNomValide(nom)) {
      message.textContent = "Le nom et prénom doit contenir au moins 3 caractères et ne pas commencer par un espace.";
    } else if (!estEmailValide(email)) {
      message.textContent = "Saisissez un e-mail valide, par exemple exemple@exemple.domaine.";
    } else if (!estTelephoneValide(telephone)) {
      message.textContent = "Le téléphone doit contenir exactement 8 chiffres, sans espace ni lettre.";
    } else if (!estDateValide(date)) {
      message.textContent = "Saisissez une date existante au format JJ/MM/AAAA : jour de 01 à 31 selon le mois, mois de 01 à 12, année de 0001 à 9999.";
    } else if (!voiture) {
      message.textContent = "Choisissez une voiture.";
    } else if (heure === "") {
      message.textContent = "Choisissez une heure.";
    } else {
      // textContent affiche les saisies comme du texte, sans les interpréter en HTML.
      message.textContent =
        `Demande préparée : ${voiture.nom}, le ${date} à ${heure}. Démonstration locale : aucun rendez-vous n’est envoyé ni confirmé.`;
    }
    return false;
  };
}
