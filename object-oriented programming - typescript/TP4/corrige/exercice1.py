# TP 4, exercice 1 : Employe devient une classe abstraite.
# Lancer : python3 exercice1.py
from abc import ABC, abstractmethod


class Employe(ABC):
    def __init__(self, nom, salaire):
        self._nom = nom
        self._salaire = salaire

    @property
    def nom(self):
        return self._nom

    # Concrete : heritee telle quelle
    def afficher_informations(self):
        return f"{self.nom}, {self._salaire} EUR"

    # Abstraite : pas de corps, chaque fille doit l'ecrire
    @abstractmethod
    def travailler(self):
        ...


class Developpeur(Employe):
    def __init__(self, nom, salaire, langage):
        super().__init__(nom, salaire)
        self.langage = langage

    def travailler(self):
        return f"{self.nom} developpe en {self.langage}"


class Designer(Employe):
    def __init__(self, nom, salaire, outil):
        super().__init__(nom, salaire)
        self.outil = outil

    def travailler(self):
        return f"{self.nom} travaille avec {self.outil}"


# Etape 6 : creer un Employe leve une TypeError
try:
    Employe("Personne", 0)
    raise AssertionError("Employe() aurait du etre refuse")
except TypeError as erreur:
    print("Refuse :", erreur)

e1 = Developpeur("Florian", 3200, "Python")
e2 = Designer("Ines", 3000, "Figma")

print(e1.travailler())  # Florian developpe en Python
print(e2.travailler())  # Ines travaille avec Figma
print(e1.afficher_informations())  # Florian, 3200 EUR

assert e1.travailler() == "Florian developpe en Python"
assert e2.travailler() == "Ines travaille avec Figma"
assert isinstance(e1, Employe) and isinstance(e2, Employe)
print("TP4 exercice 1 : OK")
