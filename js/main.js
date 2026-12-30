const projects = [
  {
    id: "scent",
    href: "scent.html",
    year: 2022,
    orderSignature: 1,
    orderChrono: 3,
    image: "img/scent/r_GdFA.png",
    media: {
      fr: "Scent of Sorrow : sentier forestier vu à hauteur de chien, au crépuscule",
      en: "Scent of Sorrow: forest path seen from dog height, at dusk",
    },
    title: { fr: "Scent of Sorrow", en: "Scent of Sorrow" },
    genre: {
      fr: "Aventure narrative en incarnant un chien à la première personne",
      en: "Narrative adventure playing as a dog in first person",
    },
    meta: {
      fr: "2022 · Unity · PC · 1 an, cadre studio indé",
      en: "2022 · Unity · PC · 1-year indie-structured thesis",
    },
    line: {
      fr: "La caméra marche avec les pattes.",
      en: "The camera walks with the paws.",
    },
  },
  {
    id: "babaoo",
    href: "babaoo.html",
    year: 2024,
    orderSignature: 2,
    orderChrono: 2,
    image: "img/babaoo/1714640169_SplashArt.png",
    media: {
      fr: "Babaoo : visuel clé, personnages du Cerveau Monde dans un paysage enneigé",
      en: "Babaoo: key art, Brain World characters in a snowy landscape",
    },
    title: { fr: "Babaoo", en: "Babaoo" },
    genre: { fr: "Jeu d’aventure neuroéducative", en: "Neuroeducational adventure game" },
    meta: {
      fr: "2023–2024 · Unity · sorti fin 2023",
      en: "2023–2024 · Unity · shipped late 2023",
    },
    line: {
      fr: "Le cadre fait le récit.",
      en: "The frame tells the story.",
    },
  },
  {
    id: "city",
    href: "city-tour.html",
    year: 2026,
    orderSignature: 3,
    orderChrono: 1,
    image: "img/city-tour-game/c81f2a755_NICEPARCOURSEN1.png",
    media: {
      fr: "City Tour Game : Marcel et deux personnages sur la promenade de Nice",
      en: "City Tour Game: Marcel and two characters on the Nice promenade",
    },
    title: { fr: "City Tour Game", en: "City Tour Game" },
    genre: {
      fr: "Parcours touristique et compilation de mini-jeux",
      en: "Tourist route and minigame compilation",
    },
    meta: {
      fr: "2025–2026 · Unity · iOS / Android · sorti fin juin 2026",
      en: "2025–2026 · Unity · iOS / Android · shipped late June 2026",
    },
    line: {
      fr: "Shippé solo : GPS, carte, stores, parcours duplicables.",
      en: "Shipped solo: GPS, map, stores, reusable routes.",
    },
  },
  {
    id: "francis",
    href: "francis.html",
    year: 2021,
    orderSignature: 4,
    orderChrono: 4,
    image: "img/francis/g0YkMk.png",
    media: {
      fr: "Francis & Co : van sur le Golden Gate Bridge au coucher du soleil",
      en: "Francis & Co: van on the Golden Gate Bridge at sunset",
    },
    title: { fr: "Francis & Co", en: "Francis & Co" },
    genre: { fr: "RPG tour par tour", en: "Turn-based RPG" },
    meta: {
      fr: "2021 · Unreal · PC · projet Isart Digital",
      en: "2021 · Unreal · PC · Isart Digital school project",
    },
    line: {
      fr: "Deux 3C, une grammaire.",
      en: "Two 3Cs, one grammar.",
    },
  },
];

