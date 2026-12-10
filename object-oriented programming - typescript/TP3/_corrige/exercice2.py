# TP 3, exercice 2 : redefinition et polymorphisme (et le defi Manager).
# Lancer : python3 exercice2.py


class Employe:
    def __init__(self, nom, salaire):
        self._nom = nom
        self._salaire = salaire

    @property
    def nom(self):
        return self._nom

    def afficher_informations(self):
        return f"{self.nom}, {self._salaire} EUR"


class Developpeur(Employe):
    def __init__(self, nom, salaire, langage):
        super().__init__(nom, salaire)
        self.langage = langage

    # Meme nom que dans la mere : la methode est redefinie
    def afficher_informations(self):
        # super().xxx() reutilise la version de la mere au lieu de la recopier
        return f"{super().afficher_informations()}, developpe en {self.langage}"


class Designer(Employe):
    def __init__(self, nom, salaire, outil):
        super().__init__(nom, salaire)
        self.outil = outil

    def afficher_informations(self):
        return f"{super().afficher_informations()}, travaille avec {self.outil}"


# Le defi
class Manager(Employe):
    def __init__(self, nom, salaire, equipe):
        super().__init__(nom, salaire)
        self.equipe = equipe

    def afficher_informations(self):
        return f"{super().afficher_informations()}, encadre {self.taille_equipe()} personne(s)"

    def taille_equipe(self):
        return len(self.equipe)


# Python ne declare pas de type : cette fonction accepte n'importe quel employe
def presenter(employe):
    return employe.afficher_informations()


dev = Developpeur("Florian", 3200, "Python")
designer = Designer("Ines", 3000, "Figma")

print(presenter(dev))       # la version de Developpeur
print(presenter(designer))  # la version de Designer

manager = Manager("Sonia", 4100, [dev, designer])
employes = [dev, designer, manager]

# Aucun if : chaque objet sait comment se presenter
for employe in employes:
    print(employe.afficher_informations())

assert presenter(dev) == "Florian, 3200 EUR, developpe en Python"
assert presenter(designer) == "Ines, 3000 EUR, travaille avec Figma"
assert presenter(manager) == "Sonia, 4100 EUR, encadre 2 personne(s)"
print("TP3 exercice 2 : OK")
