# TP 1, exercice 3 : les produits d'une boutique.
# Lancer : python3 exercice3.py


class Produit:
    def __init__(self, nom, prix, quantite_stock):
        self.nom = nom
        self.prix = prix
        self.quantite_stock = quantite_stock

    def afficher_produit(self):
        return f"{self.nom} : {self.prix} EUR, {self.quantite_stock} en stock"

    def modifier_prix(self, nouveau_prix):
        self.prix = nouveau_prix

    def acheter(self, quantite):
        self.quantite_stock -= quantite


ordinateur = Produit("Ordinateur", 899, 10)
telephone = Produit("Telephone", 499, 25)
tablette = Produit("Tablette", 329, 8)

ordinateur.acheter(2)
tablette.modifier_prix(299)

print(ordinateur.afficher_produit())  # Ordinateur : 899 EUR, 8 en stock
print(telephone.afficher_produit())   # Telephone : 499 EUR, 25 en stock
print(tablette.afficher_produit())    # Tablette : 299 EUR, 8 en stock

assert ordinateur.quantite_stock == 8, "stock apres achat"
assert telephone.quantite_stock == 25, "les autres produits ne bougent pas"
assert tablette.prix == 299, "prix modifie"
print("TP1 exercice 3 : OK")
