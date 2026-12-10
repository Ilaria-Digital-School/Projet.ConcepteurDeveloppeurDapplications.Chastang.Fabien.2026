# TP 4 : abstraire

Module 4, classes abstraites et interfaces. Deux exercices, qui repartent des classes `Employe`, `Developpeur` et `Designer` du TP 3. Si vous n'avez pas fini le TP 3, partez de son corrigé.

## Exercice 1 : Employe devient une classe abstraite

1. Transformez `Employe` en classe abstraite.
2. Gardez le nom, le salaire, le constructeur et `afficherInformations()`.
3. Ajoutez à `Employe` une méthode abstraite `travailler()`.
4. Dans `Developpeur`, écrivez `travailler()` : `Florian développe en TypeScript`.
5. Dans `Designer`, écrivez `travailler()` : `Ines travaille avec Figma`.
6. Dans le programme principal, essayez de créer un `Employe`. Que se passe-t-il ?
7. Créez un développeur et un designer, rangés dans deux variables de type `Employe`. En Python, où l'on ne déclare pas le type, deux variables suffisent.
8. Appelez `travailler()` sur les deux.

Questions :

1. Pourquoi ne peut-on plus créer un `Employe` ?
2. Pourquoi peut-on créer un `Developpeur` ?
3. Quel est le type de la référence de la première variable ?
4. Quel est le type réel de l'objet qu'elle désigne ?
5. Quelle méthode `travailler()` s'exécute ?

Essayez aussi d'oublier `travailler()` dans `Designer`, et lisez le message d'erreur.

## Exercice 2 : l'interface Travailleur

1. Créez l'interface `Travailleur`, avec une seule méthode : `travailler()`.
2. Retirez de `Employe` la méthode abstraite `travailler()` : c'est maintenant l'interface qui l'exige.
3. `Developpeur` implémente `Travailleur`.
4. `Designer` implémente `Travailleur`.
5. Écrivez `travailler()` dans chaque classe.
6. Dans le programme principal, créez deux variables de type `Travailleur` : l'une désigne un développeur, l'autre un designer.
7. Faites travailler les deux.

Pour aller plus loin : ajoutez une classe `Robot`, qui n'est pas un employé et qui implémente `Travailleur`. Mettez un développeur, un designer et un robot dans la même liste, et faites-les tous travailler.

En Python, il n'y a pas de mot-clé `interface`. On écrit une classe abstraite qui ne contient que des méthodes abstraites, comme dans le cours.

Question : dans cet exercice, `Developpeur` hérite de `Employe` et implémente `Travailleur`. Qu'est-ce que chacun des deux lui apporte ?

Corrigés : dossier `corrige/`, avec les réponses dans `REPONSES.md`.