const i18n = {
  fr: {
    brandRole: "Gameplay programmer — Game feel, 3C & UX",
    navWork: "Projets",
    navTeach: "Enseignement",
    navAbout: "À propos",
    navContact: "Contact",
    prefs: "Préférences",
    lang: "Langue",
    theme: "Thème",
    themeSystem: "Système",
    themeLight: "Clair",
    themeDark: "Sombre",
    contrast: "Contraste",
    contrastDefault: "Défaut",
    contrastHigh: "Renforcé",
    text: "Texte",
    textDefault: "Défaut",
    textLg: "Plus grand",
    eyebrow: "Gameplay programmer",
    h1: "Rendre une intention jouable.",
    lede: "Je conçois des 3C, des caméras et des feedbacks pour que le joueur sente quelque chose — clairement, et pour plus de corps. Accessibilité et feel, même exigence.",
    ctaWork: "Voir les projets",
    ctaContact: "Poste ou mission",
    menu: "Menu",
    menuClose: "Fermer",
    ctaContinue: "Continuer",
    situation: "Gameplay programmer · 5 ans · Unity / Unreal · CDI, CDD ou mission",
    situationPlace: "Remote · Bordeaux ou Toulouse · disponible tout de suite",
    contactLead: "CDI, CDD ou mission. Disponible tout de suite.",
    navMain: "Principal",
    orderLabel: "Ordre des projets",
    ficheGame: "Le jeu",
    ficheProblem: "Le problème",
    ficheDecisions: "Décisions",
    ficheDid: "Ce que j’ai fait",
    ficheTeam: "Ce que je n’ai pas fait seul",
    ficheA11y: "UX / accessibilité",
    ficheTech: "Technique",
    ficheTrailer: "Bande-annonce",
    ficheClip: "Extrait",
    ficheCaptures: "Captures",
    watchYoutube: "Voir la vidéo sur YouTube",
    watchVideo: "Ouvrir la vidéo",
    playItch: "Jouer (itch.io)",
    officialSite: "Site officiel",
    methodKicker: "La méthode",
    workLead: "Quatre preuves. Un même métier.",
    teachKicker: "Transmission",
    readFiche: "Lire la fiche",
    p1t: "3C",
    p1: "Le corps du joueur : contrôles, poids, affordance. Ce qui se tient dans la main.",
    p2t: "Caméra",
    p2: "Le regard comme langage : attention, émotion, lisibilité — pas une Cinemachine par défaut.",
    p3t: "Feedback & accessibilité",
    p3: "Ce que le jeu répond. Daltonisme, motion sickness, contraste : dans le design, pas en patch.",
    workTitle: "Projets",
    allProjects: "Mes projets",
    projectsH1: "Mes projets",
    projectsLede: "Quatre preuves. Un même métier.",
    titleProjects: "Mes projets — Alexandre Raumel",
    metaProjects:
      "Les quatre projets d’Alexandre Raumel : Scent of Sorrow, Babaoo, City Tour Game, Francis & Co.",
    railLabel: "Projets, défilement horizontal",
    railPrev: "Précédent",
    railNext: "Suivant",
    railPause: "Pause",
    railPlay: "Lecture",
    orderSignature: "Signature",
    orderChrono: "Chronologique",
    timelineLabel: "Ordre de production",
    teachTitle: "J’enseigne aussi.",
    teachBody:
      "J’ai animé des ateliers d’initiation au game design et à la programmation à Rubika Valenciennes, d’octobre 2023 à avril 2026. Suivi d’apprenti et jury à l’ENJMIN. Page séparée, partageable aux écoles.",
    teachCta: "Enseignement",
    footerA11y: "Vise WCAG 2.2 AA · FR / EN · préférences, contraste, texte agrandi",
    titleHome: "Alexandre Raumel — Gameplay programmer",
    metaHome: "Gameplay programmer spécialisé game feel, 3C, caméra et accessibilité.",
    coverTag: "Game feel · 3C · UX",
    titleScent: "Scent of Sorrow — Alexandre Raumel",
    scentKicker: "2022 · Unity · PC",
    scentMeta:
      "Game design & programming · projet de fin d’études, un an, jouable sur itch · caméra liée au déplacement (avec Alexis Perrault) · garant technique · mise en scène du déroulé narratif",
    scentLedeBefore: "Faire ",
    scentLedeEm: "être",
    scentLedeAfter: " un chien abandonné : le corps d’abord, le récit ensuite.",
    scentHeroAlt:
      "Visuel clé de Scent of Sorrow : silhouette d’un chien qui flaire, dans une forêt d’automne, avec le logo du jeu.",
    scentTrailerTitle: "Bande-annonce de Scent of Sorrow",
    scentGame:
      "Tu incarnes Lula, première personne. L’odorat sert à lire la forêt et à recoller des fragments de mémoire. Le thème, c’est l’abandon — pas un discours, une situation.",
    scentProblem1:
      "Confronter ce qu’est un chien à l’idée qu’on s’en fait. Les deux pèsent autant dans l’offre. Trop coller au cliché : un costume. Trop coller au réel : ça ne « fait pas chien », et ça génère un fort motion sickness. Le réalisme s’arrête où le joueur a mal.",
    scentProblem2:
      "Projet de fin d’études, un an, structuré comme un studio indé — le plus expérimental à ce jour, parce que le cadre scolaire le permettait.",
    scentD1t: "Manette familière, corps animal.",
    scentD1:
      " Layout 3C lisible (move / look / run / jump / crawl). En dessous : tête ≠ corps. Le regard part avant le train. L’avant existe encore en marche arrière. La trajectoire courbe avec la masse.",
    scentD2t: "Caméra = tête, liée au move",
    scentD2: " (avec Alexis). Le regard n’est pas collé après coup sur un CharacterController.",
    scentD3t: "Staging de la quête.",
    scentD3: " Le récit arrive comme une mise en scène, pas comme un journal d’objectifs.",
    scentTeam:
      "Caméra / déplacement en binôme avec Alexis Perrault. Art, son, LD, le reste de la prog : l’équipe. L’odorat et le contraste : décision d’équipe.",
    scentTddT: "Schémas TDD",
    scentTddLead: "Trois schémas du TDD : marche avant, marche arrière, rotation. Ils montrent tête ≠ corps.",
    scentTddForward: "Marche avant : la tête part dans le regard, le corps suit, la trajectoire courbe.",
    scentTddBack: "Marche arrière : l’avant de la tête reste lisible, le déplacement va dans l’autre sens.",
    scentTddRot: "Rotation : la tête tourne jusqu’à une rotation maximale, puis le corps suit.",
    scentTddForwardAlt:
      "Schéma TDD : marche avant. La tête part dans le regard, le corps suit, la trajectoire courbe.",
    scentTddBackAlt:
      "Schéma TDD : marche arrière. L’avant de la tête reste lisible, le déplacement va dans l’autre sens.",
    scentTddRotAlt: "Schéma TDD : rotation. La tête tourne jusqu’à une rotation maximale, puis le corps suit.",
    scentA11y: "La 3C doit faire sentir Lula sans rendre le joueur malade.",
    scentTech: "Unity · 3C FP · caméra-corps · events de staging · manette Xbox (schémas TDD).",
    scentAlt1: "Vue à hauteur de chien : sentier forestier au crépuscule, clôture de bois, ciel violet et orangé.",
    scentAlt2: "Vue à hauteur de chien : pont de bois au lever du soleil, forêt orange.",
    scentAlt3: "Vue à hauteur de chien : prairie fleurie au coucher du soleil, forêt rouge.",
    scentAlt4: "Vue à hauteur de chien : clairière brumeuse, herbes hautes, une silhouette animale au loin.",
    scentAlt5: "Vue à hauteur de chien : voiture abandonnée dans la forêt, particules lumineuses d’odeur.",
    titleBabaoo: "Babaoo — Alexandre Raumel",
    babaooKicker: "2023–2024 · Unity · sorti fin 2023",
    babaooMeta: "Technical Game Designer · Level designer · Programmeur Gameplay",
    babaooLede: "Le cadre fait le récit.",
    babaooHeroAlt:
      "Visuel clé de Babaoo : personnages du Cerveau Monde dans un paysage enneigé, avec le logo du jeu.",
    babaooTrailerTitle: "Bande-annonce de Babaoo",
    babaooGame:
      "Babaoo est une aventure neuroéducative dans le Cerveau-Monde. L’enfant explore, croise les Distracteurs, travaille l’attention. Pas de leçon frontale : l’histoire, les personnages et le cadre portent le propos.",
    babaooProblem:
      "Public enfant, attention fragile. Un niveau mal lu, une scène trop scolaire, une caméra trop spectaculaire, un mini-jeu mal réglé : l’enfant décroche. Il fallait concevoir l’exploration, mettre en scène, et régler, sous contraintes fortes.",
    babaooD1t: "Démarrage.",
    babaooD1:
      " L’enfant découvre d’abord le Cerveau-Monde, puis voit les Distracteurs arriver sous forme de singes malicieux. Il devait comprendre petit à petit qu’il est dans son cerveau, ou dans une représentation symbolique. La mise en scène garde le focus sur l’élément principal, pour le mettre plus en valeur.",
    babaooD2t: "Recherche de pièces dans le décor.",
    babaooD2:
      " L’enfant cherche des pièces dans le décor. Il devait comprendre que c’était ce qui avait disparu de la machine. La machine devait être bien montrée. Les pièces à chercher ne devaient pas être montrées tout de suite.",
    babaooD3t: "Rencontre de l’inventeur.",
    babaooD3:
      " L’enfant rencontre l’inventeur au moment où sa machine volante s’écrase. La mise en scène du crash devait être explicite et impressionnante.",
    babaooFocus:
      "Dans ces mises en scène, le focus reste sur l’élément principal, pour le mettre plus en valeur.",
    babaooCam:
      "L’enfant devait comprendre ce qu’il avait à faire. La caméra ne devait pas être trop restreinte, pour ne pas réduire le sentiment de liberté et d’exploration.",
    babaooCut: "Chaque élément majeur avait une introduction par la caméra, avec une cutscene dédiée.",
    babaooDid:
      "Level design. Mise en scène. Conception des niveaux du mode Aventure. Réglages, surtout caméra, plus les paramètres gameplay des mini-jeux du mode Aventure. Système de caméra pour raconter et exprimer sous contrainte.",
    babaooTeam:
      "Le produit entier, l’art, le contenu scientifique. Moi : Technical Game Designer, Level designer et Programmeur Gameplay sur ces missions.",
    babaooTech: "Unity · mode Aventure · level design · mise en scène · caméra · paramètres des mini-jeux.",
    babaooCapturesNote:
      "Captures publiques. Elles ne montrent pas le démarrage, la recherche de pièces, ni la rencontre de l’inventeur.",
    babaooAlt1: "Village enneigé : un enfant, un personnage soleil au premier plan, des cibles.",
    babaooAlt2: "Personnages étoilés et une créature rouge dans un décor de village.",
    babaooAlt3: "Personnage au bouclier face à deux créatures, interface de jeu.",
    babaooAlt4: "Vue de dessus : trou central, formes, score et chronomètre.",
    babaooCap1: "Village enneigé : un enfant, un personnage soleil au premier plan, des cibles.",
    babaooCap2: "Personnages étoilés et une créature rouge dans un décor de village.",
    babaooCap3: "Personnage au bouclier face à deux créatures, interface de jeu.",
    babaooCap4: "Vue de dessus : trou central, formes, score et chronomètre.",
    titleCity: "City Tour Game — Alexandre Raumel",
    cityKicker: "2025–2026 · Unity · iOS / Android · sorti fin juin 2026",
    cityMeta: "Lead développeur · mission solo · première mission freelance · Noviaquest",
    cityLede: "Shippé seul : la ville comme niveau, jusqu’aux stores.",
    cityHeroAlt:
      "Visuel City Tour Game : Marcel et deux personnages sur la promenade de Nice, titre In Quest for Nice’s Secrets.",
    cityGame:
      "City Tour Game transforme la visite de Nice en parcours jouable. Guidé par Marcel, tu marches, tu observes, tu résous. Géolocalisation, mini-jeux, réalité augmentée, contenus courts. Environ 3 h, 10 étapes, 4,5 km. Le niveau, c’est la ville.",
    cityProblem:
      "Livrer un produit réel, pas un prototype : GPS fiable dans la rue, carte lisible, mini-jeux qui tiennent sur téléphone, parcours duplicables, puis deux stores. Apple review plus longue et plus détaillée. Google plus simple, mais avec peu de place pour expliquer. Or l’app se teste dehors, à Nice. Les testeurs Play n’y étaient pas.",
    cityD1t: "GPS + carte ArcGIS custom.",
    cityD1: " Le joueur doit savoir où aller, sans transformer la visite en lecture de plan.",
    cityD2t: "Tous les mini-jeux.",
    cityD2: " Les étapes restent des jeux, pas une suite de quiz plaqués sur un guide.",
    cityD3t: "Base de données pour dupliquer les parcours.",
    cityD3: " Un parcours n’est pas hardcodé : on peut en rejouer la structure ailleurs.",
    cityD4t: "Ship sur les deux stores.",
    cityD4:
      " Instructions de test précises côté Google, parce que le reviewer ne peut pas jouer l’expérience dans la rue.",
    cityA11y:
      "Dehors, le joueur marche avec le téléphone. Le GPS et la carte doivent rester lisibles en mouvement. Le texte doit rester lisible en marchant. Les couleurs de l’app ont été revues pour un fort ensoleillement. Si le GPS se perd, le joueur sait ce qu’il doit faire. Les mini-jeux se jouent à une main, pour le grand public. L’app doit consommer le moins possible : le GPS reste gourmand par nature.",
    cityTech:
      "Unity · iOS / Android · GPS · ArcGIS · mini-jeux · réalité augmentée · base de parcours · soumission stores.",
    cityAr:
      "Réalité augmentée : conception et intégration, à partir des outils mobiles mis à disposition.",
    cityAlt1: "Affiche City Tour Game : À la quête des secrets de Nice, Marcel et les personnages devant la ville.",
    cityAlt2: "Écran de jeu à Place Masséna : Marcel, dialogue, carnet, vidéos et bouton Play.",
    cityAlt3: "Carte de Nice dans l’application, avec l’indication Direction le Vieux Nice.",
    cityAlt4: "Capture store : itinéraire GPS vers la prochaine étape, temps de marche et distance.",
    cityAlt5: "Visuel store : téléphone City Tour Game devant la promenade, version française et anglaise.",
    cityAlt6: "Visuel store : carte des étapes, parcours dans Nice et activité durable.",
    cityAlt7: "Visuel store : parcours géolocalisé, sites, mini-jeux, photos, vidéos et pépites culturelles.",
    titleFrancis: "Francis & Co — Alexandre Raumel",
    francisKicker: "2021 · Unreal · PC · projet Isart Digital",
    francisMeta:
      "Gameplay programmer · cohérence gamefeel avec Alexis Perrault · 3C van · éjection, caméra de fight, pente · tools quêtes et dialogues · shaders et contrastes",
    francisLede: "Deux 3C, une grammaire.",
    francisHeroAlt: "Visuel clé de Francis & Co : logo graffiti et trois personnages adolescents.",
    francisClipTitle: "Extrait de gameplay de Francis & Co",
    francisGame:
      "Francis & Co suit un groupe d’ados dans une San Francisco miniature. En exploration, tu conduis le van en vue du dessus. En combat, vue 2D de profil, tour par tour : tu choisis les tricks de deux skaters pour éjecter les autres hors écran.",
    francisProblem:
      "Deux contrôles dans le même jeu. Le van est analogique, un jouet urbain. Le combat est discret, tricks, pente qui avance. Chaque mode a son langage. Il fallait une grammaire commune, lisible pour enfants et adultes : cartoon prononcé, qui joue avec les clichés du genre.",
    francisD1t: "3C van.",
    francisD1:
      " En exploration, le van se conduit en vue du dessus dans une San Francisco miniature : un véhicule analogique, à l’échelle d’un jouet urbain. Caméra top-down, contrôle simple. Réglage nerveux, presque arcade, pour un jouet satisfaisant : accélération rapide, sprint possible, contrôle très proche d’une voiture télécommandée analogique.",
    francisD2t: "Pont = cut d’arbitre.",
    francisD2:
      " Sélection des deux skaters, puis chargement, travelling sur la pente, FX, apparition de l’arbitre. La voix de l’arbitre aide à l’immersion, comme au lancement d’un match de sport. Les deux 3C restent deux langages. La continuité passe par la validation d’input, la palette, le ton skaters. Le shake répond à l’impact du skate.",
    francisD3t: "Feel du combat.",
    francisD3: " Éjection hors écran, caméra de fight, réglage de la pente. La manche a un corps, même au tour par tour.",
    francisDid:
      "Contrôle du van. Cohérence feel avec Alexis Perrault. Combat : éjection, caméra, pente, shake lié à l’impact du skate. Tools de quêtes modulables et de dialogues. Shaders et contrastes sur tout le jeu, surtout pour lire la ville en top-down.",
    francisTools:
      "Les tools de quêtes et de dialogues servaient aux game designers et aux gameplay programmers, pour produire les quêtes et les dialogues.",
    francisToolsAll: "Toutes les quêtes et tous les dialogues du jeu ont été produits avec ces tools.",
    francisTeam:
      "La structure de manche et le choix des tricks. Cohérence feel partagée avec Alexis Perrault. Art, son, le reste : l’équipe.",
    francisA11y:
      "Shaders et contrastes pour la lisibilité, surtout en top-down. Le combat 2D de profil avait un autre contrat de lecture. La page itch tague le jeu color-blind friendly.",
    francisTech:
      "Unreal · 3C véhicule · caméra de fight · shake d’impact · tools quêtes / dialogues · shaders et contrastes.",
    francisAlt1: "Visuel clé de Francis & Co : logo graffiti et trois personnages adolescents.",
    francisAltVan: "Francis & Co : le van de l’équipe sur le Golden Gate Bridge, au coucher du soleil.",
    francisAlt2: "Vue du dessus : van dans un quartier de San Francisco, interface de quête Grand Battle.",
    francisAlt3: "Vue du dessus : van dans une rue de Chinatown, lanternes orange au-dessus du passage piéton.",
    francisAlt4: "Dialogue : Lisa salue le groupe, portraits des personnages et boutons Continuer / Passer.",
    francisAlt5: "Boutique Kathy’s Workshop : achat de vans miniatures, dont la Mistery Machine.",
    francisAlt6: "Course de skate au tour par tour dans une descente, avec le Golden Gate en fond et la fiche Darkslide.",
    francisAlt7: "Écran de victoire après une course de skate, portraits des deux personnages principaux.",
    titleAbout: "À propos — Alexandre Raumel",
    aboutKicker: "À propos",
    aboutLede: "Gameplay programmer — Game feel, 3C & UX",
    aboutP1:
      "Ce qui m’a amené à la programmation, ce n’est pas le code — c’est l’intention. Faire sentir quelque chose au joueur. Exprimer ce qui ne se dit pas avec des mots ou des images, mais qui se vit en jouant.",
    aboutP2:
      "Le gameplay est un langage. Un système bien conçu crée l’émotion juste. Le feel ne tombe pas du ciel : il se règle. L’accessibilité, la clarté et l’inclusion font partie de cette exigence — je suis deutéranope, ça n’est pas un patch, c’est une lentille.",
    aboutWorkT: "Où je travaille",
    aboutWork:
      "Unity en premier (tools, caméra, input, audio, proto, live). Unreal en secondaire (Blueprint, C++ branché aux nœuds, shaders).",
    aboutSearch:
      "Je cherche un CDI, un CDD ou une mission. Les deux niveaux de contrat restent ouverts, avec une préférence pour le CDI ou le CDD.",
    aboutPlace:
      "Remote, région bordelaise ou toulousaine. Déplacements possibles. Disponible tout de suite.",
    aboutXp: "5 ans d’expérience.",
    aboutPathT: "Parcours récent",
    aboutPath:
      "2021 Francis & Co, projet Isart Digital · 2022 Scent of Sorrow, projet de fin d’études · 2023–24 Babaoo, studio Babaoo (sortie fin 2023) · 2025–26 City Tour Game, Noviaquest (sortie fin juin 2026).",
    aboutPortraitAlt: "Portrait d’Alexandre Raumel, lunettes, chemise claire, fond de mur.",
    titleTeach: "Enseignement — Alexandre Raumel",
    teachKickerPage: "Page partageable",
    teachH1: "Enseignement",
    teachLede:
      "J’enseigne le game design et la programmation, avec un regard gamefeel. Cette page peut être partagée aux écoles.",
    teachOfferT: "Ce que je peux faire pour une école",
    teachOfferRole: "Je peux animer un atelier, ou intervenir comme enseignant.",
    teachOfferFormat:
      "Présentiel de préférence. Le distanciel est possible, en visioconférence. En français.",
    teachOfferScope: "La durée et le format se discutent selon les besoins.",
    teachOfferPrep:
      "Un délai de préparation des cours est à prévoir. Il varie selon la quantité à préparer, et selon qu’un plan de cours et d’anciennes versions sont fournis ou non.",
    teachRubikaT: "Rubika — Valenciennes",
    teachRubika:
      "D’octobre 2023 à avril 2026, en présentiel. Ateliers d’initiation au game design et à la programmation, d’une semaine. Public : des lycéens de 15 ans aux étudiants de 21/22 ans.",
    teachRubikaProg:
      "Au programme : fondamentaux de game design, fondamentaux de level design, pitch, analyse de jeu, introduction au C# et à Unity, bases de POO.",
    teachRubikaWork:
      "Les étudiants produisaient des documents de game design, une reproduction du jeu de puzzle Rush, puis un pitch oral.",
    teachMentorT: "ENJMIN",
    teachMentor:
      "Suivi d’un apprenti programmeur gameplay / prototypeur, sur 18 mois : travail dans Unity, qualité de code, process de travail.",
    teachJury: "Jury des projets de fin d’année.",
    teachContactT: "Contact",
    teachContact: "Pour une intervention ou un suivi :",
    teachPortraitAlt: "Portrait d’Alexandre Raumel",
    teachClassAlt: "Alexandre Raumel en salle de classe Rubika, devant le tableau, étudiants de dos.",
    skip: "Aller au contenu",
    backProjects: "Retour aux projets",
    back: "Retour",
    pageDots: "Sur cette page",
    dotIntro: "Accueil",
    lightboxOpen: "Agrandir l’image",
    lightboxClose: "Fermer",
    lightboxPrev: "Image précédente",
    lightboxNext: "Image suivante",
    lightboxLabel: "Image agrandie",
  },
  en: {
    brandRole: "Gameplay programmer — Game feel, 3C & UX",
    navWork: "Work",
    navTeach: "Teaching",
    navAbout: "About",
    navContact: "Contact",
    prefs: "Preferences",
    lang: "Language",
    theme: "Theme",
    themeSystem: "System",
    themeLight: "Light",
    themeDark: "Dark",
    contrast: "Contrast",
    contrastDefault: "Default",
    contrastHigh: "Higher",
    text: "Text",
    textDefault: "Default",
    textLg: "Larger",
    eyebrow: "Gameplay programmer",
    h1: "Making an intention playable.",
    lede: "I design 3Cs, cameras and feedback so players feel something — clearly, and for more bodies. Accessibility and feel are the same job.",
    ctaWork: "See the work",
    ctaContact: "Role or freelance",
    menu: "Menu",
    menuClose: "Close",
    ctaContinue: "Continue",
    situation: "Gameplay programmer · 5 years · Unity / Unreal · permanent, fixed-term or freelance",
    situationPlace: "Remote · Bordeaux or Toulouse · available immediately",
    contactLead: "Permanent, fixed-term, or freelance. Available immediately.",
    navMain: "Primary",
    orderLabel: "Project order",
    ficheGame: "The game",
    ficheProblem: "The problem",
    ficheDecisions: "Decisions",
    ficheDid: "What I did",
    ficheTeam: "What I did not do alone",
    ficheA11y: "UX / accessibility",
    ficheTech: "Technical",
    ficheTrailer: "Trailer",
    ficheClip: "Clip",
    ficheCaptures: "Screenshots",
    watchYoutube: "Watch the video on YouTube",
    watchVideo: "Open the video",
    playItch: "Play (itch.io)",
    officialSite: "Official site",
    methodKicker: "The method",
    workLead: "Four proofs. One craft.",
    teachKicker: "Teaching",
    readFiche: "Read the case",
    p1t: "3C",
    p1: "The player’s body: controls, weight, affordance. What sits in the hands.",
    p2t: "Camera",
    p2: "Gaze as language: attention, emotion, readability — not a default Cinemachine rig.",
    p3t: "Feedback & accessibility",
    p3: "How the game answers. Color vision, motion sickness, contrast: designed in, not patched on.",
    workTitle: "Work",
    allProjects: "My work",
    projectsH1: "My work",
    projectsLede: "Four proofs. One craft.",
    titleProjects: "My work — Alexandre Raumel",
    metaProjects:
      "Alexandre Raumel’s four projects: Scent of Sorrow, Babaoo, City Tour Game, Francis & Co.",
    railLabel: "Projects, horizontal scroll",
    railPrev: "Previous",
    railNext: "Next",
    railPause: "Pause",
    railPlay: "Play",
    orderSignature: "Signature",
    orderChrono: "Chronological",
    timelineLabel: "Production order",
    teachTitle: "I also teach.",
    teachBody:
      "I ran introductory workshops in game design and programming at Rubika Valenciennes, from October 2023 to April 2026. Apprentice mentoring and jury work at ENJMIN. Separate page, shareable with schools.",
    teachCta: "Teaching",
    footerA11y: "Aiming for WCAG 2.2 AA · FR / EN · preferences, contrast, larger text",
    titleHome: "Alexandre Raumel — Gameplay programmer",
    metaHome: "Gameplay programmer focused on game feel, 3C, camera and accessibility.",
    coverTag: "Game feel · 3C · UX",
    titleScent: "Scent of Sorrow — Alexandre Raumel",
    scentKicker: "2022 · Unity · PC",
    scentMeta:
      "Game design & programming · one-year thesis, playable on itch · camera tied to movement (with Alexis Perrault) · technical guarantor · staging of the narrative flow",
    scentLedeBefore: "Making the player ",
    scentLedeEm: "be",
    scentLedeAfter: " an abandoned dog: the body first, the story after.",
    scentHeroAlt:
      "Scent of Sorrow key art: silhouette of a dog sniffing in an autumn forest, with the game logo.",
    scentTrailerTitle: "Scent of Sorrow trailer",
    scentGame:
      "You play as Lula, in first person. Smell is used to read the forest and piece memory fragments back together. The theme is abandonment — a situation, not a speech.",
    scentProblem1:
      "Confront what a dog is with the idea we already have of one. Both weigh the same in the offer. Too close to the cliché: a costume. Too close to the real: it does not “feel like a dog”, and it causes strong motion sickness. Realism stops where the player is in pain.",
    scentProblem2:
      "Thesis project, one year, structured like an indie studio — the most experimental so far, because the school frame allowed it.",
    scentD1t: "Familiar pad, animal body.",
    scentD1:
      " Readable 3C layout (move / look / run / jump / crawl). Underneath: head ≠ body. Gaze leads the hindquarters. A front still exists when walking backward. The path curves with mass.",
    scentD2t: "Camera = head, tied to move",
    scentD2: " (with Alexis). Gaze is not stuck on afterwards, on a CharacterController.",
    scentD3t: "Quest staging.",
    scentD3: " The story arrives as staging, not as a journal of objectives.",
    scentTeam:
      "Camera / movement in tandem with Alexis Perrault. Art, sound, level design, the rest of programming: the team. Smell and contrast: team decision.",
    scentTddT: "TDD diagrams",
    scentTddLead: "Three TDD diagrams: forward movement, backward movement, rotation. They show head ≠ body.",
    scentTddForward: "Forward: the head leads with the gaze, the body follows, the path curves.",
    scentTddBack: "Backward: the head’s forward remains readable, movement goes the other way.",
    scentTddRot: "Rotation: the head turns up to a maximum rotation, then the body follows.",
    scentTddForwardAlt:
      "TDD diagram: forward movement. The head leads with the gaze, the body follows, the path curves.",
    scentTddBackAlt:
      "TDD diagram: backward movement. The head’s forward remains readable, movement goes the other way.",
    scentTddRotAlt: "TDD diagram: rotation. The head turns up to a maximum rotation, then the body follows.",
    scentA11y: "The 3C must make Lula felt without making the player sick.",
    scentTech: "Unity · first-person 3C · camera-body · staging events · Xbox pad (TDD diagrams).",
    scentAlt1: "Dog-height view: forest path at dusk, wooden fence, purple and orange sky.",
    scentAlt2: "Dog-height view: wooden bridge at sunrise, orange forest.",
    scentAlt3: "Dog-height view: flowering meadow at sunset, red forest.",
    scentAlt4: "Dog-height view: misty clearing, tall grass, an animal silhouette in the distance.",
    scentAlt5: "Dog-height view: abandoned car in the forest, luminous scent particles.",
    titleBabaoo: "Babaoo — Alexandre Raumel",
    babaooKicker: "2023–2024 · Unity · shipped late 2023",
    babaooMeta: "Technical Game Designer · Level designer · Gameplay Programmer",
    babaooLede: "The frame tells the story.",
    babaooHeroAlt: "Babaoo key art: Brain World characters in a snowy landscape, with the game logo.",
    babaooTrailerTitle: "Babaoo trailer",
    babaooGame:
      "Babaoo is a neuroeducational adventure in the Brain World. The child explores, meets the Distractors, and works on attention. No frontal lesson: story, characters and frame carry the point.",
    babaooProblem:
      "Child audience, fragile attention. A poorly read level, a scene that feels like school, a camera that is too spectacular, a poorly tuned minigame: the child drops out. Exploration had to be designed, staged and tuned under strong constraints.",
    babaooD1t: "Opening.",
    babaooD1:
      " The child first discovers the Brain World, then sees the Distractors arrive as mischievous monkeys. The child had to gradually understand that they are in their brain, or in a symbolic representation. Staging keeps the focus on the main element, to make it stand out more.",
    babaooD2t: "Searching for pieces in the scenery.",
    babaooD2:
      " The child looks for pieces in the scenery. The child had to understand that these were what had disappeared from the machine. The machine had to be shown clearly. The pieces to look for were not to be shown immediately.",
    babaooD3t: "Meeting the inventor.",
    babaooD3:
      " The child meets the inventor as his flying machine crashes. The staging of the crash had to be explicit and impressive.",
    babaooFocus:
      "In these staging beats, the focus stays on the main element, to make it stand out more.",
    babaooCam:
      "The child had to understand what to do. The camera had to avoid being too restricted, so as not to reduce the feeling of freedom and exploration.",
    babaooCut: "Each major element had a camera introduction, with a dedicated cutscene.",
    babaooDid:
      "Level design. Staging. Adventure-mode level design. Tuning, mainly camera, plus Adventure-mode minigame gameplay parameters. Camera system to tell and express under constraint.",
    babaooTeam:
      "The whole product, art, scientific content. Me: Technical Game Designer, Level designer and Gameplay Programmer on these missions.",
    babaooTech: "Unity · Adventure mode · level design · staging · camera · minigame parameters.",
    babaooCapturesNote:
      "Public screenshots. They do not show the opening, the search for pieces, or the meeting with the inventor.",
    babaooAlt1: "Snowy village: a child, a sun character in the foreground, targets.",
    babaooAlt2: "Star characters and a red creature in a village setting.",
    babaooAlt3: "Shield character facing two creatures, game interface.",
    babaooAlt4: "Top-down view: central hole, shapes, score and timer.",
    babaooCap1: "Snowy village: a child, a sun character in the foreground, targets.",
    babaooCap2: "Star characters and a red creature in a village setting.",
    babaooCap3: "Shield character facing two creatures, game interface.",
    babaooCap4: "Top-down view: central hole, shapes, score and timer.",
    titleCity: "City Tour Game — Alexandre Raumel",
    cityKicker: "2025–2026 · Unity · iOS / Android · shipped late June 2026",
    cityMeta: "Lead developer · solo mission · first freelance mission · Noviaquest",
    cityLede: "Shipped alone: the city as a level, all the way to the stores.",
    cityHeroAlt:
      "City Tour Game key art: Marcel and two characters on the Nice promenade, title In Quest for Nice’s Secrets.",
    cityGame:
      "City Tour Game turns a visit to Nice into a playable route. Guided by Marcel, you walk, observe and solve. Geolocation, minigames, augmented reality, short content. About 3 hours, 10 stops, 4.5 km. The level is the city.",
    cityProblem:
      "Deliver a real product, not a prototype: reliable GPS in the street, a readable map, minigames that hold on a phone, reusable routes, then two stores. Apple review is longer and more detailed. Google is simpler, with little room to explain. The app is tested outdoors, in Nice. Play testers were not there.",
    cityD1t: "GPS + custom ArcGIS map.",
    cityD1: " The player must know where to go, without turning the visit into map reading.",
    cityD2t: "All the minigames.",
    cityD2: " Stops stay games, not a string of quizzes laid over a guide.",
    cityD3t: "Database to duplicate routes.",
    cityD3: " A route is not hardcoded: its structure can be replayed elsewhere.",
    cityD4t: "Ship on both stores.",
    cityD4: " Precise test instructions on Google, because the reviewer cannot play the experience in the street.",
    cityA11y:
      "Outdoors, the player walks with the phone. GPS and map must stay readable while moving. Text must stay readable while walking. The app colours were reviewed for strong sunlight. If GPS is lost, the player knows what to do. Minigames can be played with one hand, for a general audience. The app must use as little battery as possible: GPS remains power-hungry by nature.",
    cityTech:
      "Unity · iOS / Android · GPS · ArcGIS · minigames · augmented reality · route database · store submission.",
    cityAr:
      "Augmented reality: design and integration, from the mobile tools made available.",
    cityAlt1: "City Tour Game poster: In Quest for Nice’s Secrets, Marcel and characters in front of the city.",
    cityAlt2: "Game screen at Place Masséna: Marcel, dialogue, notebook, videos and Play button.",
    cityAlt3: "Nice map in the app, with the Direction le Vieux Nice prompt.",
    cityAlt4: "Store screenshot: GPS route to the next stop, walking time and distance.",
    cityAlt5: "Store visual: City Tour Game phone in front of the promenade, French and English versions.",
    cityAlt6: "Store visual: stop map, route through Nice and sustainable activity.",
    cityAlt7: "Store visual: geolocated route, sites, minigames, photos, videos and cultural finds.",
    titleFrancis: "Francis & Co — Alexandre Raumel",
    francisKicker: "2021 · Unreal · PC · Isart Digital school project",
    francisMeta:
      "Gameplay programmer · gamefeel coherence with Alexis Perrault · van 3C · ejection, fight camera, slope · quest and dialogue tools · shaders and contrast",
    francisLede: "Two 3Cs, one grammar.",
    francisHeroAlt: "Francis & Co key art: graffiti logo and three teenage characters.",
    francisClipTitle: "Francis & Co gameplay clip",
    francisGame:
      "Francis & Co follows a group of teens in a miniature San Francisco. In exploration, you drive the van from above. In combat, 2D side view, turn-based: you choose the tricks of two skaters to eject the others off screen.",
    francisProblem:
      "Two controls in the same game. The van is analog, an urban toy. Combat is discrete, tricks, a slope that advances. Each mode has its language. A shared grammar was needed, readable for children and adults: pronounced cartoon, playing with genre clichés.",
    francisD1t: "Van 3C.",
    francisD1:
      " In exploration, the van is driven from above in a miniature San Francisco: an analog vehicle, at the scale of an urban toy. Top-down camera, simple control. Nervous tuning, almost arcade, for a satisfying toy: fast acceleration, sprint possible, control very close to an analog remote-controlled car.",
    francisD2t: "Bridge = referee cut.",
    francisD2:
      " Select the two skaters, then loading, travelling down the slope, FX, referee appearance. The referee’s voice helps immersion, like the start of a sports match. The two 3Cs stay two languages. Continuity goes through input validation, palette, skater tone. Shake answers the skate impact.",
    francisD3t: "Combat feel.",
    francisD3: " Ejection off screen, fight camera, slope tuning. The round has a body, even turn-based.",
    francisDid:
      "Van control. Feel coherence with Alexis Perrault. Combat: ejection, camera, slope, shake tied to skate impact. Modular quest tools and dialogue tools. Shaders and contrast across the whole game, especially to read the city from above.",
    francisTools:
      "The quest and dialogue tools were used by game designers and gameplay programmers, to produce the quests and dialogues.",
    francisToolsAll: "All the game’s quests and dialogues were produced with these tools.",
    francisTeam:
      "Round structure and trick selection. Feel coherence shared with Alexis Perrault. Art, sound, the rest: the team.",
    francisA11y:
      "Shaders and contrast for readability, especially from above. 2D side-view combat had another reading contract. The itch page tags the game color-blind friendly.",
    francisTech: "Unreal · vehicle 3C · fight camera · impact shake · quest / dialogue tools · shaders and contrast.",
    francisAlt1: "Francis & Co key art: graffiti logo and three teenage characters.",
    francisAltVan: "Francis & Co: the team van on the Golden Gate Bridge at sunset.",
    francisAlt2: "Top-down view: van in a San Francisco neighborhood, Grand Battle quest interface.",
    francisAlt3: "Top-down view: van on a Chinatown street, orange lanterns above the crosswalk.",
    francisAlt4: "Dialogue: Lisa greets the group, character portraits and Continue / Skip buttons.",
    francisAlt5: "Kathy’s Workshop: buying miniature vans, including the Mistery Machine.",
    francisAlt6: "Turn-based skate race downhill, Golden Gate in the background and the Darkslide card.",
    francisAlt7: "Victory screen after a skate race, portraits of the two main characters.",
    titleAbout: "About — Alexandre Raumel",
    aboutKicker: "About",
    aboutLede: "Gameplay programmer — Game feel, 3C & UX",
    aboutP1:
      "What brought me to programming was not code — it was intention. Making the player feel something. Expressing what cannot be said with words or images, but is lived by playing.",
    aboutP2:
      "Gameplay is a language. A well-designed system creates the right emotion. Feel does not fall from the sky: it is tuned. Accessibility, clarity and inclusion are part of that demand — I am deuteranomalous, it is not a patch, it is a lens.",
    aboutWorkT: "Where I work",
    aboutWork:
      "Unity first (tools, camera, input, audio, proto, live). Unreal second (Blueprint, C++ wired to nodes, shaders).",
    aboutSearch:
      "I am looking for a permanent role, a fixed-term role, or a freelance assignment. Both stay open, with a preference for permanent or fixed-term.",
    aboutPlace:
      "Remote, Bordeaux or Toulouse area. Travel possible. Available immediately.",
    aboutXp: "5 years of experience.",
    aboutPathT: "Recent path",
    aboutPath:
      "2021 Francis & Co, Isart Digital school project · 2022 Scent of Sorrow, thesis project · 2023–24 Babaoo, Babaoo studio (shipped late 2023) · 2025–26 City Tour Game, Noviaquest (shipped late June 2026).",
    aboutPortraitAlt: "Portrait of Alexandre Raumel, glasses, light shirt, wall background.",
    titleTeach: "Teaching — Alexandre Raumel",
    teachKickerPage: "Shareable page",
    teachH1: "Teaching",
    teachLede:
      "I teach game design and programming, with a gamefeel eye. This page can be shared with schools.",
    teachOfferT: "What I can do for a school",
    teachOfferRole: "I can run a workshop, or teach as a guest instructor.",
    teachOfferFormat:
      "In person preferred. Remote is possible, by videoconference. In French.",
    teachOfferScope: "Duration and format are discussed according to the needs.",
    teachOfferPrep:
      "Course preparation time is needed. It varies with the amount to prepare, and with whether a course plan and previous versions are provided.",
    teachRubikaT: "Rubika — Valenciennes",
    teachRubika:
      "From October 2023 to April 2026, in person. One-week introductory workshops in game design and programming. Audience: high-school students aged 15 through students aged 21/22.",
    teachRubikaProg:
      "On the programme: game design fundamentals, level design fundamentals, pitch, game analysis, introduction to C# and Unity, OOP basics.",
    teachRubikaWork:
      "Students produced game design documents, a reproduction of the puzzle game Rush, then an oral pitch.",
    teachMentorT: "ENJMIN",
    teachMentor:
      "18-month mentoring of a gameplay programmer / prototyper apprentice: Unity work, code quality, work process.",
    teachJury: "Jury for end-of-year projects.",
    teachContactT: "Contact",
    teachContact: "For a workshop or mentoring:",
    teachPortraitAlt: "Portrait of Alexandre Raumel",
    teachClassAlt: "Alexandre Raumel in a Rubika classroom, in front of the board, students seen from behind.",
    skip: "Skip to content",
    backProjects: "Back to projects",
    back: "Back",
    pageDots: "On this page",
    dotIntro: "Home",
    lightboxOpen: "Enlarge image",
    lightboxClose: "Close",
    lightboxPrev: "Previous image",
    lightboxNext: "Next image",
    lightboxLabel: "Enlarged image",
  },
};

