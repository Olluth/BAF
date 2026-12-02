'use strict';
/*
 * FR/EN translations, loaded on every page before the other scripts.
 * Static text: add data-i18n="key" (or data-i18n-placeholder) to the element.
 * From JS: t('key', { var }) replaces {var} placeholders. Missing EN strings fall back to FR.
 * Switching language fires a 'langchange' event so scripts can re-render.
 * Also wires the mobile hamburger menu, since every page loads this file.
 */

const LANG_KEY = 'baf-lang';
const DEFAULT_LANG = 'fr';

const translations = {
  fr: {
    // Page titles
    'page.title.index': 'BAF TCG Association',
    'page.title.about': 'La BAF | BAF TCG',
    'page.title.events': 'Événements | BAF TCG',
    'page.title.news': 'Actualités | BAF TCG',
    'page.title.contact': 'Contact | BAF TCG',
    'page.title.resources': 'Ressources | BAF TCG',
    'page.title.tournament': 'Suivi de tournoi | BAF TCG',
    'page.title.admin': 'Admin | BAF TCG',

    // Navigation
    'nav.about': "L'Asso",
    'nav.events': 'Événements',
    'nav.news': 'Actualités',
    'nav.resources': 'Ressources',
    'nav.contact': 'Contact',
    'nav.tracker': 'Suivi de tournoi',
    'nav.install': "Installer l'app",
    'pwa.iosHelp': "Pour installer l'app : touchez le bouton Partager, puis « Sur l'écran d'accueil ».",

    // About
    'about.eyebrow': 'Association',
    'about.title': 'La BAF',
    'about.welcome': 'Bienvenue à La BAF ! 🃏✨',
    'about.desc': "Créée par et pour des passionné·e·s, la BAF est une association dédiée au Jeu de Cartes à Collectionner (TCG) Flesh & Blood. Notre philosophie est simple : promouvoir le jeu, encourager l'entraide et créer un espace accueillant aussi bien pour les joueur·euse·s débutant·e·s que pour les compétiteur·rice·s assidu·e·s !",
    'about.discord.before': 'Rejoins le Discord de la communauté bordelaise',
    'about.discord.link': 'ici',
    'about.discord.after': 'pour découvrir nos actions détaillées !',
    'about.join.title': 'Rejoindre la BAF',
    'about.join.desc': "Participez à nos événements hebdomadaires ou contactez-nous pour en savoir plus sur l'adhésion à l'association.",
    'about.join.cta': 'Nous contacter',

    // Events
    'events.eyebrow': 'Événements',
    'events.title': 'Événements',
    'events.weekly': 'Rendez-vous hebdomadaires',
    'events.card2.title': 'Armory du mardi',
    'events.card2.desc': 'Chaque mardi à 19h30 — Decaféine',
    'events.card3.title': 'Armory du jeudi',
    'events.card3.desc': 'Chaque jeudi à 19h30 — Artefact',
    'events.card4.title': 'Jeu libre SAGE',
    'events.card4.desc': 'Chaque vendredi à 19h30 — Artefact',
    'events.club': 'Agenda de la BAF',
    'lss.heading': 'Circuit officiel Flesh and Blood',
    'lss.nextCalling': 'Prochain Calling en Europe',
    'lss.nextEurope': 'Prochain événement officiel en Europe',
    'lss.europe': 'Europe',
    'lss.world': 'Monde entier',
    'lss.kind.all': 'Tous',
    'lss.kind.calling': 'Calling',
    'lss.kind.protour': 'Pro Tour',
    'lss.kind.premiere': 'World Premiere',
    'lss.kind.championship': 'Championnats',
    'lss.kind.world': 'Championnat du monde',
    'lss.kind.nationals': 'Championnat national',
    'lss.kind.battlehardened': 'Battle Hardened',
    'lss.kind.wcq': 'WCQ',
    'lss.kind.other': 'Officiel',
    'lss.ongoing': 'en cours',
    'lss.tomorrow': 'demain',
    'lss.inDays': 'dans {n} jours',
    'lss.regOpens': 'Inscriptions le {date}',
    'lss.regOpen': 'Inscriptions ouvertes',
    'lss.register': 'S’inscrire',
    'lss.details': 'Voir sur fabtcg.com',
    'lss.empty': 'Aucun événement officiel annoncé pour ce filtre.',
    'lss.loading': 'Chargement des événements officiels…',
    'lss.unavailable': 'Les événements officiels ne sont pas disponibles pour le moment.',
    'lss.source': 'Source : fabtcg.com, mis à jour le {date}.',

    // News
    'news.eyebrow': 'Actualités',
    'news.title': 'Dernières actualités',
    'news.item1.title': 'Classements en direct disponibles',
    'news.item1.desc': 'Suivez nos membres pendant les tournois avec le flux de classements en direct. Mettez en avant vos joueurs préférés et restez informé.',
    'news.item2.title': 'Nouveaux avantages membres',
    'news.item2.desc': "Les membres bénéficient désormais de sessions de construction de deck exclusives, de cartes promo et de réductions sur les inscriptions aux tournois.",

    // Contact
    'contact.eyebrow': 'Contact',
    'contact.title': 'Nous contacter',
    'contact.desc': "Pour rejoindre BAF, organiser un événement ou poser vos questions sur l'adhésion, écrivez-nous par email ou contactez-nous sur Discord et Instagram.",
    'contact.instagram.label': 'Instagram :',
    'contact.discord.label': 'Discord :',
    'contact.email.label': 'Email :',

    // Resources
    'resources.eyebrow': 'Liens utiles',
    'resources.title': 'Ressources',
    'resources.desc': 'Retrouvez ici les liens essentiels pour les joueurs de Flesh and Blood.',
    'resources.official.title': 'Site officiel Flesh and Blood',
    'resources.official.desc': 'Actualités, lore, règles et calendrier des tournois officiels.',
    'resources.rules.title': 'Règles et politiques',
    'resources.rules.desc': 'Règles complètes, FAQ et documents de politique de tournoi.',
    'resources.cards.title': 'Base de données des cartes',
    'resources.cards.desc': 'Recherchez, filtrez et explorez toutes les cartes Flesh and Blood.',
    'resources.events.title': 'Calendrier des événements',
    'resources.events.desc': 'Tournois officiels, Armories et événements organisés par la communauté.',
    'resources.pimp.title': 'Pimp My Deck',
    'resources.pimp.desc': 'Toutes les versions des cartes de votre deck et leur prix Cardmarket.',

    // Pimp My Deck
    'page.title.pimp': 'Pimp My Deck | BAF TCG',
    'nav.pimp': 'Pimp My Deck',
    'pimp.eyebrow': 'Outil',
    'pimp.title': 'Pimp My Deck',
    'pimp.desc': 'Collez votre decklist : on vous montre toutes les versions de chaque carte (foils, alt arts, extended arts…) et leur prix moyen Cardmarket sur 7 jours.',
    'pimp.inputLabel': 'Decklist (texte brut)',
    'pimp.placeholder': "Hero: Dorinthea Ironsong\nWeapons: Dawnblade\nEquipment: Fyendal's Spring Tunic\n(3) Snatch (red)\n3x Sink Below (yellow)",
    'pimp.hint': 'Formats acceptés : export texte Fabrary, « 3x Carte », « (3) Carte (red) »… Couleur obligatoire si la carte existe en plusieurs couleurs.',
    'pimp.upload': 'Importer un fichier .txt',
    'pimp.example': 'Exemple',
    'pimp.submit': 'Pimper mon deck',
    'pimp.loading': 'Recherche des versions et des prix…',
    'pimp.sort': 'Trier',
    'pimp.sort.deck': 'Ordre de la liste',
    'pimp.sort.bling': 'Prix de la version la plus chère',
    'pimp.sort.cheap': 'Prix de la version la moins chère',
    'pimp.sort.versions': 'Nombre de versions',
    'pimp.sources': 'Versions et images : base de cartes officielle (cardvault.fabtcg.com). Prix : guide des prix public Cardmarket, toutes langues et états confondus, mis à jour une fois par jour.',
    'pimp.sum.cards': 'Cartes',
    'pimp.sum.distinct': '{n} cartes différentes',
    'pimp.sum.budget': 'Deck le moins cher',
    'pimp.sum.budgetSub': 'version la moins chère de chaque carte',
    'pimp.sum.bling': 'Deck full bling',
    'pimp.sum.blingSub': 'version la plus chère de chaque carte',
    'pimp.sum.date': 'Prix Cardmarket du',
    'pimp.sum.avg7': 'moyenne des ventes sur 7 jours',
    'pimp.sum.unpriced': '{n} carte(s) sans prix, non comptées',
    'pimp.problems.title': '{n} ligne(s) non reconnue(s)',
    'pimp.problems.unknown': 'carte introuvable, vérifiez l’orthographe',
    'pimp.problems.ambiguous': 'précisez la couleur : {options}',
    'pimp.problems.pitch': 'cette carte n’existe pas dans cette couleur',
    'pimp.pitch.red': 'Rouge',
    'pimp.pitch.yellow': 'Jaune',
    'pimp.pitch.blue': 'Bleu',
    'pimp.versions': '{n} version(s) sur Cardmarket',
    'pimp.listings': 'Détail des prix ({n} annonces)',
    'pimp.col.expansion': 'Extension',
    'pimp.col.avg7': 'Moy. 7 j',
    'pimp.col.trend': 'Tendance',
    'pimp.col.avg30': 'Moy. 30 j',
    'pimp.otherExpansion': 'Autre extension / promo',
    'pimp.guessHint': '≈ : Cardmarket ne dit pas laquelle de ses versions d’une même extension est la foil, la cold foil ou la Marvel. La finition est déduite du prix (la plus chère = la plus rare) : vérifiez sur Cardmarket avant d’acheter.',
    'pimp.guessTitle': 'Finition déduite du prix',
    'pimp.unknownVersion': 'Version non identifiée',
    'pimp.standard': 'Standard',
    'pimp.noVault': 'La base de cartes officielle n’a pas répondu pour cette carte : versions issues d’une base plus ancienne, peut-être incomplète.',
    'pimp.unknownTitle': 'Version pas encore identifiable : ouvrez Cardmarket pour voir sa photo',
    'pimp.group.count': '{n} versions',
    'pimp.decks.mine': 'Mes decks',
    'pimp.decks.new': '— Nouveau deck —',
    'pimp.decks.delete': 'Supprimer',
    'pimp.decks.namePlaceholder': 'Nom du deck',
    'pimp.decks.save': 'Enregistrer',
    'pimp.saveBottom': 'Enregistrer mon pimp',
    'pimp.decks.loginLink': 'Connectez-vous',
    'pimp.decks.loginText': 'pour enregistrer vos decks et cocher les versions que vous possédez déjà.',
    'pimp.decks.untitled': 'Deck sans nom',
    'pimp.decks.saved': '« {name} » enregistré.',
    'pimp.decks.deleted': '« {name} » supprimé.',
    'pimp.decks.confirmDelete': 'Supprimer le deck « {name} » ?',
    'pimp.decks.errLoad': 'Impossible de charger vos decks.',
    'pimp.decks.errSave': 'Échec de l’enregistrement. Réessayez.',
    'pimp.decks.saveToKeep': 'Enregistrez le deck pour garder vos cases cochées.',
    'pimp.decks.ownedSaved': 'Cases cochées enregistrées.',
    'pimp.owned': 'Possédée',
    'pimp.ownShort': 'Je l’ai',
    'pimp.ownVersion': 'J’ai cette version : {name}',
    'pimp.ownVersionTitle': 'Cochez les versions que vous possédez',
    'pimp.decks.errNoTable': 'L’enregistrement n’est pas encore activé sur le site (table Supabase pimp_decks absente). Un admin doit exécuter vps-setup/supabase-pimp-decks.sql dans Supabase.',
    'pimp.row.versions': '{n} version(s)',
    'pimp.row.alts': '{n} alt(s)',
    'pimp.alt': 'Alt',
    'pimp.altSource': 'Alt art provenant de : {source}',
    'pimp.row.notOnCm': 'pas sur Cardmarket',
    'pimp.expandAll': 'Tout déplier',
    'pimp.collapseAll': 'Tout replier',
    'pimp.sum.owned': 'Cartes pimpées',
    'pimp.sum.ownedLeft': 'reste à pimper : {amount}',
    'pimp.noPrice': 'Pas de prix',
    'pimp.noVersions': 'Carte trop récente : ses versions ne sont pas encore dans la base de cartes, seuls les prix Cardmarket sont disponibles.',
    'pimp.noListing': 'Aucune annonce Cardmarket trouvée pour cette carte.',
    'pimp.noCards': 'Aucune carte reconnue dans cette liste.',
    'pimp.err.empty': 'Collez une decklist d’abord.',
    'pimp.err.too_long': 'Decklist trop longue.',
    'pimp.err.tooLong': 'Fichier trop gros pour une decklist.',
    'pimp.err.data_unavailable': 'Les données de cartes et de prix ne sont pas disponibles pour le moment. Réessayez dans quelques minutes.',
    'pimp.err.generic': 'Impossible de contacter le serveur. Réessayez plus tard.',

    // Footer

    // Tournament tracker — static HTML
    'tracker.eyebrow': 'Suivi',
    'tracker.title': 'Classements en direct',
    'tracker.desc': 'Sélectionnez un événement pour charger les classements. Cliquez sur un joueur pour voir son historique de rondes.',
    'tracker.event.label': 'Événement',
    'tracker.event.placeholder': 'Sélectionner un événement…',
    'tracker.event.empty': 'Aucun événement configuré.',

    // Tournament tracker — JS strings
    'tracker.trackedTitle': 'Joueurs suivis',
    'tracker.noStandings': 'Aucune donnée de classement disponible pour ce round.',
    'tracker.col.player': 'Joueur',
    'tracker.col.hero': 'Héros',
    'tracker.col.opponent': 'Adversaire',
    'tracker.col.record': 'Bilan',
    'tracker.loading': 'Chargement des classements…',
    'tracker.loadError': 'Impossible de charger les données',
    'tracker.retrying': 'Connexion perdue — nouvel essai dans quelques secondes…',
    'tracker.card.round': 'Round',
    'tracker.col.result': 'Résultat',
    'tracker.col.liveRound': 'Ronde en cours',
    'tracker.result.win': 'Victoire',
    'tracker.result.loss': 'Défaite',
    'tracker.result.draw': 'Nul',
    'tracker.result.ongoing': 'En cours',
    'tracker.openCoverage': 'Voir sur fabtcg.com ↗',
    'tracker.vs': 'vs',
    'tracker.updated': 'Mis à jour il y a {min}m',
    'tracker.dropped': 'Abandon',

    // Activity feed
    'feed.badge.member': 'Membre',
    'feed.badge.article': 'Article',
    'feed.member.joined': 'a rejoint la BAF !',
    'feed.article.published': 'a été publié',
    'feed.achievement.unlocked': 'a obtenu',
    'feed.empty': 'Aucune activité récente.',
    'feed.time.now': 'à l\'instant',
    'feed.time.minutes': 'il y a {n} min',
    'feed.time.hours': 'il y a {n} h',
    'feed.time.days': 'il y a {n} j',

    // Admin — login
    'admin.login.username': "Nom d'utilisateur",
    'admin.login.password': 'Mot de passe',
    'admin.login.submit': 'Se connecter',
    'admin.login.submitting': 'Connexion en cours…',
    'admin.login.error': "Nom d'utilisateur ou mot de passe incorrect.",

    // Admin — dashboard header
    'admin.viewsite': 'Voir le site',
    'admin.logout': 'Déconnexion',

    // Admin — tabs
    'admin.tab.articles': 'Articles',
    'admin.tab.players': 'Joueurs suivis',
    'admin.tab.events': 'Événements',
    'admin.tab.members': 'Membres',
    'admin.tab.achievements': 'Hauts faits',
    'admin.tab.analytics': 'Analytics',

    // Admin — events panel
    'admin.events.title': 'Événements suivis',
    'admin.events.desc': "Les événements listés ici apparaissent dans le sélecteur de la page de suivi.",
    'admin.events.new': '+ Nouvel événement',
    'admin.events.empty': "Aucun événement configuré. Cliquez sur « + Nouvel événement » pour en ajouter un.",
    'admin.events.form.new': 'Nouvel événement',
    'admin.events.form.edit': "Modifier l'événement",
    'admin.events.name.label': 'Nom affiché',
    'admin.events.name.placeholder': 'Ex : Championnats de France 2026',
    'admin.events.slug.label': "Slug de l'événement",
    'admin.events.slug.placeholder': 'national-championship-2026-france',
    'admin.events.active.label': 'Afficher dans le sélecteur',
    'admin.events.setDefault': '★ Défaut',
    'admin.events.edit': 'Modifier',
    'admin.events.delete': 'Supprimer',
    'admin.events.confirmDelete': 'Supprimer définitivement cet événement ?',
    'admin.events.save': 'Enregistrer',
    'admin.events.cancel': 'Annuler',


    // Admin — articles panel
    'admin.articles.title': 'Articles',
    'admin.articles.new': '+ Nouvel article',
    'admin.articles.empty': 'Aucun article pour le moment. Cliquez sur « + Nouvel article » pour en créer un.',
    'admin.articles.form.new': 'Nouvel article',
    'admin.articles.form.edit': "Modifier l'article",
    'admin.form.title.label': 'Titre',
    'admin.form.title.placeholder': "Titre de l'article",
    'admin.form.excerpt.label': 'Extrait',
    'admin.form.excerpt.placeholder': "Courte description affichée sur la page d'accueil (facultatif)",
    'admin.form.content.label': 'Contenu',
    'admin.form.content.placeholder': "Contenu complet de l'article",
    'admin.form.save': 'Enregistrer',
    'admin.form.cancel': 'Annuler',
    'admin.articles.edit': 'Modifier',
    'admin.articles.delete': 'Supprimer',
    'admin.articles.confirmDelete': 'Supprimer définitivement cet article ?',

    // Admin — players panel
    'admin.players.title': 'Joueurs suivis',
    'admin.players.desc': 'Les joueurs listés ici sont mis en avant sur la page de suivi de tournoi.',
    'admin.players.placeholder': 'Nom du joueur',
    'admin.players.add': 'Ajouter',
    'admin.players.empty': 'Aucun joueur suivi pour le moment. Ajoutez-en un ci-dessus.',
    'admin.players.remove': 'Retirer',
    'admin.players.confirmRemove': '« {name} » sera retiré de la liste des joueurs suivis. Confirmer ?',
    'admin.members.title': 'Membres',
    'admin.achievements.title': 'Hauts faits',
    'admin.analytics.title': 'Analytics',
  },

  en: {
    // Page titles
    'page.title.index': 'BAF TCG Association',
    'page.title.about': 'La BAF | BAF TCG',
    'page.title.events': 'Events | BAF TCG',
    'page.title.news': 'News | BAF TCG',
    'page.title.contact': 'Contact | BAF TCG',
    'page.title.resources': 'Resources | BAF TCG',
    'page.title.tournament': 'Tournament Tracker | BAF TCG',
    'page.title.admin': 'Admin | BAF TCG',

    // Navigation
    'nav.about': "L'Asso",
    'nav.events': 'Events',
    'nav.news': 'News',
    'nav.resources': 'Resources',
    'nav.contact': 'Contact',
    'nav.tracker': 'Tournament Tracker',
    'nav.install': 'Install the app',
    'pwa.iosHelp': 'To install the app: tap the Share button, then "Add to Home Screen".',

    // About
    'about.eyebrow': 'Association',
    'about.title': 'La BAF',
    'about.welcome': 'Welcome to La BAF! 🃏✨',
    'about.desc': 'Created by and for enthusiasts, La BAF is an association dedicated to the Flesh & Blood Trading Card Game (TCG). Our philosophy is simple: promote the game, encourage mutual help and create a welcoming space for beginners and dedicated competitors alike!',
    'about.discord.before': 'Join the Bordeaux community Discord',
    'about.discord.link': 'here',
    'about.discord.after': 'to discover our activities in detail!',
    'about.join.title': 'Join La BAF',
    'about.join.desc': 'Come join us at our weekly events or reach out to learn more about becoming a member of the association.',
    'about.join.cta': 'Get in Touch',

    // Events
    'events.eyebrow': 'Events',
    'events.title': 'Events',
    'events.weekly': 'Weekly events',
    'events.card2.title': 'Tuesday Armory',
    'events.card2.desc': 'Every Tuesday at 7:30 PM — Decaféine',
    'events.card3.title': 'Thursday Armory',
    'events.card3.desc': 'Every Thursday at 7:30 PM — Artefact',
    'events.card4.title': 'SAGE Freeplay',
    'events.card4.desc': 'Every Friday at 7:30 PM — Artefact',
    'events.club': 'BAF agenda',
    'lss.heading': 'Official Flesh and Blood circuit',
    'lss.nextCalling': 'Next Calling in Europe',
    'lss.nextEurope': 'Next official event in Europe',
    'lss.europe': 'Europe',
    'lss.world': 'Worldwide',
    'lss.kind.all': 'All',
    'lss.kind.calling': 'Calling',
    'lss.kind.protour': 'Pro Tour',
    'lss.kind.premiere': 'World Premiere',
    'lss.kind.championship': 'Championships',
    'lss.kind.world': 'World Championship',
    'lss.kind.nationals': 'National Championship',
    'lss.kind.battlehardened': 'Battle Hardened',
    'lss.kind.wcq': 'WCQ',
    'lss.kind.other': 'Official',
    'lss.ongoing': 'ongoing',
    'lss.tomorrow': 'tomorrow',
    'lss.inDays': 'in {n} days',
    'lss.regOpens': 'Registration opens {date}',
    'lss.regOpen': 'Registration open',
    'lss.register': 'Register',
    'lss.details': 'See on fabtcg.com',
    'lss.empty': 'No official event announced for this filter.',
    'lss.loading': 'Loading official events…',
    'lss.unavailable': 'Official events aren’t available right now.',
    'lss.source': 'Source: fabtcg.com, updated {date}.',

    // News
    'news.eyebrow': 'News',
    'news.title': 'Latest News',
    'news.item1.title': 'Live standings now available',
    'news.item1.desc': 'Track our members during tournaments with the live standings feed. Highlight your favorite players and stay updated.',
    'news.item2.title': 'New membership benefits',
    'news.item2.desc': 'Members now receive exclusive deckbuilding sessions, promo cards, and tournament registration discounts.',

    // Contact
    'contact.eyebrow': 'Contact',
    'contact.title': 'Get in Touch',
    'contact.desc': 'If you want to join BAF, organize an event, or ask about membership, email us or reach us on Discord and Instagram.',
    'contact.instagram.label': 'Instagram:',
    'contact.discord.label': 'Discord:',
    'contact.email.label': 'Email:',

    // Resources
    'resources.eyebrow': 'Useful links',
    'resources.title': 'Resources',
    'resources.desc': 'Essential links for Flesh and Blood players.',
    'resources.official.title': 'Official Flesh and Blood site',
    'resources.official.desc': 'News, lore, rules, and official tournament calendar.',
    'resources.rules.title': 'Rules and policy',
    'resources.rules.desc': 'Complete rulebook, FAQ, and tournament policy documents.',
    'resources.cards.title': 'Card database',
    'resources.cards.desc': 'Search, filter, and browse all Flesh and Blood cards.',
    'resources.events.title': 'Event calendar',
    'resources.events.desc': 'Official tournaments, Armories, and community-run events.',
    'resources.pimp.title': 'Pimp My Deck',
    'resources.pimp.desc': 'Every version of the cards in your deck, with Cardmarket prices.',

    // Pimp My Deck
    'page.title.pimp': 'Pimp My Deck | BAF TCG',
    'nav.pimp': 'Pimp My Deck',
    'pimp.eyebrow': 'Tool',
    'pimp.title': 'Pimp My Deck',
    'pimp.desc': 'Paste your decklist: see every version of each card (foils, alt arts, extended arts…) and its 7-day average Cardmarket price.',
    'pimp.inputLabel': 'Decklist (plain text)',
    'pimp.placeholder': "Hero: Dorinthea Ironsong\nWeapons: Dawnblade\nEquipment: Fyendal's Spring Tunic\n(3) Snatch (red)\n3x Sink Below (yellow)",
    'pimp.hint': 'Accepted: Fabrary text export, "3x Card", "(3) Card (red)"… The color is required when a card exists in several colors.',
    'pimp.upload': 'Upload a .txt file',
    'pimp.example': 'Example',
    'pimp.submit': 'Pimp my deck',
    'pimp.loading': 'Looking up versions and prices…',
    'pimp.sort': 'Sort',
    'pimp.sort.deck': 'List order',
    'pimp.sort.bling': 'Price of the priciest version',
    'pimp.sort.cheap': 'Price of the cheapest version',
    'pimp.sort.versions': 'Number of versions',
    'pimp.sources': 'Versions and images: official card database (cardvault.fabtcg.com). Prices: Cardmarket public price guide, all languages and conditions, updated once a day.',
    'pimp.sum.cards': 'Cards',
    'pimp.sum.distinct': '{n} different cards',
    'pimp.sum.budget': 'Cheapest deck',
    'pimp.sum.budgetSub': 'cheapest version of each card',
    'pimp.sum.bling': 'Full bling deck',
    'pimp.sum.blingSub': 'priciest version of each card',
    'pimp.sum.date': 'Cardmarket prices of',
    'pimp.sum.avg7': '7-day average sale price',
    'pimp.sum.unpriced': '{n} card(s) without a price, not counted',
    'pimp.problems.title': '{n} line(s) not recognized',
    'pimp.problems.unknown': 'card not found, check the spelling',
    'pimp.problems.ambiguous': 'add the color: {options}',
    'pimp.problems.pitch': 'this card doesn’t exist in that color',
    'pimp.pitch.red': 'Red',
    'pimp.pitch.yellow': 'Yellow',
    'pimp.pitch.blue': 'Blue',
    'pimp.versions': '{n} version(s) on Cardmarket',
    'pimp.listings': 'Price details ({n} listings)',
    'pimp.col.expansion': 'Expansion',
    'pimp.col.avg7': '7-day avg',
    'pimp.col.trend': 'Trend',
    'pimp.col.avg30': '30-day avg',
    'pimp.otherExpansion': 'Other expansion / promo',
    'pimp.guessHint': '≈: Cardmarket doesn’t say which of its versions in one expansion is the foil, cold foil or Marvel. The finish is deduced from the price (priciest = rarest): check on Cardmarket before buying.',
    'pimp.guessTitle': 'Finish deduced from the price',
    'pimp.unknownVersion': 'Unidentified version',
    'pimp.standard': 'Standard',
    'pimp.noVault': 'The official card database couldn’t be reached for this card: versions come from an older database and may be incomplete.',
    'pimp.unknownTitle': 'Version not identifiable yet: open Cardmarket to see its photo',
    'pimp.group.count': '{n} versions',
    'pimp.decks.mine': 'My decks',
    'pimp.decks.new': '— New deck —',
    'pimp.decks.delete': 'Delete',
    'pimp.decks.namePlaceholder': 'Deck name',
    'pimp.decks.save': 'Save',
    'pimp.saveBottom': 'Save my pimp',
    'pimp.decks.loginLink': 'Sign in',
    'pimp.decks.loginText': 'to save your decks and tick the versions you already own.',
    'pimp.decks.untitled': 'Untitled deck',
    'pimp.decks.saved': '"{name}" saved.',
    'pimp.decks.deleted': '"{name}" deleted.',
    'pimp.decks.confirmDelete': 'Delete the deck "{name}"?',
    'pimp.decks.errLoad': 'Couldn’t load your decks.',
    'pimp.decks.errSave': 'Saving failed. Try again.',
    'pimp.decks.saveToKeep': 'Save the deck to keep your ticks.',
    'pimp.decks.ownedSaved': 'Ticks saved.',
    'pimp.owned': 'Owned',
    'pimp.ownShort': 'I have it',
    'pimp.ownVersion': 'I have this version: {name}',
    'pimp.ownVersionTitle': 'Tick the versions you own',
    'pimp.decks.errNoTable': 'Saving isn’t set up yet on the site (Supabase table pimp_decks missing). An admin must run vps-setup/supabase-pimp-decks.sql in Supabase.',
    'pimp.row.versions': '{n} version(s)',
    'pimp.row.alts': '{n} alt(s)',
    'pimp.alt': 'Alt',
    'pimp.altSource': 'Alt art from: {source}',
    'pimp.row.notOnCm': 'not on Cardmarket',
    'pimp.expandAll': 'Expand all',
    'pimp.collapseAll': 'Collapse all',
    'pimp.sum.owned': 'Pimped cards',
    'pimp.sum.ownedLeft': 'left to pimp: {amount}',
    'pimp.noPrice': 'No price',
    'pimp.noVersions': 'Card too recent: its versions aren’t in the card database yet, only Cardmarket prices are available.',
    'pimp.noListing': 'No Cardmarket listing found for this card.',
    'pimp.noCards': 'No card recognized in this list.',
    'pimp.err.empty': 'Paste a decklist first.',
    'pimp.err.too_long': 'Decklist too long.',
    'pimp.err.tooLong': 'File too large for a decklist.',
    'pimp.err.data_unavailable': 'Card and price data isn’t available right now. Try again in a few minutes.',
    'pimp.err.generic': 'Couldn’t reach the server. Try again later.',

    // Footer

    // Tournament tracker — static HTML
    'tracker.eyebrow': 'Tracker',
    'tracker.title': 'Live Tournament Standings',
    'tracker.desc': 'Select an event to load live standings. Click a player to view their round-by-round history.',
    'tracker.event.label': 'Event',
    'tracker.event.placeholder': 'Select an event…',
    'tracker.event.empty': 'No events configured.',

    // Tournament tracker — JS strings
    'tracker.trackedTitle': 'Tracked Players',
    'tracker.noStandings': 'No standings data available for this round.',
    'tracker.col.player': 'Player',
    'tracker.col.hero': 'Hero',
    'tracker.col.opponent': 'Opponent',
    'tracker.col.record': 'Record',
    'tracker.loading': 'Loading standings…',
    'tracker.loadError': 'Unable to load data',
    'tracker.retrying': 'Connection lost — retrying in a few seconds…',
    'tracker.card.round': 'Round',
    'tracker.col.result': 'Result',
    'tracker.col.liveRound': 'Ongoing round',
    'tracker.result.win': 'Win',
    'tracker.result.loss': 'Loss',
    'tracker.result.draw': 'Draw',
    'tracker.result.ongoing': 'In progress',
    'tracker.openCoverage': 'View on fabtcg.com ↗',
    'tracker.vs': 'vs',
    'tracker.updated': 'Updated {min}m ago',
    'tracker.dropped': 'Dropped',

    // Activity feed
    'feed.badge.member': 'Member',
    'feed.badge.article': 'Article',
    'feed.member.joined': 'joined the BAF!',
    'feed.article.published': 'was published',
    'feed.achievement.unlocked': 'unlocked',
    'feed.empty': 'No recent activity.',
    'feed.time.now': 'just now',
    'feed.time.minutes': '{n}m ago',
    'feed.time.hours': '{n}h ago',
    'feed.time.days': '{n}d ago',

    // Admin — login
    'admin.login.username': 'Username',
    'admin.login.password': 'Password',
    'admin.login.submit': 'Sign in',
    'admin.login.submitting': 'Signing in…',
    'admin.login.error': 'Invalid username or password.',

    // Admin — dashboard header
    'admin.viewsite': 'View Site',
    'admin.logout': 'Logout',

    // Admin — tabs
    'admin.tab.articles': 'Articles',
    'admin.tab.players': 'Focused Players',
    'admin.tab.events': 'Events',
    'admin.tab.members': 'Members',
    'admin.tab.achievements': 'Achievements',
    'admin.tab.analytics': 'Analytics',

    // Admin — events panel
    'admin.events.title': 'Tracked Events',
    'admin.events.desc': 'Events listed here appear in the tournament tracker page selector.',
    'admin.events.new': '+ New Event',
    'admin.events.empty': 'No events configured. Click "+ New Event" to add one.',
    'admin.events.form.new': 'New Event',
    'admin.events.form.edit': 'Edit Event',
    'admin.events.name.label': 'Display name',
    'admin.events.name.placeholder': 'e.g. French Nationals 2026',
    'admin.events.slug.label': 'Event slug',
    'admin.events.slug.placeholder': 'national-championship-2026-france',
    'admin.events.active.label': 'Show in selector',
    'admin.events.setDefault': '★ Set as default',
    'admin.events.edit': 'Edit',
    'admin.events.delete': 'Delete',
    'admin.events.confirmDelete': 'Permanently delete this event?',
    'admin.events.save': 'Save',
    'admin.events.cancel': 'Cancel',


    // Admin — articles panel
    'admin.articles.title': 'Articles',
    'admin.articles.new': '+ New Article',
    'admin.articles.empty': 'No articles yet. Click "+ New Article" to create one.',
    'admin.articles.form.new': 'New Article',
    'admin.articles.form.edit': 'Edit Article',
    'admin.form.title.label': 'Title',
    'admin.form.title.placeholder': 'Article title',
    'admin.form.excerpt.label': 'Excerpt',
    'admin.form.excerpt.placeholder': 'Short description shown on the homepage (optional)',
    'admin.form.content.label': 'Content',
    'admin.form.content.placeholder': 'Full article content',
    'admin.form.save': 'Save',
    'admin.form.cancel': 'Cancel',
    'admin.articles.edit': 'Edit',
    'admin.articles.delete': 'Delete',
    'admin.articles.confirmDelete': 'Permanently delete this article?',

    // Admin — players panel
    'admin.players.title': 'Focused Players',
    'admin.players.desc': 'Players listed here are highlighted on the Tournament Tracker page.',
    'admin.players.placeholder': 'Player name',
    'admin.players.add': 'Add',
    'admin.players.empty': 'No focused players yet. Add one above.',
    'admin.players.remove': 'Remove',
    'admin.players.confirmRemove': 'Remove "{name}" from the focused player list?',
    'admin.members.title': 'Members',
    'admin.achievements.title': 'Achievements',
    'admin.analytics.title': 'Analytics',
  },
};

