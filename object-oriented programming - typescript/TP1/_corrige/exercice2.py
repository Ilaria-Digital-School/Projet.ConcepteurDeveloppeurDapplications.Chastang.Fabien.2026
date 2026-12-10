# TP 1, exercice 2 : les etudiants d'une ecole.
# Lancer : python3 exercice2.py


class Etudiant:
    def __init__(self, nom, promotion):
        self.nom = nom
        self.promotion = promotion
        # Une liste par etudiant : elle se cree ici, dans le constructeur
        self.notes = []

    def afficher_informations(self):
        return f"{self.nom} ({self.promotion}), {len(self.notes)} note(s)"

    def ajouter_note(self, note):
        self.notes.append(note)

    def calculer_moyenne(self):
        # Choix : un etudiant sans note a 0 de moyenne (et pas une division par zero)
        if not self.notes:
            return 0
        return sum(self.notes) / len(self.notes)


etudiant1 = Etudiant("Amina", "CDA 2026")
etudiant2 = Etudiant("Lucas", "CDA 2026")

etudiant1.ajouter_note(14)
etudiant1.ajouter_note(16)
etudiant2.ajouter_note(9)
etudiant2.ajouter_note(12)
etudiant2.ajouter_note(15)

print(etudiant1.afficher_informations(), etudiant1.calculer_moyenne())  # 15.0
print(etudiant2.afficher_informations(), etudiant2.calculer_moyenne())  # 12.0

assert etudiant1.calculer_moyenne() == 15
assert etudiant2.calculer_moyenne() == 12
assert Etudiant("Nouveau", "CDA 2026").calculer_moyenne() == 0, "aucune note"
print("TP1 exercice 2 : OK")