const root = document.documentElement;

function getStore(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function setStore(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
}

function currentLang() {
  return root.getAttribute("lang") === "en" ? "en" : "fr";
}

function applyLang(lang) {
  root.setAttribute("lang", lang);
  setStore("lang", lang);
  const dict = i18n[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key]) el.setAttribute("alt", dict[key]);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (dict[key]) el.setAttribute("title", dict[key]);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key]) el.setAttribute("aria-label", dict[key]);
  });
  document.querySelectorAll("[data-i18n-content]").forEach((el) => {
    const key = el.getAttribute("data-i18n-content");
    if (dict[key]) el.setAttribute("content", dict[key]);
  });
  const titleEl = document.querySelector("title[data-i18n]");
  if (titleEl) {
    const key = titleEl.getAttribute("data-i18n");
    if (dict[key]) document.title = dict[key];
  }
  document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
    btn.textContent = lang.toUpperCase();
  });
  document.querySelectorAll("[data-lang-set]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang-set") === lang));
  });
  syncMenuLabel();
  syncPrefToggles();
  renderCards();
  renderPageDots();
  syncLightboxLabels();
  syncFicheBackLabels();
}

function resolvedTheme(theme = getStore("theme", "system")) {
  if (theme === "light" || theme === "dark") return theme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  const next = theme === "light" || theme === "dark" ? theme : "system";
  root.setAttribute("data-theme", resolvedTheme(next));
  setStore("theme", next);
  syncPrefToggles();
}

