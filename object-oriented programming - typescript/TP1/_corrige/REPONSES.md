# TP 1 : réponses aux questions

Les méthodes « afficher » des corrigés renvoient le texte, et le programme principal l'affiche : c'est plus facile à vérifier. Afficher directement dans la méthode est aussi correct.

## Exercice 1

1. La classe `CompteBancaire` est le modèle : elle dit qu'un compte a un titulaire, un solde, et qu'on peut y déposer ou en retirer de l'argent. L'objet `compteDominique` est un compte précis, fabriqué à partir de ce modèle, avec ses propres valeurs.
2. Les attributs sont `titulaire` et `solde` : ce que l'objet sait sur lui-même.
3. Les méthodes sont `deposer`, `retirer` et `afficher` : ce que l'objet sait faire.
4. Chaque objet garde ses attributs dans sa propre zone de mémoire. `deposer` modifie le solde de l'objet sur lequel on l'appelle (`this` en TypeScript, `self` en Python), et lui seul.

## Exercice 2

Un étudiant sans note n'a pas de moyenne. Diviser par zéro donnerait `NaN` en TypeScript et une erreur en Python. Le corrigé renvoie 0 et le dit dans un commentaire. Renvoyer « pas de moyenne » (`null` ou `None`) est un autre choix valable : l'important est de l'avoir décidé.

## Exercice 3

1. Après l'achat de 2 ordinateurs, le nom et le prix n'ont pas changé, la quantité en stock est passée de 10 à 8. L'état d'un objet, ce sont les valeurs de ses attributs à un instant donné.
2. `modifierPrix` modifie `prix`, `acheter` modifie `quantiteStock`. `afficherProduit` ne modifie rien : elle lit.
