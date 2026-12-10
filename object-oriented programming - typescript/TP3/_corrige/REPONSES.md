# TP 3 : réponses aux questions

## Exercice 1, étape 9 : pourquoi ne peut-on pas modifier le nom ?

Le nom est rangé dans un attribut privé, et la classe n'expose qu'un accès en lecture. Il n'existe donc aucun chemin pour écrire dedans depuis l'extérieur.

- TypeScript : le compilateur refuse `dev.nom = '...'`, parce que `nom` n'a qu'un getter.
- Python : `dev.nom = "..."` lève une `AttributeError`, parce que la propriété `nom` n'a pas de setter.

Avec `changerNom`, c'est la classe qui décide comment le nom change. Elle peut refuser un nom vide, ce que le corrigé fait.

Pour le salaire : TypeScript a le mot-clé `protected`, visible dans la classe et dans ses filles. Python n'a pas d'équivalent. Le tiret bas de `_salaire` dit seulement « réservé à la classe et à ses filles », et c'est une convention.

## Exercice 2 : quelle version s'exécute ?

Toujours celle du type réel de l'objet. Une variable de type `Employe` qui désigne un `Developpeur` exécute `afficherInformations()` de `Developpeur`. Le type de la variable dit ce qu'on a le droit d'appeler. Le type réel de l'objet dit quel code s'exécute.

Dans la boucle, il n'y a aucun `if`. On appelle la même méthode sur chaque employé, et chacun répond à sa façon. Ajouter le `Manager` à la liste n'a demandé aucune modification de la boucle : c'est l'intérêt du polymorphisme.

## Exercice 3 : surcharge ou redéfinition ?

- Surcharge : dans la même classe, le même nom de méthode, avec des paramètres différents. En C#, chaque version a son propre corps, et le compilateur choisit d'après les arguments de l'appel. En TypeScript et en Python, il n'y a qu'un seul corps, qui traite tous les cas.
- Redéfinition : dans une classe fille, une méthode héritée, avec la même signature et un comportement différent. Le choix se fait d'après le type réel de l'objet.
