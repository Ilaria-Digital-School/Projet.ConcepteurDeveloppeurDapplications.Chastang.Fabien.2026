# TP 2, exercice 2 : un livre toujours coherent.
# Lancer : python3 exercice2.py


def est_refuse(action):
    try:
        action()
        return False
    except ValueError:
        return True


class Livre:
    def __init__(self, titre, auteur, prix, nombre_exemplaires):
        # Tout est verifie avant la premiere affectation : pas de livre a moitie construit
        if titre.strip() == "":
            raise ValueError("Le titre est vide")
        if auteur.strip() == "":
            raise ValueError("L'auteur est vide")
        if prix < 0:
            raise ValueError("Le prix est negatif")
        if nombre_exemplaires < 0:
            raise ValueError("Le nombre d'exemplaires est negatif")

        self._titre = titre
        self._auteur = auteur
        self._prix = prix
        self._nombre_exemplaires = nombre_exemplaires

    # Des proprietes en lecture, aucun setter : une fois cree, le livre ne change plus
    @property
    def titre(self):
        return self._titre

    @property
    def auteur(self):
        return self._auteur

    @property
    def prix(self):
        return self._prix

    @property
    def nombre_exemplaires(self):
        return self._nombre_exemplaires


livre = Livre("Les Miserables", "Victor Hugo", 25, 3)
print(livre.titre, livre.auteur, livre.prix, livre.nombre_exemplaires)

assert est_refuse(lambda: Livre("", "Victor Hugo", 25, 3)), "titre vide"
assert est_refuse(lambda: Livre("Les Miserables", " ", 25, 3)), "auteur vide"
assert est_refuse(lambda: Livre("Les Miserables", "Victor Hugo", -1, 3)), "prix negatif"
assert est_refuse(lambda: Livre("Les Miserables", "Victor Hugo", 25, -3)), "exemplaires negatifs"
print("TP2 exercice 2 : OK")
