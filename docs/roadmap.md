# Silicon Vallis — Feuille de route de la refonte

Version initiale du 16 décembre 2026 · [Site public](https://silicon-vallis.fr/) · Emplacement prévu `docs/roadmap.md`

**État du projet — SV-01 et SV-02 terminés et publiés.** La navigation, la charte et le contact direct sont en ligne depuis la [PR #13](https://github.com/BnjAgri/silicon-vallis-site/pull/13), au commit `bc6b5ce`. **Prochain ticket — SV-03**, reconstruction de l’accueil.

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
- Conserver le Ventoux, le bleu encre et le vert olive. Le beige minéral `#f4f0e7` est la teinte de fond définitive de la charte validée. Les cartes conservent le blanc chaud `#fffdf8`. Le sauge de la section Contact est conservé. Les actions principales de contact utilisent le vert olive uni.
- Le cadre arrondi à pointillés olive est validé pour les grandes illustrations et captures. Laisser 24 px entre le cadre et le contenu qui le suit dans le même bloc, en tenant compte des gouttières existantes. Exclure les photos de bandeau, les logos, les pictogrammes et les petites images intégrées aux cartes. Alterner photographies, captures et textes. Réserver les cartes aux trois prestations.
- Conserver les URL publiques et les liens entrants, y compris les ancres et les anciens liens de contact. Vérifier les chemins dans le dépôt avant de modifier les fichiers.
- Distinguer une réalisation livrée, un exemple de besoin et une option sur devis. Ne publier aucun résultat commercial, prix, délai, témoignage ou numéro inventé.
- Le périmètre concerne le site Silicon Vallis. Les applications Loc Vallis et SVL servent de références. Aucune modification de leur code ni de leurs données.

## 2. Tableau de suivi

Tenir ce tableau à jour dans le même changement que le ticket. États possibles — À faire, En cours, À valider, Bloqué, Terminé. En cas de blocage, préciser ce qui manque et poursuivre les tâches indépendantes. Un ticket validé localement peut rester en attente de vérification en production.

| Ticket | Livrable | Prérequis | État |
|---|---|---|---|
| SV-00 | Inventaire du dépôt et état initial | Aucun | Terminé |
| SV-01 | Navigation et premier écran | 00 | Terminé |
| SV-02 | Contact avec envoi direct | 00 | Terminé |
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

- [x] Identifier branche, modifications locales, fichiers sources et générés, navigation partagée ou dupliquée, CSS, JavaScript, dépendances et ressources.
- [x] Relever les commandes réellement disponibles pour lancer, construire et tester le site. Identifier l’hébergeur, la branche publiée, la procédure de retour à la version précédente et les possibilités d’envoi de formulaire.
- [x] Cartographier les pages publiques, les liens externes, les paramètres de contact et l’ancre `#roi`. Vérifier notamment `/loc-vallis/`, `/realisations/`, `/qui-sommes-nous/`, `/contact/` et leurs variantes `index.html`.
- [x] Examiner à 375 et 1 440 px les pages principales. Conserver des captures de référence hors des fichiers publiés. Distinguer les défauts préexistants.
- [x] Inventorier logo, portrait, photo du Ventoux, captures publiques et captures d’administration anonymisées. Recenser ce qui manque.

**Livrable** — Compléter les lignes suivantes après inspection. Aucune modification visuelle.

| Information | Résultat vérifié |
|---|---|
| Sources et fichiers communs | Inventaire initial sur `new_UI` à `bf786a6` (PR #11). Base locale actualisée sur `915e1f6` (PR #12). Six pages HTML éditées directement, sans fichiers générés suivis. Accueil multipage avec navigation vers les pages internes. En-tête, navigation, pied de page et bandeaux copiés dans les cinq pages internes. Toutes chargent `assets/styles.css` et `assets/main.js`. Les six pages chargent aussi Bootstrap 5.3.3 et Bootstrap Icons 1.11.3 via jsDelivr. Réutiliser les liens d’évitement, la grille Bootstrap, le menu repliable, l’accordéon Loc Vallis, les libellés de champs et les visuels existants. Le JS commun renseigne le millésime, gère les animations et prépare le courriel sur la page Contact. |
| Lancement et tests | `python3 -m http.server 5173` depuis la racine. Aucune commande de build, installation de dépendances ou suite de tests déclarée. `node --check assets/main.js` réussi. Contrôles HTTP avec Python en local et `curl` en production, configuration et dernière construction Pages consultées avec `gh api`. Contrôles visuels en Chrome headless, émulation à 375 px et fenêtre à 1 440 px. |
| Hébergement, publication et retour arrière | GitHub Pages publie automatiquement la racine de `main` via `pages-build-deployment`, sur `silicon-vallis.fr` (`CNAME`). Construction et déploiement réussis sur `915e1f6`. Les trois fichiers restaurés servis en production sont identiques au correctif testé. [Déploiement GitHub Pages](https://github.com/BnjAgri/silicon-vallis-site/actions/runs/49782330670). HTTPS répond, HTTP répond aussi sans redirection lors du contrôle et l’option HTTPS forcé est désactivée. GitHub Pages sert des fichiers statiques et ne fournit pas de traitement de formulaire côté serveur. En cas de retour arrière autorisé, préparer un commit de réversion des changements concernés (pour une fusion, vérifier le parent de `main` avant `git revert -m 1`), le valider puis l’intégrer à `main`. Contrôler ensuite le résultat du workflow et les URL publiques. Retour arrière documenté, sans essai réel. [Source de publication GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). |
| Solution de contact disponible | L’accueil renvoie vers `/contact/`, qui prépare un `mailto:` avec un sujet fixe et requiert nom, courriel, activité et message. Le visiteur doit envoyer depuis son logiciel de messagerie. Aucun endpoint ni accusé de réception. Le préremplissage des anciens liens `activity` et `message` fonctionne à nouveau. Aucun message envoyé pendant l’audit. |
| Ressources manquantes et anomalies initiales | Logo carré `logo_v2.jpg` (1024 × 1024) et symbole `favicon.svg`. Portraits `profil-bm.jpg` (955 × 960) et `profil bm_v2.jpg` (110 × 110, utilisé actuellement), à valider avant réemploi. Photo `ventoux-banner.png` (1536 × 1024, 3,5 Mio). Captures publiques `capture_locvallis.jpg` et `svl.jpg`, aperçu `smartphone.png` (1,9 Mio) et photo de Pernes. Aucun logo horizontal ni capture d’administration anonymisée identifiée dans les fichiers suivis. Les captures d’administration de SVL et de Loc Vallis restent à fournir pour SV-04 et SV-05. |

#### Parcours vérifiés après la restauration

- Les six pages du sitemap et leurs variantes `index.html` répondent en HTTP 200 en local et en production. Conserver notamment `/loc-vallis/`, `/realisations/`, `/qui-sommes-nous/`, `/contact/` et `/mentions-legales/`. Les liens internes utilisent souvent les variantes explicites `index.html`.
- En production, à 375 et 1 440 px, l’accueil renvoie vers les pages internes, le menu mobile s’ouvre et l’accordéon Loc Vallis fonctionne. L’ancre `/loc-vallis/#roi` fait défiler la page jusqu’à l’exemple de rentabilité. Le préremplissage `activity` et `message` a été vérifié avec des données fictives. Conserver ces paramètres et la saisie manuelle en SV-02.
- L’accueil, Loc Vallis et les réalisations renvoient au [Gîte Anglès](https://www.gite-angles.fr/). Réalisations renvoie aussi à [Spiruline Ventoux Luberon](https://www.spiruline-ventoux-luberon.fr/). Ces deux sites ont répondu en HTTPS lors de l’inventaire initial.
- Les captures locales avant correction sont conservées dans `/tmp/silicon-vallis-sv00.SoASve/` et les captures de production après correction dans `/tmp/silicon-vallis-production.ZM4MvJ/`, hors dépôt. Les mentions légales ont été contrôlées par HTTP. Aucun appareil physique utilisé.

#### Anomalies corrigées par la PR #12

- La PR #11 avait réintroduit le thème sombre de la première version et supprimé les styles communs utilisés par les pages internes. La PR #12 restaure l’accueil multipage, la palette bleu, beige et vert, la photo du Ventoux, la lisibilité des menus et boutons observés et la déclaration du favicon. Le débordement de Qui sommes-nous constaté à 375 px n’a plus été reproduit.
- Le retour du JavaScript commun rétablit le préremplissage du contact. Le formulaire factice de l’accueil a disparu avec la restauration de l’accueil multipage.

#### Défauts résiduels et décisions

- **SV-01** — Le logo carré occupe encore une place importante dans les bandeaux, surtout à 375 px. Harmoniser le menu et le premier écran, revoir le cadrage mobile du Ventoux et installer l’ancre Prestations prévue par le ticket.
- **SV-02** — L’envoi dépend toujours d’un logiciel de messagerie. Le service d’envoi, la boîte destinataire et la réception restent à valider.
- **SV-04 et SV-05** — Captures d’administration anonymisées à fournir. Les visuels lourds relevés dans l’inventaire restent à optimiser selon les pages concernées.
- **SV-07** — Rejouer les contrôles de publication et intégrer un contrôle complet du contraste à la recette. La vérification de restauration a porté sur la lisibilité des parcours aux deux largeurs testées.

#### Décisions pour le contact

| Option | Effort et limites |
|---|---|
| Conserver GitHub Pages et ajouter un service de formulaire tel que Formspree | Un formulaire HTML peut transmettre les champs à un endpoint externe sans logiciel de messagerie. Le forfait gratuit documenté permet 50 soumissions par mois, deux adresses liées et une fenêtre de consultation de 30 jours. Cette fenêtre ne constitue pas un délai d’effacement. Le prestataire reçoit les coordonnées et le message. Avant activation, valider le destinataire, le coût au-delà du quota, la conservation, la suppression, la notice de confidentialité et les réglages antispam. [Limites Formspree](https://help.formspree.io/articles/account-management/account-limits) · [Protection antispam](https://help.formspree.io/articles/troubleshooting/how-to-prevent-spam). |
| Conserver GitHub Pages et déployer un endpoint indépendant | Par exemple, une fonction séparée sur Cloudflare peut valider la demande et appeler un service transactionnel. Prévoir validation serveur, limitation de débit, configuration d’origine, secrets côté serveur et suivi de la réception. Le quota de la fonction et le coût de l’envoi sont distincts. Aucun endpoint réutilisable n’a été identifié dans ce dépôt. [Tarification Cloudflare Workers](https://developers.cloudflare.com/workers/platform/pricing/). |
| Changer d’hébergeur pour une fonction de formulaire intégrée | Possible avec Netlify Forms. Implique une migration de la publication et du domaine, ainsi que la vérification des quotas de l’offre choisie. À envisager si le changement d’hébergement est décidé. [Documentation Netlify Forms](https://docs.netlify.com/manage/forms/setup/). |

**Suite de l’inventaire** — Voir SV-02 pour le choix du prestataire, la configuration et la recette de réception.

### SV-01 — Navigation et premier écran

- [x] Afficher un logo horizontal lisible dans la navigation. À défaut, utiliser le symbole disponible et le nom en texte. Retirer le grand carré blanc du bandeau et les mentions au pluriel suggérant une équipe permanente.
- [x] Menu commun — **Prestations · Loc Vallis · Réalisations · Qui suis-je ? · Me contacter**. Le logo revient à l’accueil. Conserver un seul accès au contact dans le menu. Depuis une autre page, Prestations doit rejoindre la bonne section de l’accueil.
- [x] Conserver le Ventoux avec un voile assurant le contraste. Sur mobile, régler le cadrage et laisser les boutons passer à la ligne.
- [x] Intégrer le texte de référence ci-dessous. Prévoir une ancre fonctionnelle pour Prestations dès ce ticket, même si la section existante est remplacée au ticket 03.

> **SILICON VALLIS**
>
> **Développeur web de proximité en Vaucluse**
>
> **Une idée ? On la code.**
>
> Sites marchands, réservation en direct et logiciels sur mesure pour les petites entreprises.
>
> Je suis Benjamin Masson, développeur web à Pernes-les-Fontaines. Je peux ajouter un paiement en ligne à votre site ou développer une application complète pour votre entreprise.

Actions — **Parlons de votre projet** vers Contact et **Découvrir mes réalisations** vers Réalisations. Garder Loc Vallis accessible dans la navigation.

**Recette** — Un seul H1 sur l’accueil. Offre et localisation lisibles sans interaction. Vérifier menu mobile, clavier, focus, contraste, retour à l’accueil et destinations depuis les pages internes.

**État local —** Les six menus affichent `images/silicon-vallis-logo.webp` à 220 px sur mobile et 270 px sur ordinateur. Le WebP transparent de 600 × 198 px a été recadré à partir du fichier HD conservé et encodé sans perte après redimensionnement. Le premier écran affiche SILICON VALLIS au-dessus de la localisation et conserve sa composition. Sur mobile, le sommet du Ventoux apparaît au-dessus des textes et le voile s’assombrit derrière la copie. Les textes validés sont visibles dès le chargement. L’ancre `/#prestations` rejoint l’actuelle section Offres et pourra être reprise en SV-03. Les URL de « Qui suis-je ? » et les anciens liens de contact sont conservés.

**Contrôles —** Chrome à 320, 375, 576, 768, 991, 992 et 1 440 px. Navigation commune sur les six pages, ouverture au clavier et focus visible sur mobile, ancre Prestations depuis l’accueil et une page interne, destinations des liens et absence de débordement horizontal. Les variantes `index.html`, l’ancre `#roi` et le préremplissage Contact ont été contrôlés en local avec des données fictives. Aucun test sur appareil physique ni en production. Logo chargé et dimensions vérifiées sur les six pages. Captures finales à 375 et 1 440 px dans `/tmp/silicon-vallis-sv01-final.zV6wfg/`. Version validée et publiée par la [PR #13](https://github.com/BnjAgri/silicon-vallis-site/pull/13).

### SV-02 — Permettre l’envoi direct d’une demande

- [x] Remplacer le formulaire qui ouvre un logiciel de messagerie. Privilégier la fonction de formulaire de l’hébergeur si elle existe. Sinon évaluer un service compatible avec le site statique ou un traitement serveur minimal déjà disponible. Documenter coût, destinataire, données transmises et limites avant activation.
- [x] Afficher « Parlons de votre projet » et « Quelques lignes suffisent pour commencer. » Garder nom, courriel, téléphone facultatif et « Que souhaitez-vous faire ? ». Exiger au minimum un courriel valide et un message. Retirer budget et délai du premier échange.
- [x] Accepter les anciens paramètres `activity` et `message` comme texte modifiable. Préserver la saisie manuelle. Pour les nouveaux liens, préférer un sujet court prédéfini. Ne pas placer les coordonnées du prospect dans une URL.
- [x] Afficher **Envoyer ma demande**, un état d’attente, une confirmation après acceptation effective et une erreur compréhensible sans perte de saisie. Prévenir les doubles envois. Préparer la validation côté service et la protection antispam proportionnée.
- [x] Garder contact@silicon-vallis.fr visible et copiable. Ajouter un lien téléphonique uniquement avec un numéro professionnel confirmé. Vérifier la notice de confidentialité selon le traitement retenu. Aucun secret côté navigateur.

**Recette** — Tester sans messagerie installée, champs invalides, échec réseau, double clic, accents et préremplissage Loc Vallis. Utiliser des données fictives en test. Lors d’un essai autorisé vers la boîte de Benjamin, contrôler réception, contenu et possibilité de répondre au prospect. Distinguer acceptation technique et réception en boîte. Consigner ce qui reste à vérifier.

#### Comparatif des offres gratuites

| Service | Quota et antispam | Données et décision |
|---|---|---|
| Formspree | 50 demandes par mois, deux adresses de notification liées. Filtrage standard, champ piège, restriction de domaine et validation des champs dans Workflow. | **Retenu.** Quota renouvelé, aucune dépendance ajoutée et validation serveur configurable sur la formule gratuite. Formspree stocke les demandes et les transmet à la boîte cible. La consultation gratuite des 30 derniers jours ne vaut pas effacement. Traitement possible aux États-Unis. Formspree déclare utiliser des clauses contractuelles types. [Quotas](https://help.formspree.io/articles/account-management/account-limits/) · [Antispam](https://help.formspree.io/articles/troubleshooting/how-to-prevent-spam) · [Validation](https://help.formspree.io/articles/building-your-form/getting-started-with-workflow) · [Confidentialité](https://formspree.io/legal/privacy-policy/) · [Sécurité et transferts](https://formspree.io/security/). |
| Web3Forms | 250 demandes par mois, protection serveur, champ piège et hCaptcha. Restriction par domaine payante. | Alternative si le volume dépasse 50 demandes par mois. La politique de confidentialité actuelle décrit un stockage jusqu’à trois ans, avec une durée plus courte possible ou une suppression anticipée, et un accord de traitement avec garanties pour les transferts. La fenêtre de consultation gratuite de 30 jours est distincte. [Tarifs et protections](https://web3forms.com/pricing) · [Confidentialité et accord de traitement](https://web3forms.com/privacy). |
| Formspark | 250 demandes gratuites au total, puis achat de crédits. Filtrage standard, champ piège et restriction de domaine. | Accord de sous-traitance public, stockage en Irlande et en Allemagne, certains sous-traitants hors EEE. Le quota initial ne se renouvelle pas. [Tarifs](https://www.formspark.io/pricing/) · [Antispam](https://documentation.formspark.io/setup/spam-protection.html) · [Confidentialité](https://formspark.io/legal/privacy-policy/) · [Accord de traitement](https://www.formspark.io/legal/dpa/). |
| FormSubmit | Soumissions annoncées illimitées, activation du destinataire, reCAPTCHA et champ piège. | Archivage annoncé de 30 jours. Les documents officiels consultés donnent moins de détails sur le contrat de sous-traitance et le lieu de traitement. [Offre et protections](https://formsubmit.co/documentation) · [Confidentialité](https://formsubmit.co/privacy.pdf). |

#### Intégration et activation

- Le site reste sur GitHub Pages. Le script existant envoie uniquement les champs du formulaire à Formspree par HTTPS. Le courriel et le message sont obligatoires. Le nom et le téléphone sont facultatifs. L’activité des anciens liens Loc Vallis s’ajoute comme texte modifiable au message. La saisie est conservée en cas d’erreur. Le courriel public reste visible, y compris si JavaScript est désactivé.
- L’URL publique `https://formspree.io/f/xyejpdye` fournie après création du formulaire est renseignée dans `contact/index.html`. La réception à l’adresse **Target Email** `contact@silicon-vallis.fr` a été confirmée par le commanditaire. L’identifiant de formulaire est public. Aucun identifiant d’administration ni secret n’entre dans le dépôt. L’envoi reste désactivé sans URL complète. [Configuration HTML](https://help.formspree.io/articles/building-your-form/building-an-html-form/) · [Destinataire](https://help.formspree.io/articles/form-and-project-settings/changing-a-form-email-address/).
- Dans **Workflow**, configurer `email` en type Email obligatoire et `message` en type Text obligatoire, de longueur maximale 3 000 caractères. Vérifier la notification vers le destinataire et le champ Reply-To. Conserver le filtrage standard et le champ piège. En production, renseigner `silicon-vallis.fr` dans **Restrict to Domain**. Si un défi reCAPTCHA est imposé par le réglage choisi, vérifier sa compatibilité avec l’envoi asynchrone avant ouverture. [Restriction de domaine](https://help.formspree.io/articles/form-and-project-settings/restrict-to-domain/) · [Reply-To](https://help.formspree.io/articles/building-your-form/email-reply-to-address/) · [reCAPTCHA](https://help.formspree.io/articles/form-and-project-settings/recaptcha-settings/).
- Pour le suivi du service, conserver l’accord de traitement applicable au compte, la notice de confidentialité ajoutée aux mentions légales et la procédure de suppression des demandes dans Formspree et dans la messagerie. La fenêtre gratuite d’affichage de 30 jours implique de traiter les suppressions pendant cette fenêtre ou de convenir d’une procédure avec le prestataire. Le HTTPS forcé est actif côté GitHub Pages. [Information des personnes](https://www.cnil.fr/fr/informer-les-personnes).
- La confirmation à l’écran indique l’acceptation par le service. Au-delà du quota, Formspree peut enregistrer une demande sans notifier la boîte cible. Surveiller les alertes et la file **Over Limit**, puis retraiter les demandes lorsqu’il reste du quota. La réception réelle est confirmée par le commanditaire. Lors de la recette finale, vérifier le contenu reçu, les accents et la réponse au bon courriel. [Dépassement du quota](https://help.formspree.io/articles/form-and-project-settings/over-limit-submissions).

**Recette locale simulée —** Chrome à 320, 375 et 1 440 px. Formulaire sans configuration, accès au courriel sans JavaScript, préremplissage Loc Vallis, validation de la saisie, attente, double envoi, réponse de succès, échecs HTTP et réseau et délai expiré. Les requêtes vers Formspree ont été bloquées pendant les simulations. Les contrôles de production sont consignés ci-dessous.

**Retouches graphiques —** Contact reprend le fond sauge `#EDF1EC`, un formulaire blanc aux bordures gris-vert `#C6CEC5` et le bouton vert olive de la palette. Le hero Ventoux est plus court. Sur ordinateur, le formulaire occupe deux tiers de la largeur et l’encart Loc Vallis reste dans une colonne latérale allégée. Les changements de présentation sont limités à Contact. La présentation a été validée et publiée avec la charte définitive.

**Recette en production —** Le déploiement GitHub Pages `bc6b5ce` est réussi. La page Contact répond en HTTPS avec un certificat valide. Le HTTPS forcé est actif et l’accès HTTP redirige en 301 vers HTTPS. À 375 et 1 440 px, le formulaire public est actif, utilise le point d’envoi Formspree attendu et préremplit correctement les demandes Loc Vallis avec des données fictives. Le commanditaire a confirmé la réception de messages réels sur `contact@silicon-vallis.fr`. Aucun nouvel envoi n’a été effectué pendant les contrôles de publication. Les en-têtes Reply-To et les accents du courriel reçu n’ont pas été contrôlés indépendamment. [Workflow GitHub Pages](https://github.com/BnjAgri/silicon-vallis-site/actions/runs/49855042952).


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
| Numéro professionnel et Reply-To | 07 | Réception confirmée à `contact@silicon-vallis.fr`. Vérifier l’adresse de réponse à la prochaine recette du parcours |
| Activation de Formspree et traitement des demandes | 02 | Offre gratuite retenue. Renseigner l’URL publique après validation du compte et de la notice |
| Visuels d’administration diffusables | 04, 05 | Captures publiques et descriptions vérifiées |
| Packs, coûts récurrents, calendriers et application mobile | 05 | Retirer les affirmations incertaines, confirmer avant publication |
| Minimum de facturation et tarifs hors Loc Vallis | 03, 08 | Mention « sur devis » |

### Journal de reprise

| Date | Ticket | Changements et décisions | Contrôles et réserves | Suite |
|---|---|---|---|---|
| 16/12/2026 | Cadrage | Positionnement et parcours retenus | Audit du site public, dépôt et mobile à examiner | SV-00 |
| 16/12/2026 | SV-00 | Inventaire de `new_UI` à `bf786a6`, publication GitHub Pages et solutions de contact documentées | Pages et variantes vérifiées en local et en production. Captures locales à 375 et 1 440 px. Service, destinataire et réception à valider en SV-02 | SV-01 |
| 16/12/2026 | SV-00 | Incident de production corrigé par la [PR #12](https://github.com/BnjAgri/silicon-vallis-site/pull/12), puis intégration de `main` à `new_UI` | Déploiement `915e1f6` vérifié, fichiers publics identiques et parcours contrôlés à 375 et 1 440 px. Défauts résiduels consignés | SV-01 |
| 16/12/2026 | SV-01 | Navigation commune, marque horizontale et premier écran Ventoux sur `new_UI` | Recette Chrome locale de 320 à 1 440 px, validation graphique en attente | Validation de SV-01 |
| 16/12/2026 | SV-01 | Intégration du logo HD optimisé, signature SILICON VALLIS dans le premier écran et nouveau cadrage du Ventoux sur mobile | Recette Chrome de 320 à 1 440 px et captures à 375 et 1 440 px | Validation de SV-01 |
| 16/12/2026 | SV-02 | Formspree gratuit retenu et formulaire intégré localement avec notice de confidentialité | Réponses simulées sur mobile et ordinateur. URL publique renseignée et réception réelle confirmée par le commanditaire. Reply-To à vérifier | Validation de SV-02 |
| 16/12/2026 | SV-02 | Retouches visuelles isolées sur Contact, en conservant le parcours Formspree | Contrôles de rendu et de clavier de 320 à 1 440 px. Captures locales pour validation | Validation graphique de SV-02 |
| 16/12/2026 | SV-01, SV-02 | Navigation, contact direct et charte définitive publiés par la [PR #13](https://github.com/BnjAgri/silicon-vallis-site/pull/13) | Six pages vérifiées à 375 et 1 440 px. HTTPS forcé et redirection 301 vérifiés. Réception Formspree confirmée par le commanditaire | SV-03 |