function applyContrast(value) {
  root.setAttribute("data-contrast", value);
  setStore("contrast", value);
  syncPrefToggles();
}

function applyText(value) {
  root.setAttribute("data-text", value);
  setStore("text", value);
  syncPrefToggles();
  syncMenuClearance();
}

function syncPrefToggles() {
  const dict = i18n[currentLang()];
  const theme = resolvedTheme();
  const contrastOn = root.getAttribute("data-contrast") === "high";
  const textOn = root.getAttribute("data-text") === "lg";
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(theme === "dark"));
  });
  document.querySelectorAll("[data-theme-label]").forEach((el) => {
    el.textContent = theme === "dark" ? dict.themeDark : dict.themeLight;
  });
  document.querySelectorAll("[data-contrast-toggle]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(contrastOn));
  });
  document.querySelectorAll("[data-text-toggle]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(textOn));
  });
}

function orderMode() {
  return getStore("order", "signature");
}

function sortedProjects(mode = orderMode()) {
  return [...projects].sort((a, b) =>
    mode === "chrono" ? a.orderChrono - b.orderChrono : a.orderSignature - b.orderSignature
  );
}

function railCardMarkup(project, lang, hidden) {
  return `
    <a class="rail-card" href="${project.href}" draggable="false"${hidden ? ' tabindex="-1" aria-hidden="true"' : ""}>
      <img src="${project.image}" alt="${hidden ? "" : project.media[lang]}" width="1600" height="900" draggable="false" />
      <div class="rail-card-copy">
        <p class="rail-genre">${project.genre[lang]}</p>
        <h2>${project.title[lang]}</h2>
        <p class="meta">${project.meta[lang]}</p>
        <p class="chapter-line">${project.line[lang]}</p>
      </div>
    </a>`;
}

