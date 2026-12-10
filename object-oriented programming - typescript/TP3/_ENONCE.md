# TP 3 : hériter et redéfinir

Module 3, héritage et polymorphisme. Trois exercices qui se suivent, sur une gestion d'employés : gardez votre code d'un exercice à l'autre. Le TP 4 repartira de ces classes.

Les exercices 1 et 2 sont le cœur du module. L'exercice 3 et le défi du Manager servent à pratiquer davantage.

En Python, les méthodes s'écrivent `afficher_informations`, `changer_nom`, `calculer_salaire`.

## Exercice 1 : une classe mère, une classe fille

1. Créez la classe `Employe`, avec un nom et un salaire. Trois contraintes :
   - le nom se lit depuis l'extérieur de la classe,
   - le nom ne se modifie pas directement depuis l'extérieur,
   - le salaire n'est accessible que dans `Employe` et dans ses classes filles.
2. Écrivez un constructeur qui initialise le nom et le salaire.
3. Écrivez une méthode `afficherInformations()` qui donne le nom et le salaire.
4. Créez une classe `Developpeur` qui hérite de `Employe`.
5. Ajoutez à `Developpeur` un attribut `langage`.
6. Écrivez le constructeur de `Developpeur`. Il appelle celui de la classe mère avec `super(...)`.
7. Écrivez une méthode `coder()` qui affiche, par exemple : `Florian développe en TypeScript`.
8. Dans le programme principal, créez un développeur et testez ses méthodes, y compris celle qu'il a héritée.
9. Essayez de modifier le nom directement depuis le programme principal. Observez l'erreur, et expliquez-la.
10. Ajoutez à `Employe` une méthode `changerNom(nouveauNom)`.
11. Testez le changement de nom depuis le programme principal.
12. Créez une seconde classe fille, `Designer`, avec un attribut `outil` et une méthode qui affiche l'outil utilisé. L'exercice 2 en a besoin.

## Exercice 2 : redéfinition et polymorphisme

Chaque type d'employé doit maintenant afficher ses informations à sa façon.

1. Dans `Developpeur`, redéfinissez `afficherInformations()` pour donner le nom, le salaire et le langage.
2. Dans `Designer`, redéfinissez `afficherInformations()` pour donner le nom, le salaire et l'outil.
3. Créez un développeur et un designer, et appelez `afficherInformations()` sur chacun.
4. Créez une variable de type `Employe` qui désigne un développeur. En Python, où l'on ne déclare pas le type, écrivez une fonction `presenter(employe)` qui reçoit n'importe quel employé.
5. Appelez `afficherInformations()` à travers cette variable, ou cette fonction.
6. Faites la même chose avec un designer.
7. Quelle version de `afficherInformations()` s'exécute dans chaque cas ?
8. Créez une liste qui mélange des développeurs et des designers.
9. Parcourez la liste et appelez `afficherInformations()` pour chaque employé.
10. Que constatez-vous ? Y a-t-il un seul `if` dans votre boucle ?

En TypeScript, le mot-clé `override` devant une méthode redéfinie demande au compilateur de vérifier qu'elle existe bien dans la classe mère.

Défi : créez une classe `Manager` qui hérite de `Employe`.

- Ajoutez un attribut `equipe`, la liste des personnes qu'il encadre.
- Redéfinissez `afficherInformations()`.
- Ajoutez une méthode qui donne le nombre de personnes dans son équipe.
- Ajoutez un manager à la liste des employés.

## Exercice 3 : la surcharge

On veut plusieurs façons de calculer le salaire d'un employé.

1. `calculerSalaire()` renvoie le salaire de base.
2. `calculerSalaire(prime)` renvoie le salaire de base plus la prime.
3. `calculerSalaire(prime, bonus)` renvoie le salaire de base plus la prime plus le bonus.
4. Testez les trois appels.

Selon le langage, cela ne s'écrit pas de la même façon :

- TypeScript : on déclare les trois signatures, puis on écrit une seule implémentation qui les couvre toutes.
- Python : une seule méthode, avec des paramètres qui ont une valeur par défaut. Définir deux méthodes du même nom ne marche pas : la seconde remplace la première.

Question : quelle différence y a-t-il entre ces trois `calculerSalaire` et la méthode `afficherInformations()` redéfinie dans `Developpeur` et `Designer` ? Répondez en une phrase pour chacune.

Corrigés : dossier `corrige/`, avec les réponses dans `REPONSES.md`.
