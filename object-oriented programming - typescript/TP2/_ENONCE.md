# TP 2 : encapsuler

Module 2, l'encapsulation. Trois exercices, en TypeScript ou en Python.
L'exercice 3 est celui qui compte le plus : si le temps manque, commencez par lui.

Une valeur invalide doit être refusée. Dans les corrigés, l'objet lève une erreur (`throw new Error(...)` en TypeScript, `raise ValueError(...)` en Python), comme sur la slide « Refuser une valeur, rattraper l'erreur ». Pour essayer plusieurs valeurs invalides à la suite, entourez chaque essai d'un `try`.

## Exercice 1 : un produit et ses accesseurs

Objectif : rendre les attributs privés, et n'y accéder que par des accesseurs qui valident.

1. Créez une classe `Produit` avec trois attributs : `nom`, `prix`, `stock`.
2. Rendez les trois attributs privés.
3. Écrivez un accesseur de lecture (getter) et un accesseur d'écriture (setter) pour chacun.
4. Les setters appliquent ces règles :
   - le nom n'est pas vide,
   - le prix est supérieur ou égal à 0,
   - le stock est supérieur ou égal à 0.
5. Dans le programme principal, créez un produit.
6. Modifiez ses informations avec les setters.
7. Affichez ses informations avec les getters.
8. Essayez des valeurs invalides, et vérifiez qu'elles sont refusées.

## Exercice 2 : un livre toujours cohérent

Objectif : un objet doit être valide dès sa création. C'est le rôle du constructeur.

1. Créez une classe `Livre` avec quatre attributs privés : `titre`, `auteur`, `prix`, `nombreExemplaires`.
2. Écrivez un constructeur qui reçoit ces quatre informations.
3. Le constructeur vérifie que :
   - le titre n'est pas vide,
   - l'auteur n'est pas vide,
   - le prix est supérieur ou égal à 0,
   - le nombre d'exemplaires est supérieur ou égal à 0.
4. Écrivez les getters qui permettent de consulter le livre. Pas de setter.
5. Créez un livre et affichez ses informations.
6. Essayez de créer un livre avec des valeurs incorrectes.
7. Vérifiez qu'aucun livre incohérent ne peut exister.

## Exercice 3 : un compte bancaire qui se protège

Objectif : encapsuler, ce n'est pas seulement cacher des attributs. C'est aussi décider quelles actions sont permises sur l'objet.

1. Créez une classe `CompteBancaire` avec deux attributs privés : `titulaire` et `solde`.
2. Le constructeur reçoit le titulaire et le solde initial. Le solde initial ne peut pas être négatif.
3. Écrivez de quoi consulter le solde.
4. Écrivez une méthode `deposer`. Un dépôt est toujours supérieur à 0.
5. Écrivez une méthode `retirer`. Un retrait est supérieur à 0 et ne dépasse pas le solde disponible.
6. `retirer` indique si l'opération a réussi ou échoué.
7. Dans le programme principal, créez un compte avec un solde initial.
8. Faites plusieurs dépôts, puis plusieurs retraits.
9. Tentez un retrait supérieur au solde.
10. Vérifiez que le solde ne devient jamais négatif.
11. Vérifiez qu'on ne peut pas modifier le solde directement depuis le programme principal.

Question : pourquoi vaut-il mieux interdire `compte.solde = ...` et proposer `deposer()` et `retirer()` ?

Corrigés : dossier `corrige/`, avec les réponses dans `REPONSES.md`.