function listCardMarkup(project, lang, dict) {
  return `
    <a class="card" href="${project.href}">
      <div class="card-media">
        <img src="${project.image}" alt="${project.media[lang]}" width="1600" height="900" />
      </div>
      <div class="card-body">
        <p class="meta">${project.meta[lang]}</p>
        <h2>${project.title[lang]}</h2>
        <p>${project.line[lang]}</p>
        <p class="card-cta">${dict.readFiche}</p>
      </div>
    </a>`;
}

function renderCards() {
  const lang = currentLang();
  const dict = i18n[lang];
  const rail = document.querySelector("[data-cards]");
  const list = document.querySelector("[data-project-list]");

  if (rail) {
    const homeOrder = sortedProjects("signature");
    const cards = homeOrder.map((project) => railCardMarkup(project, lang, false)).join("");
    const clones = homeOrder.map((project) => railCardMarkup(project, lang, true)).join("");
    rail.innerHTML = cards + clones;
    initProjectRail();
  }

  if (list) {
    list.innerHTML = sortedProjects().map((project) => listCardMarkup(project, lang, dict)).join("");
  }

  renderPageDots();
  initChapterMotion();
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

let chapterObserver;

function initChapterMotion() {
  const chapters = [...document.querySelectorAll(".chapter")];
  if (!chapters.length) return;

  if (chapterObserver) chapterObserver.disconnect();

  if (prefersReducedMotion()) {
    document.body.classList.remove("motion-ready");
    chapters.forEach((chapter) => chapter.classList.add("is-inview"));
    return;
  }

  document.body.classList.add("motion-ready");
  chapterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-inview");
        chapterObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
  );

  chapters.forEach((chapter) => {
    chapter.classList.remove("is-inview");
    chapterObserver.observe(chapter);
  });
}

function spotLabel(el) {
  const dict = i18n[currentLang()];
  const key = el.getAttribute("data-i18n-spot");
  if (key && dict[key]) return dict[key];
  const explicit = el.getAttribute("data-spot");
  if (explicit) return explicit;
  return el.querySelector("h1, h2")?.textContent?.trim() || el.id;
}

function renderPageDots() {
  const nav = document.querySelector("[data-page-dots]");
  if (!nav) return;
  const spots = [...document.querySelectorAll("[data-spot][id]")];
  if (spots.length < 2) {
    nav.hidden = true;
    return;
  }
  const dict = i18n[currentLang()];
  nav.hidden = false;
  nav.setAttribute("aria-label", dict.pageDots);
  nav.innerHTML = spots
    .map(
      (el) => `
      <a class="page-dot" href="#${el.id}">
        <span class="page-dot-label">${spotLabel(el)}</span>
        <span class="page-dot-mark" aria-hidden="true"></span>
      </a>`
    )
    .join("");
  updateActiveDot();
}

function pageSpots() {
  return [...document.querySelectorAll("[data-spot][id]")];
}

function currentSpotIndex(spots = pageSpots()) {
  if (!spots.length) return 0;
  if (window.scrollY <= 4) return 0;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (maxScroll > 0 && window.scrollY >= maxScroll - 4) return spots.length - 1;

  const align = snapTopOffset() + 24;
  let index = 0;
  spots.forEach((el, i) => {
    if (el.getBoundingClientRect().top <= align) index = i;
  });
  return index;
}

function updateActiveDot() {
  const nav = document.querySelector("[data-page-dots]");
  if (!nav || nav.hidden) return;
  const spots = pageSpots();
  if (!spots.length) return;
  const currentIndex = currentSpotIndex(spots);
  nav.querySelectorAll(".page-dot").forEach((dot, index) => {
    const on = index === currentIndex;
    if (on) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
    dot.classList.toggle("is-past", index < currentIndex);
  });
}

function initPageDots() {
  const nav = document.querySelector("[data-page-dots]");
  if (!nav) return;

  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (!link || !nav.contains(link)) return;
    const id = link.getAttribute("href")?.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
    updateActiveDot();
  });

  renderPageDots();

  window.addEventListener("scroll", updateActiveDot, { passive: true });
  window.addEventListener("resize", updateActiveDot);
}

function syncOrderButtons() {
  const mode = orderMode();
  document.querySelectorAll("[data-order]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.getAttribute("data-order") === mode));
  });
}

