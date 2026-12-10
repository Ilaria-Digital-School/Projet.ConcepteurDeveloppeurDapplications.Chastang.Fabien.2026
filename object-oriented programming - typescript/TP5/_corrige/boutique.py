# TP 5, pour aller plus loin : la boutique en ligne et ses quatre patterns.
# Lancer : python3 boutique.py
from abc import ABC, abstractmethod


# ---------- Factory : creer la livraison ----------

class Livraison(ABC):
    @abstractmethod
    def nom(self):
        ...

    @abstractmethod
    def frais(self):
        ...


class LivraisonStandard(Livraison):
    def nom(self):
        return "Standard"

    def frais(self):
        return 4.9


class LivraisonExpress(Livraison):
    def nom(self):
        return "Express"

    def frais(self):
        return 9.9


class PointRelais(Livraison):
    def nom(self):
        return "Point relais"

    def frais(self):
        return 2.9


# Le quatrieme moyen de livraison, ajoute apres coup : une classe de plus
class LivraisonVelo(Livraison):
    def nom(self):
        return "Coursier a velo"

    def frais(self):
        return 6.5


class FabriqueLivraison:
    @staticmethod
    def creer(type_livraison):
        if type_livraison == "standard":
            return LivraisonStandard()
        if type_livraison == "express":
            return LivraisonExpress()
        if type_livraison == "relais":
            return PointRelais()
        if type_livraison == "velo":  # le seul cas ajoute
            return LivraisonVelo()
        raise ValueError(f"Livraison inconnue : {type_livraison}")


# ---------- Strategy : calculer le montant ----------

class Tarification(ABC):
    @abstractmethod
    def appliquer(self, total):
        ...


class TarifNormal(Tarification):
    def appliquer(self, total):
        return total


class TarifPremium(Tarification):
    def appliquer(self, total):
        return total * 0.9


class TarifEntreprise(Tarification):
    def appliquer(self, total):
        return total * 0.8


# ---------- Observer : prevenir quand l'etat change ----------

class Abonne(ABC):
    @abstractmethod
    def notifier(self, etat):
        ...


class EnvoiEmail(Abonne):
    def __init__(self):
        self.envoyes = []

    def notifier(self, etat):
        self.envoyes.append(f"E-mail : votre commande est {etat}")


class MiseAJourStock(Abonne):
    def __init__(self):
        self.mouvements = 0

    def notifier(self, etat):
        if etat == "payee":
            self.mouvements += 1


# Le troisieme abonne, ajoute apres coup : aucune classe existante n'a change
class Journal(Abonne):
    def __init__(self):
        self.lignes = []

    def notifier(self, etat):
        self.lignes.append(etat)


# ---------- Singleton : les parametres de la boutique ----------

class Parametres:
    _instance = None

    def __init__(self):
        self.devise = "EUR"

    # Python n'a pas de constructeur prive : passer par get_instance est une convention
    @staticmethod
    def get_instance():
        if Parametres._instance is None:
            Parametres._instance = Parametres()
        return Parametres._instance


# ---------- La commande assemble le tout ----------

class Commande:
    def __init__(self, total_articles, tarification, livraison):
        self._total_articles = total_articles
        self._tarification = tarification
        self._livraison = livraison
        self._abonnes = []
        self._etat = "creee"

    @property
    def etat(self):
        return self._etat

    def abonner(self, abonne):
        self._abonnes.append(abonne)

    def changer_etat(self, etat):
        self._etat = etat
        for abonne in self._abonnes:
            abonne.notifier(etat)

    # La commande ne sait ni quelle remise ni quelle livraison : elle delegue
    def montant(self):
        brut = self._tarification.appliquer(self._total_articles) + self._livraison.frais()
        return round(brut, 2)  # arrondi au centime

    def resume(self):
        devise = Parametres.get_instance().devise
        return f"{self.montant()} {devise}, livraison {self._livraison.nom()}"


# ---------- Le programme principal ----------

email = EnvoiEmail()
stock = MiseAJourStock()
journal = Journal()

commande = Commande(100, TarifPremium(), FabriqueLivraison.creer("express"))
commande.abonner(email)
commande.abonner(stock)
commande.abonner(journal)

print(commande.resume())  # 99.9 EUR, livraison Express

commande.changer_etat("payee")
commande.changer_etat("expediee")
print(email.envoyes)

assert commande.montant() == 99.9, "premium et express : 90 + 9.90"
assert Commande(100, TarifNormal(), FabriqueLivraison.creer("relais")).montant() == 102.9
assert Commande(100, TarifEntreprise(), FabriqueLivraison.creer("velo")).montant() == 86.5
assert len(email.envoyes) == 2, "deux e-mails"
assert stock.mouvements == 1, "le stock ne bouge qu'au paiement"
assert journal.lignes == ["payee", "expediee"], "le journal recoit tout"
assert commande.etat == "expediee"
assert Parametres.get_instance() is Parametres.get_instance(), "une seule instance"

try:
    FabriqueLivraison.creer("drone")
    raise AssertionError("livraison inconnue : aurait du etre refusee")
except ValueError:
    pass
print("TP5 boutique : OK")
