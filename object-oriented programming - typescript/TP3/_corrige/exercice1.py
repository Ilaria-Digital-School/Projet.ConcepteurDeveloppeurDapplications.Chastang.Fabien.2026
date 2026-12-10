# TP 3, exercice 1 : une classe mere, deux classes filles.
# Lancer : python3 exercice1.py


class Employe:
    def __init__(self, nom, salaire):
        self._nom = nom
        # Tiret bas : reserve a Employe et a ses filles (une convention en Python)
        self._salaire = salaire

    # Une propriete sans setter : le nom se lit, il ne s'ecrit pas
    @property
    def nom(self):
        return self._nom

    def changer_nom(self, nouveau_nom):
        if nouveau_nom.strip() == "":
            raise ValueError("Le nom est vide")
        self._nom = nouveau_nom

    def afficher_informations(self):
        return f"{self.nom}, {self._salaire} EUR"


class Developpeur(Employe):
    def __init__(self, nom, salaire, langage):
        super().__init__(nom, salaire)  # le constructeur de la mere fait sa part
        self.langage = langage

    def coder(self):
        return f"{self.nom} developpe en {self.langage}"


# Etape 12 : la seconde fille
class Designer(Employe):
    def __init__(self, nom, salaire, outil):
        super().__init__(nom, salaire)
        self.outil = outil

    def afficher_outil(self):
        return f"{self.nom} travaille avec {self.outil}"


dev = Developpeur("Florian", 3200, "Python")
print(dev.coder())                  # Florian developpe en Python
print(dev.afficher_informations())  # methode heritee : Florian, 3200 EUR

# Etape 9 : modifier le nom directement leve une AttributeError
try:
    dev.nom = "Autre"
    raise AssertionError("le nom aurait du etre protege")
except AttributeError as erreur:
    print("Refuse :", erreur)

dev.changer_nom("Florian Martin")
print(dev.nom)  # Florian Martin

designer = Designer("Ines", 3000, "Figma")
print(designer.afficher_outil())  # Ines travaille avec Figma

assert dev.coder() == "Florian Martin developpe en Python"
assert dev.afficher_informations() == "Florian Martin, 3200 EUR"
assert designer.afficher_outil() == "Ines travaille avec Figma"
print("TP3 exercice 1 : OK")