function initPrefs() {
  const lang = getStore("lang", "fr");
  const theme = getStore("theme", "system");
  const contrast = getStore("contrast", "default");
  const text = getStore("text", "default");
  applyLang(lang);
  applyTheme(theme);
  applyContrast(contrast);
  applyText(text);
  syncOrderButtons();
}

function placePopover(panel, anchor) {
  if (!panel || !anchor) return;
  const rect = anchor.getBoundingClientRect();
  panel.hidden = false;
  const width = panel.offsetWidth;
  const height = panel.offsetHeight;
  let left = rect.right - width;
  left = Math.max(8, Math.min(left, window.innerWidth - width - 8));
  let top = rect.bottom + 8;
  if (top + height > window.innerHeight - 8) {
    top = Math.max(8, rect.top - height - 8);
  }
  panel.style.top = `${Math.round(top)}px`;
  panel.style.left = `${Math.round(left)}px`;
}

function visibleToggle(selector) {
  return [...document.querySelectorAll(selector)].find((btn) => {
    const rect = btn.getBoundingClientRect();
    const style = getComputedStyle(btn);
    return (
      rect.width > 0 &&
      rect.height > 0 &&
      rect.bottom > 0 &&
      rect.top < window.innerHeight &&
      style.visibility !== "hidden" &&
      style.pointerEvents !== "none"
    );
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initPrefs();

  const prefs = document.querySelector("[data-prefs]");
  const langPanel = document.querySelector("[data-lang-panel]");
  const prefsToggles = document.querySelectorAll("[data-prefs-toggle]");
  const langToggles = document.querySelectorAll("[data-lang-toggle]");

  let langAnchor = null;
  let prefsAnchor = null;

  const setPrefsOpen = (open, anchor) => {
    if (!prefs) return;
    prefs.classList.toggle("is-open", open);
    prefs.hidden = !open;
    prefsToggles.forEach((btn) => btn.setAttribute("aria-expanded", String(open)));
    if (open) {
      prefsAnchor = anchor || prefsAnchor || visibleToggle("[data-prefs-toggle]");
      placePopover(prefs, prefsAnchor);
    }
  };

  const setLangOpen = (open, anchor) => {
    if (!langPanel) return;
    langPanel.classList.toggle("is-open", open);
    langPanel.hidden = !open;
    langToggles.forEach((btn) => btn.setAttribute("aria-expanded", String(open)));
    if (open) {
      langAnchor = anchor || langAnchor || visibleToggle("[data-lang-toggle]");
      placePopover(langPanel, langAnchor);
    }
  };

  const closeOverlays = () => {
    setPrefsOpen(false);
    setLangOpen(false);
  };

  langToggles.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const next = !langPanel?.classList.contains("is-open");
      setPrefsOpen(false);
      setLangOpen(next, btn);
    });
  });

  document.querySelectorAll("[data-lang-set]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLang(btn.getAttribute("data-lang-set"));
      closeOverlays();
    });
  });

  prefsToggles.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const next = !prefs?.classList.contains("is-open");
      setLangOpen(false);
      setPrefsOpen(next, btn);
    });
  });

  document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
    applyTheme(resolvedTheme() === "dark" ? "light" : "dark");
  });
  document.querySelector("[data-contrast-toggle]")?.addEventListener("click", () => {
    applyContrast(root.getAttribute("data-contrast") === "high" ? "default" : "high");
  });
  document.querySelector("[data-text-toggle]")?.addEventListener("click", () => {
    applyText(root.getAttribute("data-text") === "lg" ? "default" : "lg");
  });

  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-lang-toggle], [data-lang-panel], [data-prefs-toggle], [data-prefs]")) {
      return;
    }
    closeOverlays();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeOverlays();
  });

  window.addEventListener("resize", () => {
    if (langPanel?.classList.contains("is-open")) placePopover(langPanel, langAnchor);
    if (prefs?.classList.contains("is-open")) placePopover(prefs, prefsAnchor);
  });

  document.querySelectorAll("[data-order]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setStore("order", btn.getAttribute("data-order"));
      syncOrderButtons();
      renderCards();
    });
  });

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (getStore("theme", "system") === "system") applyTheme("system");
  });
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", () => {
    initChapterMotion();
    initProjectRail();
  });

  initProjectRail();

  let lastY = window.scrollY;
  window.addEventListener(
    "scroll",
    () => {
      if (Math.abs(window.scrollY - lastY) >= 6) closeOverlays();
      lastY = window.scrollY;
    },
    { passive: true }
  );

  initHomeHeader();
  initPageDots();
  initSectionSnap();
  initLightbox();
  arrivedByReturn = consumeReturning();
  rememberIncomingOrigin(arrivedByReturn);
  initProjectOrigin();
  initBackLinks();
  initPageTransitions();
  initCoverNameCenter();
  restorePageReturn();
  window.addEventListener("pageshow", restorePageReturn);
});

let arrivedByReturn = false;

function pageFile(pathname = location.pathname) {
  return pathname.split("/").pop() || "index.html";
}

function isHomePath(pathname = location.pathname) {
  if (!pathname) return false;
  return pageFile(pathname) === "index.html";
}

function isProjectFiche(pathname = location.pathname) {
  return ["scent.html", "babaoo.html", "city-tour.html", "francis.html"].includes(pageFile(pathname));
}

function isReturnPage(pathname = location.pathname) {
  return isProjectFiche(pathname) || ["enseignement.html", "about.html"].includes(pageFile(pathname));
}

function readSessionJson(key) {
  try {
    return JSON.parse(sessionStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

function writeSessionJson(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

function originStoreKey(page = pageFile()) {
  return `return-origin:${pageFile(page)}`;
}

function currentOrigin() {
  return {
    path: pageFile(),
    hash: location.hash,
    scrollY: Math.round(window.scrollY),
    railIndex: document.querySelector("[data-project-rail]") ? railState.index : null,
  };
}

function rememberProjectOrigin(destPage) {
  const origin = currentOrigin();
  writeSessionJson("project-return", origin);
  if (destPage && isReturnPage(destPage)) writeSessionJson(originStoreKey(destPage), origin);
}

function consumeReturning() {
  const target = readSessionJson("returning-to");
  if (!target) return false;
  try {
    sessionStorage.removeItem("returning-to");
  } catch {
    /* ignore */
  }
  return pageFile(target) === pageFile() || (isHomePath() && isHomePath(target));
}

function rememberIncomingOrigin(arrivedByReturn) {
  if (!isReturnPage() || arrivedByReturn) return;
  const refPath = referrerPath();
  if (!refPath || pageFile(refPath) === pageFile()) return;
  const saved = readSessionJson(originStoreKey()) || readSessionJson("project-return");
  if (saved && pageFile(saved.path) === pageFile(refPath)) {
    writeSessionJson(originStoreKey(), saved);
    return;
  }
  let hash = "";
  try {
    hash = document.referrer ? new URL(document.referrer).hash : "";
  } catch {
    /* ignore */
  }
  const origin = {
    path: isHomePath(refPath) ? "index.html" : pageFile(refPath),
    hash,
    scrollY: 0,
    railIndex: null,
  };
  writeSessionJson("project-return", origin);
  writeSessionJson(originStoreKey(), origin);
}

function initProjectOrigin() {
  document.addEventListener(
    "click",
    (event) => {
      const link = event.target.closest("a[href]");
      if (!link || link.hasAttribute("data-back")) return;
      let url;
      try {
        url = new URL(link.href, location.href);
      } catch {
        return;
      }
      if (url.origin !== location.origin) return;
      if (pageFile(url.pathname) === pageFile() && url.hash === location.hash) return;
      rememberProjectOrigin(url.pathname);
    },
    true
  );
}

function referrerPath() {
  try {
    const ref = document.referrer ? new URL(document.referrer) : null;
    if (ref && ref.origin === location.origin) return ref.pathname;
  } catch {
    /* ignore */
  }
  return null;
}

function originHref(saved) {
  if (!saved) return isProjectFiche() ? "projets.html" : "index.html";
  const file = isHomePath(saved.path) ? "index.html" : saved.path;
  return saved.hash ? `${file}${saved.hash}` : file;
}

function resolveBackTarget() {
  const saved = readSessionJson(originStoreKey()) || readSessionJson("project-return");
  const refPath = referrerPath();
  if (saved && saved.path && saved.path !== pageFile()) {
    return {
      href: isProjectFiche() && isHomePath(saved.path) ? "index.html#projets" : originHref(saved),
      home: isHomePath(saved.path),
      list: saved.path === "projets.html",
      saved,
    };
  }
  if (arrivedByReturn) {
    return {
      href: isProjectFiche() ? "projets.html" : "index.html",
      home: !isProjectFiche(),
      list: isProjectFiche(),
      saved: null,
    };
  }
  if (refPath && isHomePath(refPath)) {
    return {
      href: isProjectFiche() ? "index.html#projets" : originHref(saved && isHomePath(saved.path) ? saved : { path: "index.html" }),
      home: true,
      list: false,
      saved,
    };
  }
  if (refPath && pageFile(refPath) === "projets.html") {
    return { href: "projets.html", home: false, list: true, saved };
  }
  if (refPath && pageFile(refPath) !== pageFile()) {
    return { href: originHref(saved && pageFile(saved.path) === pageFile(refPath) ? saved : { path: pageFile(refPath) }), home: isHomePath(refPath), list: false, saved };
  }
  if (saved && isHomePath(saved.path)) {
    return {
      href: isProjectFiche() ? "index.html#projets" : originHref(saved),
      home: true,
      list: false,
      saved,
    };
  }
  if (saved && saved.path === "projets.html") {
    return { href: "projets.html", home: false, list: true, saved };
  }
  if (saved && saved.path && saved.path !== pageFile()) {
    return { href: originHref(saved), home: isHomePath(saved.path), list: false, saved };
  }

  return {
    href: isProjectFiche() ? "projets.html" : "index.html",
    home: !isProjectFiche(),
    list: isProjectFiche(),
    saved: null,
  };
}

function syncFicheBackLabels() {
  if (!isReturnPage()) return;
  const dict = i18n[currentLang()];
  document.querySelectorAll(".back-projects").forEach((link) => {
    link.setAttribute("data-back", "");
    const label = link.querySelector("[data-i18n]") || link.querySelector("span:last-child");
    if (!label) return;
    label.setAttribute("data-i18n", "back");
    label.textContent = dict.back;
  });
}

function restorePageReturn() {
  const data = readSessionJson("restore-page") || readSessionJson("restore-home");
  if (!data) return;
  const samePage = !data.path || pageFile(data.path) === pageFile() || (isHomePath() && isHomePath(data.path));
  if (!samePage) return;
  try {
    sessionStorage.removeItem("restore-page");
    sessionStorage.removeItem("restore-home");
  } catch {
    /* ignore */
  }

  if (document.body.classList.contains("home") && data.homeProjects) {
    const section = document.getElementById("projets");
    if (section) section.scrollIntoView({ behavior: "auto", block: "start" });
  } else if (data.hash) {
    const spot = document.querySelector(data.hash);
    if (spot) spot.scrollIntoView({ behavior: "auto", block: "start" });
    else window.scrollTo(0, data.scrollY || 0);
  } else if (Number.isFinite(data.scrollY)) {
    window.scrollTo(0, data.scrollY);
  }

  if (Number.isInteger(data.railIndex) && data.railIndex >= 0) {
    scrollRailTo(data.railIndex, false);
  }
  updateActiveDot();
}

function initCoverNameCenter() {
  const name = document.querySelector(".cover-name");
  if (!name) return;

  const sync = () => {
    const half = name.getBoundingClientRect().height / 2;
    document.documentElement.style.setProperty("--cover-name-half", `${half}px`);
  };

  sync();
  window.addEventListener("resize", sync);
  if (document.fonts?.ready) document.fonts.ready.then(sync);
}

function canGoBack() {
  return window.history.length > 1;
}

function supportsPageViewTransitions() {
  return "onpagereveal" in window;
}

function leavePage(go) {
  if (prefersReducedMotion() || supportsPageViewTransitions()) {
    go();
    return;
  }
  try {
    sessionStorage.setItem("page-transition", "1");
  } catch {
    /* ignore */
  }
  document.documentElement.classList.add("page-leave");
  window.setTimeout(go, 220);
}

function initBackLinks() {
  syncFicheBackLabels();
  const links = document.querySelectorAll("[data-back]");
  if (!links.length) return;

  const target = resolveBackTarget();
  links.forEach((link) => {
    link.setAttribute("href", target.href);
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      leavePage(() => {
        const saved = target.saved || {};
        writeSessionJson("restore-page", {
          path: saved.path || (target.home ? "index.html" : target.list ? "projets.html" : "index.html"),
          hash: saved.hash || "",
          scrollY: Number.isFinite(saved.scrollY) ? saved.scrollY : 0,
          railIndex: Number.isInteger(saved.railIndex) ? saved.railIndex : null,
          homeProjects: Boolean(isProjectFiche() && target.home),
        });
        writeSessionJson("returning-to", pageFile(new URL(target.href, location.href).pathname));
        location.href = target.href;
      });
    });
  });
}

function initPageTransitions() {
  const rootEl = document.documentElement;
  rootEl.classList.add("page-ready");

  const enter = () => {
    rootEl.classList.remove("page-leave");
    let shouldEnter = rootEl.classList.contains("page-enter");
    try {
      shouldEnter = shouldEnter || sessionStorage.getItem("page-transition") === "1";
      sessionStorage.removeItem("page-transition");
    } catch {
      /* ignore */
    }
    if (!shouldEnter || prefersReducedMotion() || supportsPageViewTransitions()) {
      rootEl.classList.remove("page-enter");
      return;
    }
    rootEl.classList.add("page-enter");
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        rootEl.classList.remove("page-enter");
      });
    });
  };

  enter();
  window.addEventListener("pageshow", enter);

  if (supportsPageViewTransitions()) return;

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link || event.defaultPrevented || link.hasAttribute("data-back")) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target && link.target !== "_self") return;
    if (link.hasAttribute("download")) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.search === location.search) return;
    event.preventDefault();
    leavePage(() => {
      location.href = url.href;
    });
  });
}

