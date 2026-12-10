# TP 5 : réponses

## Exercice 1 : l'application de réservation

1. Factory. Le code qui encaisse demande « un moyen de paiement de type carte » et reçoit un objet prêt à l'emploi. Il ne connaît que le contrat `Paiement`, pas les classes concrètes. Strategy se défend aussi : chaque moyen de paiement est une façon interchangeable de payer. Les deux vont souvent ensemble, la fabrique crée la stratégie. Acceptez Strategy si l'étudiant le justifie.
2. Strategy. Chaque mode de calcul est une classe qui respecte le même contrat. La réservation reçoit sa stratégie, et on peut en changer sans la modifier.
3. Observer. La réservation tient la liste de ses abonnés et les prévient tous quand elle est confirmée, sans savoir qui ils sont.
4. Singleton. Une seule instance de la configuration, partagée par toute l'application.

## Exercice 2 : la boutique en ligne

1. Factory, pour créer la livraison standard, express ou en point relais à un seul endroit.
2. Strategy, une classe de calcul par type de client, que la `Commande` reçoit.
3. Observer, la commande prévient ses abonnés à chaque changement d'état.
4. Singleton, pour le gestionnaire de paramètres.
5. Avec des `if` et `else`, chaque nouveau cas oblige à rouvrir une classe qui fonctionnait, et à retester tout ce qu'elle fait. La classe grossit, et la même série de `if` finit recopiée à plusieurs endroits. Avec un pattern, un nouveau cas est une nouvelle classe : le code existant ne bouge pas. C'est le principe « ouvert à l'extension, fermé à la modification » vu en cours.

Une nuance sur la Factory : elle contient elle-même une série de `if`. Elle ne la supprime pas, elle la range à un seul endroit.

## Pour aller plus loin : la boutique codée

Dans `boutique.ts` et `boutique.py`, la fin du fichier fait l'expérience demandée :

- un quatrième moyen de livraison : une nouvelle classe, et un cas de plus dans la fabrique. Une seule classe existante est modifiée, la fabrique, et c'est son rôle.
- un troisième abonné : une nouvelle classe, et aucune classe existante modifiée. La `Commande` ne sait même pas qu'il existe.

Sur le Singleton, la mise en garde du cours vaut ici aussi : un objet unique et global est pratique, et il rend les tests plus difficiles, parce que tous les tests partagent le même état.
