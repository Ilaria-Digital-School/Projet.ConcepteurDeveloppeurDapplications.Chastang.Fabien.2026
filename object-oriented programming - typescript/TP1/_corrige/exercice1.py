# TP 1, exercice 1 : un compte bancaire.
# Lancer : python3 exercice1.py


class CompteBancaire:
    def __init__(self, titulaire, solde):
        # Les attributs : ce que chaque compte sait sur lui-meme
        self.titulaire = titulaire
        self.solde = solde

    # Les methodes : ce que chaque compte sait faire
    def deposer(self, montant):
        self.solde += montant

    def retirer(self, montant):
        self.solde -= montant

    def afficher(self):
        return f"{self.titulaire} : {self.solde} EUR"


# Deux objets, fabriques a partir de la meme classe
compte_dominique = CompteBancaire("Dominique", 1000)
compte_sandra = CompteBancaire("Sandra", 250)

compte_dominique.deposer(200)
compte_dominique.retirer(50)

print(compte_dominique.afficher())  # Dominique : 1150 EUR
print(compte_sandra.afficher())     # Sandra : 250 EUR

# Le depot chez Dominique n'a pas touche le compte de Sandra
assert compte_dominique.solde == 1150, "solde de Dominique"
assert compte_sandra.solde == 250, "solde de Sandra inchange"
print("TP1 exercice 1 : OK")