function snapTopOffset() {
  if (document.body.classList.contains("home")) return 0;
  return document.querySelector(".site-header")?.getBoundingClientRect().height || 0;
}

function sectionCanScrollInside(el, direction) {
  const rect = el.getBoundingClientRect();
  const topLimit = snapTopOffset();
  const overflow = el.offsetHeight - (window.innerHeight - topLimit);
  if (overflow <= Math.max(80, window.innerHeight * 0.12)) return false;
  if (direction > 0) return rect.bottom > window.innerHeight + 2;
  return rect.top < topLimit - 2;
}

function scrollToSpot(el) {
  const reduce = prefersReducedMotion();
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  if (el.id) history.replaceState(null, "", `#${el.id}`);
  updateActiveDot();
}

const railState = {
  paused: false,
  userPaused: false,
  held: false,
  dragging: false,
  ready: false,
  inView: false,
  index: 0,
  timer: 0,
  idleTimer: 0,
  tick: 0,
  jumping: false,
  offset: 0,
  animating: false,
  settle: null,
};

function railViewport() {
  return document.querySelector("[data-rail-viewport]");
}

function railCards() {
  return [...document.querySelectorAll("[data-rail-viewport] .rail-card")];
}

function railRealCount() {
  return Math.floor(railCards().length / 2);
}

function setRailPaused(paused) {
  railState.paused = paused || railState.held || railState.userPaused || prefersReducedMotion();
  const toggle = document.querySelector("[data-rail-toggle]");
  const dict = i18n[currentLang()];
  if (toggle) {
    const paused = railState.userPaused || prefersReducedMotion();
    toggle.classList.toggle("is-paused", paused);
    toggle.setAttribute("aria-label", paused ? dict.railPlay : dict.railPause);
  }
}

function holdRailTemporarily() {
  if (railState.userPaused || prefersReducedMotion()) return;
  railState.held = true;
  setRailPaused(true);
  window.clearTimeout(railState.idleTimer);
  if (railState.dragging) {
    scheduleRail();
    return;
  }
  railState.idleTimer = window.setTimeout(releaseRailHold, 2500);
}

function releaseRailHold() {
  window.clearTimeout(railState.idleTimer);
  if (!railState.held) return;
  if (railState.dragging) return;
  railState.held = false;
  if (railState.userPaused || prefersReducedMotion()) {
    setRailPaused(true);
    scheduleRail();
    return;
  }
  setRailPaused(false);
  scheduleRail();
}

function railTrack() {
  return document.querySelector("[data-cards]");
}

function currentRailOffset() {
  const track = railTrack();
  if (!track) return railState.offset;
  const transform = getComputedStyle(track).transform;
  if (!transform || transform === "none") return railState.offset;
  return -new DOMMatrixReadOnly(transform).m41;
}

function cancelRailAnimation() {
  const track = railTrack();
  if (railState.settle) {
    railState.settle();
    railState.settle = null;
  }
  if (!track) return;
  const offset = currentRailOffset();
  track.classList.remove("is-animating");
  track.style.transform = `translate3d(${-offset}px, 0, 0)`;
  railState.offset = offset;
  railState.animating = false;
}

function setRailOffset(offset, animate) {
  const track = railTrack();
  if (!track) return Promise.resolve();
  cancelRailAnimation();
  railState.offset = offset;
  const smooth = Boolean(animate && !prefersReducedMotion());
  track.classList.toggle("is-animating", smooth);
  track.style.transform = `translate3d(${-offset}px, 0, 0)`;
  if (!smooth) {
    track.classList.remove("is-animating");
    return Promise.resolve();
  }

  railState.animating = true;
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      track.removeEventListener("transitionend", onEnd);
      window.clearTimeout(timer);
      track.classList.remove("is-animating");
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      railState.animating = false;
      railState.settle = null;
      resolve();
    };
    const onEnd = (event) => {
      if (event.target === track && event.propertyName === "transform") finish();
    };
    railState.settle = finish;
    track.addEventListener("transitionend", onEnd);
    const timer = window.setTimeout(finish, 460);
  });
}

function scrollRailTo(index, animate) {
  const card = railCards()[index];
  if (!card) return Promise.resolve();
  railState.index = index;
  return setRailOffset(card.offsetLeft, animate);
}

async function stepRail(direction) {
  const realCount = railRealCount();
  if (!realCount || railState.jumping) return;
  const next = railState.index + direction;

  if (direction > 0 && railState.index === realCount - 1) {
    railState.jumping = true;
    await scrollRailTo(realCount, true);
    scrollRailTo(0, false);
    railState.jumping = false;
    return;
  }

  if (direction < 0 && railState.index === 0) {
    railState.jumping = true;
    scrollRailTo(realCount, false);
    await scrollRailTo(realCount - 1, true);
    railState.jumping = false;
    return;
  }

  await scrollRailTo(next, true);
}

function railTimerBar() {
  return document.querySelector("[data-rail-timer]");
}

function syncRailTimer(running) {
  const bar = railTimerBar();
  if (!bar) return;
  bar.classList.remove("is-running");
  void bar.offsetWidth;
  if (running) bar.classList.add("is-running");
}

function scheduleRail() {
  window.clearTimeout(railState.timer);
  const tick = ++railState.tick;
  const running =
    railState.inView &&
    !railState.paused &&
    !railState.held &&
    !railState.dragging &&
    !railState.userPaused &&
    !prefersReducedMotion() &&
    !document.hidden;
  syncRailTimer(running);
  if (!running) return;
  railState.timer = window.setTimeout(async () => {
    if (tick !== railState.tick) return;
    await stepRail(1);
    if (tick !== railState.tick) return;
    scheduleRail();
  }, 3000);
}

