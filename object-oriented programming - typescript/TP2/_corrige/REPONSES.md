# TP 2 : réponses et remarques

## Exercice 3, la question

Avec `compte.solde = ...`, n'importe quelle ligne du programme peut mettre n'importe quelle valeur : un solde négatif, ou un solde qui change sans qu'aucun dépôt ni retrait n'ait eu lieu. La règle « on ne retire pas plus que ce qu'on a » devrait alors être recopiée partout où le solde est modifié, et il suffirait d'un oubli.

Avec `deposer()` et `retirer()`, la règle est écrite une seule fois, dans la classe. Le reste du programme ne peut pas la contourner. Le jour où la règle change (un découvert autorisé, par exemple), on modifie une méthode et rien d'autre.

## Ce que « privé » veut dire dans chaque langage

- TypeScript : `private` est vérifié à la compilation. Le compilateur refuse `compte.solde = 5`. Une fois le code transformé en JavaScript, la protection a disparu. Pour une protection qui tient aussi à l'exécution, on écrit `#solde`, vu en cours.
- Python : il n'y a pas de mot-clé. Un nom qui commence par un tiret bas (`_solde`) dit « ne touchez pas à cet attribut depuis l'extérieur ». C'est une convention : rien n'empêche de passer outre, mais l'usage est de la respecter. Dans les corrigés, on expose une propriété en lecture seule : `compte.solde` se lit, et `compte.solde = 5` lève une erreur `AttributeError`.

## Lever une erreur ou ignorer ?

La slide « Refuser une valeur, rattraper l'erreur » du module 2 montre `throw` et `raise`, puis `try` pour continuer après une erreur. Les corrigés regroupent ce `try` dans une petite fonction, `estRefuse` en TypeScript, `est_refuse` en Python, qui reçoit l'action à tester. En Python, `lambda: ...` écrit cette action sur une ligne : c'est une fonction sans nom, appelée plus tard par `est_refuse`.


Les corrigés lèvent une erreur quand une valeur est invalide : celui qui appelle est prévenu tout de suite. Ignorer la valeur en silence (le premier exemple du cours) est plus simple à écrire, mais l'erreur passe inaperçue. Pour `retirer`, le corrigé ne lève pas d'erreur, parce que l'énoncé demande d'indiquer si l'opération a réussi : un retrait refusé n'est pas une faute de programmation, c'est un cas normal, et la méthode répond vrai ou faux.
