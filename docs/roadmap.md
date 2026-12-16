# Silicon Vallis — Feuille de route de la refonte

Version initiale du 16 décembre 2026 · [Site public](https://silicon-vallis.fr/) · Emplacement prévu `docs/roadmap.md`

**Prochain ticket — SV-00.** Le diagnostic initial porte sur les pages publiques et l’accueil sur ordinateur. Le dépôt, le mobile, les conditions d’hébergement et la réception des messages restent à vérifier.

## 1. Objectif et décisions de départ

Obtenir des demandes qualifiées pour Loc Vallis et des missions de développement, y compris des interventions ponctuelles. Une demande est qualifiée lorsqu’une personne joignable décrit un besoin auquel Benjamin peut répondre. Un clic sur un bouton ne suffit pas.

**Positionnement retenu — Benjamin Masson, développeur web de proximité à Pernes-les-Fontaines, dans le Vaucluse.** Silicon Vallis s’adresse aux petites entreprises. Loc Vallis reste l’offre phare avec sa propre page. La boutique Spiruline Ventoux Luberon illustre le commerce en ligne et les outils de gestion. Les sites vitrines restent possibles au second plan.

| Visiteur | Ce qu’il doit comprendre | Parcours à privilégier |
|---|---|---|
| Propriétaire de gîte | Je peux accepter des réservations directes et connaître les coûts | Accueil → Loc Vallis → Demander une démonstration |
| Producteur ou commerçant | Je peux vendre et organiser mes expéditions | Accueil → Boutique SVL → Parler de ma boutique |
| Dirigeant de TPE | Je peux réduire les ressaisies et suivre mon activité | Accueil → Exemple de gestion → Décrire mon besoin |
| Professionnel déjà équipé | Je peux demander une modification limitée | Accueil → Intervention ponctuelle → Contact |

### Principes de réalisation

- Conserver l’architecture et les conventions du dépôt. Réutiliser les composants, styles et outils disponibles. Éviter une migration de framework, un CMS ou une base de données pour cette refonte.
- Écrire à la première personne, vouvoyer le lecteur. Employer « on » dans la signature. Remplacer le jargon commercial et technique par des actions observables.
- Conserver le Ventoux, le bleu foncé, le beige et le vert. Alterner photographies, captures et textes. Réserver les cartes aux trois prestations.
- Conserver les URL publiques et les liens entrants, y compris les ancres et les anciens liens de contact. Vérifier les chemins dans le dépôt avant de modifier les fichiers.
- Distinguer une réalisation livrée, un exemple de besoin et une option sur devis. Ne publier aucun résultat commercial, prix, délai, témoignage ou numéro inventé.
- Le périmètre concerne le site Silicon Vallis. Les applications Loc Vallis et SVL servent de références. Aucune modification de leur code ni de leurs données.

## 2. Tableau de suivi

Tenir ce tableau à jour dans le même changement que le ticket. États possibles — À faire, En cours, À valider, Bloqué, Terminé. En cas de blocage, préciser ce qui manque et poursuivre les tâches indépendantes. Un ticket validé localement peut rester en attente de vérification en production.

| Ticket | Livrable | Prérequis | État |
|---|---|---|---|
| SV-00 | Inventaire du dépôt et état initial | Aucun | À faire |
| SV-01 | Navigation et premier écran | 00 | À faire |
| SV-02 | Contact avec envoi direct | 00 | À faire |
| SV-03 | Accueil et interventions ponctuelles | 01 | À faire |
| SV-04 | Réalisations et étude de cas SVL | 00 | À faire |
| SV-05 | Offre Loc Vallis et calcul corrigé | 00 | À faire |
| SV-06 | Portrait et cohérence éditoriale | 01 | À faire |
| SV-07 | Recette et publication de la première version | 01 à 06 | À faire |
| SV-08 | Pages commerce et logiciels métier | 07 | À faire |
| SV-09 | Simulateur Loc Vallis | 05 et 07 | À faire |
| SV-10 | Bilan des demandes et ajustements | 07 + recul commercial | À faire |

**Premier jalon — SV-07.** Publier dès que les quatre parcours sont opérationnels. Les pages spécialisées et le simulateur peuvent suivre séparément. Commencer le suivi des contacts dès la publication.

## 3. Mode de travail avec Codex

### Prompt de démarrage à copier

> Lis les consignes AGENTS.md applicables et docs/roadmap.md. Traite uniquement SV-00. Inspecte le dépôt et les instructions de publication avant toute modification. Complète le diagnostic et le tableau de suivi dans docs/roadmap.md. Ne modifie pas le site pendant cet inventaire. Indique les commandes vérifiées, les décisions encore ouvertes et le prochain ticket réalisable.

### Prompt pour les tickets suivants

> Lis les consignes du dépôt et docs/roadmap.md. Traite uniquement le ticket SV-XX indiqué, en respectant les décisions déjà consignées. Vérifie l’état Git et préserve le travail en cours. Implémente le changement minimal complet, exécute les contrôles du ticket et les vérifications communes pertinentes. Mets à jour le tableau, le prochain ticket et le journal. Résume les fichiers modifiés, les tests réellement exécutés, leurs résultats et les points à valider. Propose un message de commit. Laisse le diff local pour relecture, sauf instruction contraire.

Remplacer SV-XX par l’identifiant choisi. Viser un commit cohérent par ticket. Avant tout push, vérifier si la branche déclenche une publication automatique. Ne jamais intégrer de secrets, de vraies demandes de prospects ou de données clients dans Git.

## 4. Première version

### SV-00 — Établir le point de départ

- [ ] Identifier branche, modifications locales, fichiers sources et générés, navigation partagée ou dupliquée, CSS, JavaScript, dépendances et ressources.
- [ ] Relever les commandes réellement disponibles pour lancer, construire et tester le site. Identifier l’hébergeur, la branche publiée, la procédure de retour à la version précédente et les possibilités d’envoi de formulaire.
- [ ] Cartographier les pages publiques, les liens externes, les paramètres de contact et l’ancre `#roi`. Vérifier notamment `/loc-vallis/`, `/realisations/`, `/qui-sommes-nous/`, `/contact/` et leurs variantes `index.html`.
- [ ] Examiner à 375 et 1 440 px les pages principales. Conserver des captures de référence hors des fichiers publiés. Distinguer les défauts préexistants.
- [ ] Inventorier logo, portrait, photo du Ventoux, captures publiques et captures d’administration anonymisées. Recenser ce qui manque.

**Livrable** — Compléter les lignes suivantes après inspection. Aucune modification visuelle.

| Information | Résultat vérifié |
|---|---|
| Sources et fichiers communs | À relever |
| Lancement et tests | À relever |
| Hébergement, publication et retour arrière | À relever |
| Solution de contact disponible | À relever |
| Ressources manquantes et anomalies initiales | À relever |

### SV-01 — Navigation et premier écran

- [ ] Afficher un logo horizontal lisible dans la navigation. À défaut, utiliser le symbole disponible et le nom en texte. Retirer le grand carré blanc du bandeau et les mentions au pluriel suggérant une équipe permanente.
- [ ] Menu commun — **Prestations · Loc Vallis · Réalisations · Qui suis-je ? · Me contacter**. Le logo revient à l’accueil. Conserver un seul accès au contact dans le menu. Depuis une autre page, Prestations doit rejoindre la bonne section de l’accueil.
- [ ] Conserver le Ventoux avec un voile assurant le contraste. Sur mobile, régler le cadrage et laisser les boutons passer à la ligne.
- [ ] Intégrer le texte de référence ci-dessous. Prévoir une ancre fonctionnelle pour Prestations dès ce ticket, même si la section existante est remplacée au ticket 03.

> **Développeur web de proximité · Vaucluse**
>
> **Une idée ? On la code.**
>
> Sites marchands, réservation en direct et logiciels sur mesure pour les petites entreprises.
>
> Je suis Benjamin Masson, développeur web à Pernes-les-Fontaines. Je peux ajouter un paiement en ligne à votre site ou développer une application complète pour votre entreprise.

Actions — **Parlons de votre projet** vers Contact et **Découvrir mes réalisations** vers Réalisations. Garder Loc Vallis accessible dans la navigation.

**Recette** — Un seul H1 sur l’accueil. Offre et localisation lisibles sans interaction. Vérifier menu mobile, clavier, focus, contraste, retour à l’accueil et destinations depuis les pages internes.

### SV-02 — Permettre l’envoi direct d’une demande

- [ ] Remplacer le formulaire qui ouvre un logiciel de messagerie. Privilégier la fonction de formulaire de l’hébergeur si elle existe. Sinon évaluer un service compatible avec le site statique ou un traitement serveur minimal déjà disponible. Documenter coût, destinataire, données transmises et limites avant activation.
- [ ] Afficher « Parlons de votre projet » et « Quelques lignes suffisent pour commencer. » Garder nom, courriel, téléphone facultatif et « Que souhaitez-vous faire ? ». Exiger au minimum un courriel valide et un message. Retirer budget et délai du premier échange.
- [ ] Accepter les anciens paramètres `activity` et `message` comme texte modifiable. Préserver la saisie manuelle. Pour les nouveaux liens, préférer un sujet court prédéfini. Ne pas placer les coordonnées du prospect dans une URL.
- [ ] Afficher **Envoyer ma demande**, un état d’attente, une confirmation après acceptation effective et une erreur compréhensible sans perte de saisie. Prévenir les doubles envois. Prévoir validation côté service et protection antispam proportionnée.
- [ ] Garder contact@silicon-vallis.fr visible et copiable. Ajouter un lien téléphonique uniquement avec un numéro professionnel confirmé. Vérifier la notice de confidentialité selon le traitement retenu. Aucun secret côté navigateur.

**Recette** — Tester sans messagerie installée, champs invalides, échec réseau, double clic, accents et préremplissage Loc Vallis. Utiliser des données fictives en test. Lors d’un essai autorisé vers la boîte de Benjamin, contrôler réception, contenu et possibilité de répondre au prospect. Distinguer acceptation technique et réception en boîte. Consigner ce qui reste à vérifier.

### SV-03 — Reconstruire l’accueil en six sections

Remplacer les blocs répétitifs « Pour qui ? », « Des situations que nous simplifions » et la présentation redondante de Loc Vallis. Ordre cible après intégration des tickets 04 et 06 :

1. Premier écran de SV-01.
2. **Ce que je peux développer pour vous** — trois cartes de même importance visuelle.
3. **Deux réalisations concrètes** — gîte puis boutique, captures et textes en alternance.
4. **Vous avez déjà un site internet ?** — interventions ponctuelles, bandeau bleu foncé.
5. **Moi aussi, je dirige une petite entreprise** — portrait et extrait de SV-06.
6. **Parlons de votre projet** — invitation courte, lien Contact et coordonnées vérifiées.

| Carte | Texte de départ | Destination initiale |
|---|---|---|
| Réservation en direct | Vos voyageurs consultent les disponibilités, calculent le prix du séjour et réservent sur votre site. | Découvrir Loc Vallis → page produit |
| Commerce en ligne | Vendez vos produits, encaissez les paiements et préparez vos expéditions depuis votre boutique. | Voir la boutique SVL → réalisation |
| Logiciels sur mesure | Vous recopiez les mêmes informations dans plusieurs fichiers ? Un outil partagé peut regrouper les demandes et suivre leur traitement. | Décrire mon besoin → contact |

**Texte du bandeau** — « On peut commencer par une petite intervention. Ajouter un acompte en ligne, créer un formulaire de devis, automatiser un courriel ou relier une boutique à un transporteur. Indiquez-moi l’adresse de votre site et ce que vous souhaitez changer. Je vérifierai ce qui est possible avec votre installation. »

Bouton **Me soumettre un besoin**. Ne promettre aucune compatibilité universelle. La demi-journée minimale et les prix hors Loc Vallis restent à confirmer avant publication.

**Recette** — Les trois besoins sont reconnaissables en parcourant les titres. Chaque bouton aboutit à une page existante. Sur mobile, l’ordre des textes reste logique sans les images. Aucun lien provisoire vide.

### SV-04 — Faire des réalisations une preuve du savoir-faire

- [ ] Présenter les deux projets sur l’accueil et développer les cas sur Réalisations. Créer une page dédiée à SVL selon les conventions du dépôt. Pour le gîte, renvoyer vers la page Loc Vallis afin d’éviter les doublons.
- [ ] **Gîte aux Angles** — montrer les étapes voyageur, puis la gestion des disponibilités, des tarifs et des demandes côté hôte. Lier [le site du gîte](https://www.gite-angles.fr/) et la démonstration sur demande. Ne pas lancer de réservation réelle.
- [ ] **Spiruline Ventoux Luberon** — titre proposé « J’ai développé la boutique dont j’avais besoin en tant que producteur. » Préciser qu’il s’agit de l’exploitation de Benjamin. Distinguer le travail de développement des contributions graphiques et conserver les crédits pertinents.
- [ ] Présenter trois situations concrètes du tableau ci-dessous. Vérifier ce qui est disponible sur la version publique avant de décrire le fonctionnement. Lier [la boutique](https://www.spiruline-ventoux-luberon.fr/) et **Parler de ma boutique**.
- [ ] Utiliser des captures recadrées et lisibles, avec légende et texte alternatif pertinent. Privilégier des données fictives côté administration. Écarter toute capture contenant identité, adresse, référence de paiement ou accès privé.

| Besoin de l’exploitation | Exemple à illustrer |
|---|---|
| Appliquer les offres commerciales sans calcul manuel | Lot fidélité, Duo de la Ferme, total du panier |
| Passer du paiement à l’expédition | Paiement Stripe, point relais, transmission des commandes payées à Sendcloud |
| Faciliter un nouvel achat | Historique et reconstruction du panier aux conditions actuelles |

**Recette** — Chaque cas expose un problème, la réponse apportée et une action pour le prospect. Vérifier les liens publics et l’absence de données privées. Aucune hausse des ventes ni économie de temps chiffrée sans mesure.

### SV-05 — Clarifier Loc Vallis et corriger la rentabilité

Ordre proposé — promesse, exemple réel, parcours voyageur et hôte, tarifs, simulation, questions fréquentes, démonstration.

> **Vos clients reviennent chaque année. Pourquoi payer à nouveau une commission ?**
>
> Avec Loc Vallis, vos voyageurs consultent vos disponibilités, réservent et paient directement sur votre site. Silicon Vallis ne prélève aucune commission sur vos réservations.

- [ ] Expliquer la coexistence avec les plateformes et la gestion des risques de double réservation. Indiquer clairement les opérations manuelles et les synchronisations effectivement disponibles.
- [ ] Montrer calendrier voyageur, calcul du séjour, gestion des demandes et modification des tarifs. Utiliser les captures disponibles sans retarder la correction des chiffres.
- [ ] Vérifier les packs affichés lors de l’audit — Essentiel 2 490 € HT, Standard 3 490 € HT, Premium 4 950 € HT. Confirmer logements inclus, options, application mobile, accompagnement et maintenance. Distinguer création, hébergement, domaine, frais de paiement et évolutions.
- [ ] Retirer les promesses d’amortissement en 63 jours et les raccourcis sur une saison partout, y compris sur l’accueil. Conserver l’ancre `#roi`. Afficher les prix en texte.
- [ ] Proposer **Demander une démonstration** puis **Étudier mon projet** avec sujet adapté et modifiable.

**Exemple statique à publier avant le simulateur** — Sur 200 nuitées annuelles qui auraient été commissionnées, si 30 % passent en direct, 60 nuitées évitent chacune 20 € de commission. Économie brute annuelle de 1 200 €. Pour 2 490 € d’investissement, le délai théorique est d’environ 2,1 ans avant les autres frais, à base fiscale comparable. L’exemple ne prédit aucun volume de réservations.

**Recette** — Recalculer les valeurs. Vérifier les trois packs, les mentions « sans commission » et les liens de devis depuis toutes les pages. Le lecteur doit pouvoir identifier ce qu’il paie aujourd’hui et ce qui restera à payer.

### SV-06 — Incarner Silicon Vallis

- [ ] Renommer le lien « Qui suis-je ? » en conservant l’URL historique. Utiliser un portrait naturel de Benjamin et un récit à la première personne.
- [ ] Relier journalisme à la compréhension et à la rédaction, exploitation agricole à la gestion quotidienne, développement à la réalisation d’outils. Vérifier la durée exacte de l’expérience journalistique avant de la chiffrer.
- [ ] Mentionner les collaborateurs mobilisables selon les projets. Réserver Ruby on Rails et les compétences techniques détaillées à un paragraphe destiné aux partenaires ou agences.
- [ ] Relire navigation, pied de page, titres, textes alternatifs et appels au contact pour harmoniser la voix.

**Extrait proposé pour l’accueil**

> Moi aussi, je dirige une petite entreprise. Après avoir travaillé dans la presse agricole, je suis devenu producteur de spiruline à Pernes-les-Fontaines. Depuis quinze ans, je cherche des clients, prépare des commandes et gère mon exploitation. Quand je développe un outil, je me pose la même question que pour ma ferme. Combien de temps ou d’argent va-t-il me faire gagner ?

**Recette** — Benjamin est identifiable dès l’accueil. La page personnelle renvoie vers une réalisation et le contact. Le récit reste cohérent avec le logo et les mentions légales.

### SV-07 — Recette et publication

- [ ] Exécuter les contrôles communs de la section 6 sur toutes les pages modifiées. Rejouer les quatre parcours du tableau initial sur mobile et ordinateur.
- [ ] Vérifier titres uniques, descriptions, hiérarchie des titres, URL canoniques, liens internes, aperçu de partage, sitemap et indexation selon les mécanismes existants. Éviter les doublons entre dossiers et variantes `index.html`.
- [ ] Vérifier les informations commerciales, les coordonnées, le traitement des données du formulaire et la réception d’un essai autorisé. Corriger les liens morts et toute promesse non étayée.
- [ ] Documenter la version précédente, le processus de publication et le retour arrière. Après validation, publier via le flux du dépôt. Vérifier le domaine public, les ressources, la navigation et le contact après déploiement.
- [ ] Inscrire date, version publiée, contrôles et réserves au journal. Ouvrir le suivi SV-10.

**Critère de lancement** — Les quatre profils trouvent un exemple ou une prestation pertinente et peuvent joindre Benjamin. En cas d’échec critique après publication, appliquer le retour arrière documenté selon les autorisations du projet. Les fonctionnalités de la phase suivante restent indépendantes.

## 5. Après la première publication

### SV-08 — Détailler les deux offres sur mesure

- [ ] **Commerce en ligne** — distinguer ajout de paiement, création de boutique et refonte. Décrire le traitement d’une commande jusqu’à l’expédition. Montrer le cas SVL et inviter à préciser le site existant.
- [ ] **Logiciels métier** — partir d’une tâche répétitive. Exemple illustratif à présenter comme tel : une demande de devis arrive par courriel, elle est recopiée dans un tableur, puis relancée manuellement. Montrer ce que changerait un suivi partagé avec statuts et rappels. Relier à un exemple réel de gestion côté hôte ou boutique.
- [ ] Pour chaque offre, préciser le déroulement du premier échange, les informations utiles au devis et la possibilité d’une mission courte. Garder les prix non validés hors ligne.
- [ ] Relier les cartes de l’accueil aux nouvelles pages, maintenir les liens directs vers les réalisations et vérifier les sujets de contact.

**Recette** — Chaque page permet de comprendre la prestation sans passer par l’accueil. Les exemples hypothétiques sont identifiés. Rejouer les parcours concernés et les contrôles de publication de SV-07.

### SV-09 — Simuler les économies de réservation directe

- [ ] Réutiliser la section `#roi`. Calcul local en JavaScript, sans envoi de données. Conserver l’exemple statique lisible si JavaScript est désactivé.
- [ ] Entrées — total annuel de nuitées qui auraient été commissionnées, part transférable en direct (0 à 100 %), commission évitée par nuitée, investissement initial, frais supplémentaires moyens par nuitée directe et frais fixes annuels supplémentaires. Ne pas recompter le nombre de logements.
- [ ] Indiquer la base fiscale utilisée. Présenter les hypothèses, les frais exclus et le caractère indicatif. Accepter les décimales françaises et refuser les valeurs négatives ou incohérentes.
- [ ] Afficher nuitées transférées, économie brute, économie après frais renseignés et délai estimé. Proposer **Étudier mon projet** sans subordonner le résultat à une saisie de coordonnées.

Formules, avec arrondi uniquement à l’affichage :

```text
nuitées directes supplémentaires = nuitées éligibles × pourcentage / 100
économie brute annuelle = nuitées directes supplémentaires × commission évitée
économie annuelle après frais = économie brute annuelle − (nuitées directes supplémentaires × frais unitaires) − frais fixes annuels
délai en années = investissement / économie annuelle après frais
```

Si l’économie après frais est nulle ou négative, afficher « L’investissement ne s’amortit pas avec ces hypothèses ». Ne pas effectuer la division.

| Nuitées | Part | Commission | Frais unitaires | Frais annuels | Gain annuel après frais | Délai pour 2 490 € |
|---:|---:|---:|---:|---:|---:|---:|
| 200 | 0 % | 20 € | 0 € | 0 € | 0 € | Aucun |
| 200 | 30 % | 20 € | 0 € | 0 € | 1 200 € | 2,08 ans |
| 200 | 30 % | 20 € | 2 € | 180 € | 900 € | 2,77 ans |
| 200 | 100 % | 20 € | 0 € | 0 € | 4 000 € | 0,62 an |
| 50 | 10 % | 20 € | 2 € | 180 € | −90 € | Aucun |

**Recette** — Tester le tableau, la saisie vide, 101 %, les nombres négatifs et la virgule décimale. Vérifier les annonces de résultat au clavier et l’absence de valeurs infinies. Appliquer SV-07 au périmètre modifié.

### SV-10 — Mesurer l’efficacité commerciale

- [ ] Dès la publication, tenir un relevé privé et simple des demandes. Champs utiles — date, canal, origine connue, besoin, demande qualifiée, devis, signature et montant HT. Garder les données de prospection hors du dépôt.
- [ ] À 30 jours, contrôler la réception effective, les questions récurrentes et les demandes hors cible. À 90 jours, comparer les prestations demandées, les devis et les signatures. Si les volumes sont faibles, présenter les nombres bruts et les retours qualitatifs.
- [ ] Si le trafic est connu, distinguer absence de visiteurs et absence de contacts. Ne pas ajouter de traceur par défaut. Ne pas assimiler clic téléphonique, ouverture du formulaire et message reçu.
- [ ] Choisir une modification prioritaire selon les observations et consigner son effet au bilan suivant.

**Livrable** — Un bilan agrégé et une décision argumentée. Exemple : si plusieurs propriétaires demandent comment éviter les doubles réservations, préciser cette réponse plus haut dans la page Loc Vallis.

## 6. Vérifications communes et passation

### Avant de clôturer un ticket

- [ ] Relire le diff et exécuter `git diff --check`. Lancer les tests et la construction du dépôt identifiés en SV-00. Consigner tout contrôle impossible à effectuer.
- [ ] Pour les changements visuels, vérifier 320, 375, 768 et 1 440 px. Contrôler absence de débordement horizontal, lisibilité, cadrage, tailles de boutons et navigation tactile. Distinguer émulation et appareil réel.
- [ ] Tester clavier, focus visible, menus, liens, libellés, erreurs et contraste. Vérifier que les animations ne laissent pas le contenu invisible en cas de panne du script.
- [ ] Optimiser les images, définir leurs dimensions, différer les visuels hors écran quand pertinent. Vérifier le chargement du premier écran et les erreurs de console.
- [ ] Vérifier les liens depuis les sous-pages et les anciennes URL. Ne pas exposer de données personnelles dans les captures ou le journal.
- [ ] Mettre à jour le tableau de suivi et le prochain ticket en tête du document. Ajouter une ligne au journal, avec les réserves éventuelles.

### Points à confirmer au fil des tickets

| Décision | Ticket | Solution en attendant |
|---|---|---|
| Logo définitif et portrait | 01, 06 | Identité textuelle et ressources existantes validées |
| Numéro professionnel et destinataire du formulaire | 02 | Conserver le courriel public, ne pas inventer de numéro |
| Conditions de l’hébergement et service d’envoi | 00, 02 | Comparer les possibilités existantes avant tout engagement payant |
| Visuels d’administration diffusables | 04, 05 | Captures publiques et descriptions vérifiées |
| Packs, coûts récurrents, calendriers et application mobile | 05 | Retirer les affirmations incertaines, confirmer avant publication |
| Minimum de facturation et tarifs hors Loc Vallis | 03, 08 | Mention « sur devis » |

### Journal de reprise

| Date | Ticket | Changements et décisions | Contrôles et réserves | Suite |
|---|---|---|---|---|
| 16/12/2026 | Cadrage | Positionnement et parcours retenus | Audit du site public, dépôt et mobile à examiner | SV-00 |
