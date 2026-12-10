# TP 1 : vos premières classes

Module 1, classes et objets. Trois exercices, à faire en TypeScript ou en Python, au choix.
Le premier suffit pour valider le module. Les deux suivants servent à pratiquer davantage.

Pour lancer un fichier : `npx tsx exercice1.ts` (ou `node exercice1.ts` avec Node 23.6 et plus) ou `python3 exercice1.py`.

## Exercice 1 : un compte bancaire

On veut gérer des comptes bancaires.

1. Créez une classe `CompteBancaire`.
2. Définissez les attributs qui décrivent un compte.
3. Ajoutez trois méthodes : déposer de l'argent, retirer de l'argent, afficher les informations du compte.
4. Créez deux objets à partir de cette classe : un compte pour Dominique, un compte pour Sandra.
5. Donnez des valeurs différentes aux attributs des deux objets.
6. Faites un dépôt sur le compte de Dominique, puis vérifiez que le solde de Sandra n'a pas bougé.

Questions :

1. Quelle différence y a-t-il entre la classe `CompteBancaire` et l'objet `compteDominique` ?
2. Dans votre code, qu'est-ce qui est un attribut ?
3. Qu'est-ce qui est une méthode ?
4. Pourquoi le dépôt sur un compte ne change-t-il pas le solde de l'autre ?

## Exercice 2 : les étudiants d'une école

Une école veut gérer ses étudiants.

1. Créez une classe `Etudiant`.
2. Choisissez les attributs qui décrivent un étudiant.
3. Ajoutez trois méthodes :
   - `afficherInformations()` affiche les informations de l'étudiant,
   - `ajouterNote(note)` ajoute une note à l'étudiant,
   - `calculerMoyenne()` renvoie la moyenne de ses notes.
4. Créez deux étudiants, avec des noms et des notes différents.
5. Affichez la moyenne de chacun.

Question : que doit renvoyer `calculerMoyenne()` pour un étudiant qui n'a encore aucune note ? Décidez, puis écrivez-le dans le code.

## Exercice 3 : les produits d'une boutique

Une boutique en ligne veut gérer ses produits.

1. Créez une classe `Produit` avec trois attributs : `nom`, `prix`, `quantiteStock`.
2. Ajoutez trois méthodes :
   - `afficherProduit()` affiche les informations du produit,
   - `modifierPrix(nouveauPrix)` change le prix,
   - `acheter(quantite)` diminue la quantité en stock.
3. Créez trois produits : un ordinateur, un téléphone, une tablette.
4. Achetez un produit, puis affichez sa nouvelle quantité en stock.

Questions :

1. Quel est l'état du produit après l'achat ?
2. Quelles méthodes modifient un attribut ?

En Python, les noms de méthodes et d'attributs s'écrivent avec des tirets bas : `afficher_informations`, `ajouter_note`, `quantite_stock`.

Corrigés : dossier `corrige/`, en TypeScript et en Python, avec les réponses aux questions dans `REPONSES.md`.