// --- Core ---

const getLang = () => localStorage.getItem(LANG_KEY) || DEFAULT_LANG;

// Translated string for `key` in the current language (FR fallback, then the key itself).
const t = (key, vars = {}) => {
  const lang = getLang();
  let str = translations[lang]?.[key] ?? translations[DEFAULT_LANG][key] ?? key;
  Object.entries(vars).forEach(([k, v]) => {
    str = str.replace(`{${k}}`, v);
  });
  return str;
};

// Rewrites every [data-i18n] text and [data-i18n-placeholder] in the page.
const applyTranslations = (lang = getLang()) => {
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = translations[lang]?.[el.dataset.i18n];
    if (value !== undefined) el.textContent = value;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const value = translations[lang]?.[el.dataset.i18nPlaceholder];
    if (value !== undefined) el.placeholder = value;
  });

  document.querySelectorAll('.lang-toggle').forEach((btn) => {
    btn.textContent = lang === 'fr' ? 'EN' : 'FR';
  });
};

// Saves the choice, re-translates the page and notifies dynamic widgets.
const setLang = (lang) => {
  localStorage.setItem(LANG_KEY, lang);
  applyTranslations(lang);
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
};

// --- Init ---

const _initI18n = () => {
  applyTranslations();

  document.querySelectorAll('.lang-toggle').forEach((btn) => {
    btn.addEventListener('click', () => setLang(getLang() === 'fr' ? 'en' : 'fr'));
  });

  // Mobile hamburger menu: toggles the nav, and closes it when a link is tapped.
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.querySelector('.site-header .site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = siteNav.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', String(open));
    });
    siteNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        siteNav.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
};

// Apply immediately if DOM is ready (scripts are at end of body), otherwise wait.
// This avoids delays caused by external CDN scripts blocking DOMContentLoaded.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', _initI18n);
} else {
  _initI18n();
}

// Exposed for the other scripts (some are wrapped in IIFEs).
window.t = t;
window.getLang = getLang;
window.applyTranslations = applyTranslations;
window.setLang = setLang;
