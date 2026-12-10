# TP 5 : choisir le bon pattern

Module 5, design patterns. Deux mises en situation, sans code : il s'agit de reconnaître le problème, puis de nommer le pattern qui y répond. Une troisième partie, facultative, fait coder ce que vous avez choisi.

Pour chaque réponse, donnez le nom du pattern et une phrase qui dit pourquoi.

## Exercice 1 : une application de réservation

L'application possède :

- plusieurs moyens de paiement,
- plusieurs modes de calcul du prix,
- des utilisateurs qui doivent recevoir des notifications,
- une configuration commune à toute l'application.

Questions :

1. Quel pattern pour gérer les différents moyens de paiement ?
2. Quel pattern pour changer la manière de calculer le prix ?
3. Quel pattern pour informer les utilisateurs quand une réservation est confirmée ?
4. Quel pattern pour gérer une configuration unique ?

## Exercice 2 : une boutique en ligne

L'application gère plusieurs situations :

- Quand un client passe une commande, le système propose plusieurs moyens de livraison : standard, express ou point relais.
- Le montant d'une commande varie selon le type de client : client normal, membre premium ou entreprise.
- Quand une commande change d'état, plusieurs composants de l'application doivent être prévenus automatiquement.
- L'application possède un gestionnaire de paramètres, qui doit être le même partout.

Questions :

1. Quel pattern centralise la création des moyens de livraison ?
2. Quel pattern permet de changer le calcul du montant sans modifier la classe `Commande` ?
3. Quel pattern prévient automatiquement plusieurs objets quand une commande change d'état ?
4. Quel pattern garantit qu'une classe n'a qu'une seule instance ?
5. Pourquoi vaut-il mieux utiliser un pattern que multiplier les `if` et `else` dans une seule classe ?

## Pour aller plus loin : coder la boutique

Codez la boutique de l'exercice 2, en TypeScript ou en Python. Commencez par un seul pattern, celui que vous comprenez le moins bien.

1. Une fabrique crée la livraison demandée : `standard` (4,90 EUR), `express` (9,90 EUR) ou `relais` (2,90 EUR).
2. Une commande reçoit sa tarification : client normal (prix plein), premium (10 % de remise), entreprise (20 % de remise).
3. Quand la commande change d'état, elle prévient ses abonnés. Deux abonnés pour commencer : l'envoi d'un e-mail et la mise à jour du stock.
4. Les paramètres de la boutique (la devise, par exemple) vivent dans un objet unique.

Vérifiez ensuite ce que les patterns promettent : ajoutez un quatrième moyen de livraison, puis un troisième abonné. Combien de classes existantes avez-vous dû modifier ?

Corrigés : dossier `corrige/`. Les réponses sont dans `REPONSES.md`, le code dans `boutique.ts` et `boutique.py`.
