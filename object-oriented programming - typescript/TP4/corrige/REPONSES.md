# TP 4 : réponses aux questions

## Exercice 1

1. `Employe` est abstraite : il lui manque le code de `travailler()`. Un objet `Employe` aurait une méthode qu'on peut appeler et qui ne fait rien. Le langage l'interdit. TypeScript le refuse à la compilation, Python lève une `TypeError` à l'exécution.
2. `Developpeur` fournit le code de toutes les méthodes abstraites : c'est une classe concrète, donc on peut en créer des objets.
3. Le type de la référence est `Employe` : la variable accepte n'importe quel employé, et ne donne accès qu'à ce qu'un `Employe` sait faire.
4. Le type réel de l'objet est `Developpeur`.
5. Celle de `Developpeur`. Le type réel décide du code exécuté, comme au TP 3.

Si `Designer` oublie `travailler()` : TypeScript refuse de compiler la classe (« Non-abstract class 'Designer' does not implement inherited abstract member travailler from class 'Employe' »). Python accepte la définition de la classe, puis lève une `TypeError` à la première création d'un `Designer`.

## Exercice 2

`Employe` apporte à `Developpeur` du code et un état : le nom, le salaire, `afficherInformations()`. C'est une relation « est un » : un développeur est un employé.

`Travailleur` ne lui apporte aucun code. C'est un contrat : toute classe qui l'implémente garantit qu'elle possède `travailler()`. C'est une relation « sait faire ».

Le `Robot` le montre : il n'a ni nom ni salaire, il n'est pas un employé, et il peut pourtant entrer dans une liste de `Travailleur`. En TypeScript, une classe n'a qu'une seule classe mère, et elle peut implémenter plusieurs interfaces. En Python, l'interface est une classe abstraite de plus : `class Developpeur(Employe, Travailleur)` hérite de deux classes, et c'est l'usage normal de l'héritage multiple.