function initProjectRail() {
  const rail = document.querySelector("[data-project-rail]");
  const viewport = railViewport();
  if (!rail || !viewport) return;

  if (!railState.ready) {
    railState.ready = true;

    const section = document.getElementById("projets");
    if (section && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const ratio = Math.max(...entries.map((entry) => entry.intersectionRatio), 0);
          railState.inView = railState.inView ? ratio >= 0.22 : ratio >= 0.45;
          scheduleRail();
        },
        { threshold: [0, 0.22, 0.45, 0.6] }
      );
      observer.observe(section);
    } else {
      railState.inView = true;
    }

    document.querySelector("[data-rail-prev]")?.addEventListener("click", () => {
      holdRailTemporarily();
      stepRail(-1);
      scheduleRail();
    });
    document.querySelector("[data-rail-next]")?.addEventListener("click", () => {
      holdRailTemporarily();
      stepRail(1);
      scheduleRail();
    });
    document.querySelector("[data-rail-toggle]")?.addEventListener("click", () => {
      railState.userPaused = !railState.userPaused;
      if (!railState.userPaused) railState.held = false;
      setRailPaused(railState.userPaused);
      scheduleRail();
    });

    viewport.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        holdRailTemporarily();
        stepRail(1);
        scheduleRail();
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        holdRailTemporarily();
        stepRail(-1);
        scheduleRail();
      }
    });

    let dragStartX = 0;
    let dragStartY = 0;
    let dragStartScroll = 0;
    let dragDeltaX = 0;
    let dragMoved = false;
    viewport.addEventListener("dragstart", (event) => {
      event.preventDefault();
    });
    viewport.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      railState.dragging = true;
      dragMoved = false;
      dragDeltaX = 0;
      dragStartX = event.clientX;
      dragStartY = event.clientY;
      dragStartScroll = currentRailOffset();
      holdRailTemporarily();
      scheduleRail();
    });
    viewport.addEventListener("pointermove", (event) => {
      if (!railState.dragging) return;
      dragDeltaX = event.clientX - dragStartX;
      const dragDeltaY = event.clientY - dragStartY;
      if (Math.abs(dragDeltaX) > 8 && Math.abs(dragDeltaX) >= Math.abs(dragDeltaY)) {
        if (!dragMoved) {
          dragMoved = true;
          cancelRailAnimation();
          dragStartScroll = currentRailOffset();
          holdRailTemporarily();
          viewport.classList.add("is-dragging");
          try {
            viewport.setPointerCapture(event.pointerId);
          } catch {
            /* Synthetic or already released pointers can skip capture. */
          }
        }
      }
      if (!dragMoved) return;
      event.preventDefault();
      setRailOffset(dragStartScroll - dragDeltaX, false);
    });
    viewport.addEventListener(
      "click",
      (event) => {
        if (!dragMoved) return;
        event.preventDefault();
        event.stopPropagation();
        dragMoved = false;
      },
      true
    );
    const endDrag = (event) => {
      if (!railState.dragging) return;
      railState.dragging = false;
      viewport.classList.remove("is-dragging");
      if (event?.pointerId != null && viewport.hasPointerCapture?.(event.pointerId)) {
        try {
          viewport.releasePointerCapture(event.pointerId);
        } catch {
          /* Capture may already be gone. */
        }
      }
      if (!dragMoved) {
        railState.held = false;
        setRailPaused(railState.userPaused);
        scheduleRail();
        return;
      }
      const threshold = Math.max(56, viewport.clientWidth * 0.12);
      if (Math.abs(dragDeltaX) >= threshold) {
        stepRail(dragDeltaX < 0 ? 1 : -1);
      } else {
        scrollRailTo(railState.index, true);
      }
      holdRailTemporarily();
      scheduleRail();
    };
    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);

    viewport.addEventListener(
      "wheel",
      (event) => {
        if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
        event.preventDefault();
        holdRailTemporarily();
        stepRail(event.deltaX > 0 ? 1 : -1);
        scheduleRail();
      },
      { passive: false }
    );

    document.addEventListener("visibilitychange", () => {
      setRailPaused(document.hidden);
      scheduleRail();
    });

    window.addEventListener(
      "scroll",
      () => {
        if (railState.held) releaseRailHold();
      },
      { passive: true }
    );
  }

  scrollRailTo(0, false);
  const section = document.getElementById("projets");
  if (section) {
    const rect = section.getBoundingClientRect();
    const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
    railState.inView = visible >= window.innerHeight * 0.45;
  }
  setRailPaused(false);
  scheduleRail();
}

function initSectionSnap() {
  if (!document.body.classList.contains("home")) return;
  if (pageSpots().length < 2) return;

  let locked = false;
  let wheelAcc = 0;
  let unlockTimer = 0;

  const unlock = () => {
    locked = false;
    wheelAcc = 0;
  };

  window.addEventListener(
    "wheel",
    (event) => {
      if (event.ctrlKey) return;
      if (document.querySelector(".lightbox[open]")) return;
      if (
        event.target instanceof Element &&
        event.target.closest("video, iframe, .popover, input, textarea, select")
      ) {
        return;
      }
      if (
        event.target instanceof Element &&
        event.target.closest("[data-project-rail]") &&
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
      ) {
        return;
      }

      const spots = pageSpots();
      if (spots.length < 2) return;

      const direction = Math.sign(event.deltaY);
      if (!direction) return;

      const index = currentSpotIndex(spots);
      const current = spots[index];
      if (sectionCanScrollInside(current, direction)) return;

      event.preventDefault();
      if (locked) return;

      wheelAcc += event.deltaY;
      if (Math.abs(wheelAcc) < 28) return;

      const next = spots[index + (wheelAcc > 0 ? 1 : -1)];
      wheelAcc = 0;
      if (!next) return;

      locked = true;
      scrollToSpot(next);
      window.clearTimeout(unlockTimer);
      unlockTimer = window.setTimeout(unlock, prefersReducedMotion() ? 80 : 720);
    },
    { passive: false }
  );
}

function syncMenuLabel() {
  const header = document.querySelector("[data-header]");
  const open = header?.classList.contains("is-visible");
  const dict = i18n[currentLang()];
  document.querySelectorAll("[data-menu-toggle]").forEach((btn) => {
    btn.textContent = open ? dict.menuClose : dict.menu;
    btn.setAttribute("aria-expanded", String(Boolean(open)));
  });
  syncMenuClearance();
}

function initHomeHeader() {
  if (!document.body.classList.contains("home")) return;
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-menu-toggle]");
  if (!header || !toggle) return;

  const setOpen = (open) => {
    header.classList.toggle("is-visible", open);
    header.toggleAttribute("inert", !open);
    header.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
    syncMenuLabel();
  };

  toggle.addEventListener("click", () => {
    setOpen(!header.classList.contains("is-visible"));
  });

  window.addEventListener("resize", syncMenuClearance);
  setOpen(false);
  syncMenuClearance();
  if (document.fonts?.ready) document.fonts.ready.then(syncMenuClearance);
}

function syncMenuClearance() {
  const btn = document.querySelector("[data-menu-toggle]");
  const inner = document.querySelector(".home .site-header .header-inner");
  if (!btn || !inner) return;
  const gap = 16;
  const pad = Math.ceil(btn.getBoundingClientRect().right - inner.getBoundingClientRect().left + gap);
  inner.style.paddingLeft = `${Math.max(pad, 0)}px`;
}

const lightboxState = {
  images: [],
  index: 0,
  trigger: null,
};

function projectLightboxImages() {
  return [
    ...document.querySelectorAll(
      ".fiche-hero img, .fiche-gallery img, .fiche-gallery-phones img, .fiche-tdd img"
    ),
  ];
}

function syncLightboxLabels() {
  const dict = i18n[currentLang()];
  document.querySelectorAll(".lightbox-open").forEach((btn) => {
    const alt = btn.querySelector("img")?.getAttribute("alt") || "";
    btn.setAttribute("aria-label", alt ? `${dict.lightboxOpen} : ${alt}` : dict.lightboxOpen);
  });
  const box = document.querySelector("[data-lightbox]");
  if (!box) return;
  box.setAttribute("aria-label", dict.lightboxLabel);
  box.querySelector("[data-lightbox-close]")?.setAttribute("aria-label", dict.lightboxClose);
  box.querySelector("[data-lightbox-prev]")?.setAttribute("aria-label", dict.lightboxPrev);
  box.querySelector("[data-lightbox-next]")?.setAttribute("aria-label", dict.lightboxNext);
  const closeBtn = box.querySelector("[data-lightbox-close]");
  const prevBtn = box.querySelector("[data-lightbox-prev]");
  const nextBtn = box.querySelector("[data-lightbox-next]");
  if (closeBtn) closeBtn.textContent = dict.lightboxClose;
  if (prevBtn) prevBtn.textContent = "‹";
  if (nextBtn) nextBtn.textContent = "›";
}

function renderLightbox() {
  const box = document.querySelector("[data-lightbox]");
  const img = lightboxState.images[lightboxState.index];
  if (!box || !img) return;
  const view = box.querySelector("[data-lightbox-image]");
  const caption = box.querySelector("[data-lightbox-caption]");
  const count = box.querySelector("[data-lightbox-count]");
  view.src = img.currentSrc || img.src;
  view.alt = img.alt || "";
  caption.textContent = img.alt || "";
  count.textContent = `${lightboxState.index + 1} / ${lightboxState.images.length}`;
}

function openLightbox(index, trigger) {
  const box = document.querySelector("[data-lightbox]");
  if (!box || !lightboxState.images.length) return;
  lightboxState.index = index;
  lightboxState.trigger = trigger;
  renderLightbox();
  if (!box.open) box.showModal();
  box.querySelector("[data-lightbox-close]")?.focus();
}

function closeLightbox() {
  const box = document.querySelector("[data-lightbox]");
  if (box?.open) box.close();
}

function stepLightbox(delta) {
  const total = lightboxState.images.length;
  if (!total) return;
  lightboxState.index = (lightboxState.index + delta + total) % total;
  renderLightbox();
}

function initLightbox() {
  const images = projectLightboxImages();
  if (!images.length) return;

  images.forEach((img) => {
    if (img.closest(".lightbox-open")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lightbox-open";
    img.replaceWith(btn);
    btn.appendChild(img);
  });

  lightboxState.images = projectLightboxImages();

  const box = document.createElement("dialog");
  box.className = "lightbox";
  box.setAttribute("data-lightbox", "");
  box.innerHTML = `
    <div class="lightbox-bar">
      <p class="lightbox-count" data-lightbox-count></p>
      <button type="button" class="lightbox-btn" data-lightbox-close></button>
    </div>
    <button type="button" class="lightbox-nav lightbox-prev" data-lightbox-prev>‹</button>
    <figure class="lightbox-figure">
      <img data-lightbox-image alt="" />
      <figcaption data-lightbox-caption></figcaption>
    </figure>
    <button type="button" class="lightbox-nav lightbox-next" data-lightbox-next>›</button>
  `;
  document.body.appendChild(box);
  syncLightboxLabels();

  document.querySelectorAll(".lightbox-open").forEach((btn, index) => {
    btn.addEventListener("click", () => openLightbox(index, btn));
  });

  box.querySelector("[data-lightbox-close]").addEventListener("click", closeLightbox);
  box.querySelector("[data-lightbox-prev]").addEventListener("click", () => stepLightbox(-1));
  box.querySelector("[data-lightbox-next]").addEventListener("click", () => stepLightbox(1));

  box.addEventListener("click", (event) => {
    if (event.target === box) closeLightbox();
  });

  box.addEventListener("close", () => {
    lightboxState.trigger?.focus();
  });

  box.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepLightbox(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepLightbox(1);
    }
  });
}
