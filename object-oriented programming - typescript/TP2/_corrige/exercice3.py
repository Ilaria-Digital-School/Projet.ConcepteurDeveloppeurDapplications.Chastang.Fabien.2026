# TP 2, exercice 3 : un compte bancaire qui se protege.
# Lancer : python3 exercice3.py


def est_refuse(action, erreur=ValueError):
    try:
        action()
        return False
    except erreur:
        return True


class CompteBancaire:
    def __init__(self, titulaire, solde_initial):
        if solde_initial < 0:
            raise ValueError("Le solde initial est negatif")
        self._titulaire = titulaire
        self._solde = solde_initial

    @property
    def titulaire(self):
        return self._titulaire

    # Une propriete sans setter : le solde se lit, il ne s'ecrit pas
    @property
    def solde(self):
        return self._solde

    def deposer(self, montant):
        if montant <= 0:
            raise ValueError("Un depot est superieur a 0")
        self._solde += montant

    # Un retrait refuse est un cas normal : la methode repond vrai ou faux
    def retirer(self, montant):
        if montant <= 0 or montant > self._solde:
            return False
        self._solde -= montant
        return True


compte = CompteBancaire("Alice", 500)

compte.deposer(200)
compte.deposer(50)
assert compte.solde == 750, "apres les depots"

assert compte.retirer(100) is True, "retrait accepte"
assert compte.retirer(650) is True, "retrait de tout le solde"
assert compte.solde == 0, "solde a zero"

# Un retrait superieur au solde echoue, et le solde ne bouge pas
assert compte.retirer(1) is False, "retrait superieur au solde"
assert compte.retirer(-20) is False, "retrait negatif"
assert compte.solde == 0, "le solde ne devient jamais negatif"

assert est_refuse(lambda: compte.deposer(0)), "depot nul"
assert est_refuse(lambda: CompteBancaire("Bob", -300)), "solde initial negatif"


# Ecrire dans le solde depuis l'exterieur leve une AttributeError
def ecrire_le_solde():
    compte.solde = 1000000


assert est_refuse(ecrire_le_solde, AttributeError), "le solde ne s'ecrit pas"
print(compte.titulaire, compte.solde)  # Alice 0
print("TP2 exercice 3 : OK")
