# TP 3, exercice 3 : la surcharge, version Python.
# Lancer : python3 exercice3.py


class Employe:
    def __init__(self, nom, salaire):
        self.nom = nom
        self._salaire = salaire

    # Python n'a pas de surcharge : une seule methode, des valeurs par defaut
    def calculer_salaire(self, prime=0, bonus=0):
        return self._salaire + prime + bonus


employe = Employe("Florian", 3200)
print(employe.calculer_salaire())          # 3200
print(employe.calculer_salaire(300))       # 3500
print(employe.calculer_salaire(300, 150))  # 3650

assert employe.calculer_salaire() == 3200, "sans argument"
assert employe.calculer_salaire(300) == 3500, "avec la prime"
assert employe.calculer_salaire(300, 150) == 3650, "avec la prime et le bonus"
print("TP3 exercice 3 : OK")
