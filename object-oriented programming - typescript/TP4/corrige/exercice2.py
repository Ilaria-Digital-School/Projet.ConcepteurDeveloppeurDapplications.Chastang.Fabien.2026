# TP 4, exercice 2 : l'interface Travailleur (et le Robot).
# Lancer : python3 exercice2.py
from abc import ABC, abstractmethod


# Le contrat : une classe abstraite qui ne contient que des methodes abstraites
class Travailleur(ABC):
    @abstractmethod
    def travailler(self):
        ...


class Employe(ABC):
    # Sans methode abstraite, Python accepte Employe(...) : ABC seul ne suffit pas.
    # TypeScript, lui, refuse toujours new sur une classe abstraite.
    def __init__(self, nom, salaire):
        self.nom = nom
        self._salaire = salaire

    def afficher_informations(self):
        return f"{self.nom}, {self._salaire} EUR"


# Herite de Employe (est un employe) et de Travailleur (sait travailler)
class Developpeur(Employe, Travailleur):
    def __init__(self, nom, salaire, langage):
        super().__init__(nom, salaire)
        self.langage = langage

    def travailler(self):
        return f"{self.nom} developpe en {self.langage}"


class Designer(Employe, Travailleur):
    def __init__(self, nom, salaire, outil):
        super().__init__(nom, salaire)
        self.outil = outil

    def travailler(self):
        return f"{self.nom} travaille avec {self.outil}"


# Pour aller plus loin : pas un employe, et pourtant un travailleur
class Robot(Travailleur):
    def travailler(self):
        return "Le robot assemble des pieces"


t1 = Developpeur("Florian", 3200, "Python")
t2 = Designer("Ines", 3000, "Figma")
print(t1.travailler())
print(t2.travailler())

atelier = [t1, t2, Robot()]
for travailleur in atelier:
    print(travailleur.travailler())

assert t1.travailler() == "Florian developpe en Python"
assert t2.travailler() == "Ines travaille avec Figma"
assert atelier[2].travailler() == "Le robot assemble des pieces"
assert not isinstance(atelier[2], Employe), "le robot n'est pas un employe"
assert all(isinstance(t, Travailleur) for t in atelier)
print("TP4 exercice 2 : OK")
