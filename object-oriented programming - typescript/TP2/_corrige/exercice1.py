# TP 2, exercice 1 : un produit et ses accesseurs.
# Lancer : python3 exercice1.py


def est_refuse(action):
    """Renvoie True si l'action leve une ValueError : sert a tester les valeurs invalides."""
    try:
        action()
        return False
    except ValueError:
        return True


class Produit:
    def __init__(self):
        # Le tiret bas : attribut reserve a la classe
        self._nom = "Sans nom"
        self._prix = 0
        self._stock = 0

    @property
    def nom(self):
        return self._nom

    @nom.setter
    def nom(self, valeur):
        if valeur.strip() == "":
            raise ValueError("Le nom est vide")
        self._nom = valeur

    @property
    def prix(self):
        return self._prix

    @prix.setter
    def prix(self, valeur):
        if valeur < 0:
            raise ValueError("Le prix est negatif")
        self._prix = valeur

    @property
    def stock(self):
        return self._stock

    @stock.setter
    def stock(self, valeur):
        if valeur < 0:
            raise ValueError("Le stock est negatif")
        self._stock = valeur


produit = Produit()
produit.nom = "Clavier"
produit.prix = 49
produit.stock = 12
print(produit.nom, produit.prix, produit.stock)  # Clavier 49 12


# Les valeurs invalides sont refusees, et l'objet garde ses anciennes valeurs
def nom_vide():
    produit.nom = ""


def prix_negatif():
    produit.prix = -5


def stock_negatif():
    produit.stock = -1


assert est_refuse(nom_vide), "nom vide"
assert est_refuse(prix_negatif), "prix negatif"
assert est_refuse(stock_negatif), "stock negatif"
assert (produit.nom, produit.prix, produit.stock) == ("Clavier", 49, 12), "etat intact"
print("TP2 exercice 1 : OK")
