# Silicon Vallis — Consignes pour Codex

Le site doit susciter des demandes pour Loc Vallis et des missions de développement, même ponctuelles. Les applications Loc Vallis et SVL servent uniquement de références.

## Travailler par ticket

- Dans `docs/roadmap.md`, consulte le ticket demandé, ses prérequis, les décisions et contrôles applicables. Lis le dernier état de reprise si nécessaire. Évite de relire toute la roadmap à chaque intervention.
- Vérifie la branche, le HEAD et l’état Git. Préserve les modifications existantes. Pour un audit, respecte le périmètre de lecture et les éventuels livrables demandés.
- Livre le changement le plus simple qui couvre le besoin. Réutilise l’architecture, les styles et les outils du dépôt. Regroupe les corrections liées. Tranche les détails réversibles sans multiplier les validations.
- Avant d’ajouter une dépendance ou un service, explique la limite de l’existant. Pour une intégration, vérifie la documentation officielle pertinente.
- Préserve les URL, les anciens liens de contact et les textes validés. Écris au « je » et vouvoie le visiteur. N’invente aucune promesse commerciale.

## Vérifier et livrer

- Teste le parcours modifié et ses régressions directes. Pour le visuel, contrôle les ressources réellement servies et le rendu mobile et ordinateur.
- Actualise le suivi, le journal et le prochain ticket dans la roadmap si l’état évolue. Distingue les tests locaux, simulés et en production. Signale les limites et propose un message de commit.
- Par défaut, laisse le diff local pour relecture. Fusion, push, publication, modification distante et envoi réel exigent une autorisation explicite. Avant un push, vérifie le déploiement automatique. Publie uniquement une version validée de la branche principale.

## Protéger les données

Utilise des données fictives. Évite toute commande exposant secrets ou données personnelles, même en lecture seule. Vérifie uniquement la présence des variables. En cas d’exposition, interromps l’opération concernée et signale l’incident sans reproduire la valeur.
