/* =====================================================================
   pmx-catalogue-enseignes · catalogue.js — LES DONNÉES DU CATALOGUE
   Familles, produits, tarifs, options et liens vers les scripts Corel.
   TOUS LES PRIX SONT FICTIFS (démo). Textes rédigés pour Publimax.
   ===================================================================== */
(function () {
  'use strict';

  var COREL = 'https://fabienpublimax82-sketch.github.io/pmx-corel-demo/';

  // Scripts CorelDRAW (d'après la barre Publimax) : chemin = où le trouver dans Corel
  var SCRIPTS = {
    G02: { nom: 'Bloc LEDs', module: 'G02_BlocLeds', icone: 'bloc_led.jpg', chemin: 'ENSEIGNE › ENSEIGNES › Bloc LED',
      role: 'Génère face alu, PMMA diffusant et monolisse / goulotte / semelle.' },
    G03: { nom: 'Lettre boîtier', module: 'G03_LettreBoitier', icone: 'lettre_boitier.jpg', chemin: 'ENSEIGNE › ENSEIGNES › Lettre boîtier',
      role: 'Bender, face PMMA et semelle depuis les lettres sélectionnées, avec les lisses débitées.' },
    C09: { nom: 'Découpe lettres', module: 'C09_DecoupeLettres', icone: 'decoupe_lettres.jpg', chemin: 'ENSEIGNE › ENSEIGNES › Découpe lettres',
      role: 'Passage de fraise : angles rentrants arrondis, évidement de tôle.' },
    G12: { nom: 'Lettrage sur U', module: 'G12_LettrageU', icone: 'lettrage_u.jpg', chemin: 'ENSEIGNE › ENSEIGNES › Lettrage sur U',
      role: 'Lettrage d’un seul tenant (lettres + bande basse) développé sur profil U.' },
    O03: { nom: 'Gabarit de pose PVC / alu', module: 'O03_GabaritPoseLettres', icone: 'gab_pvc.jpg', chemin: 'ENSEIGNE › POSE › Gabarit de pose PVC / alu compo',
      role: 'Gabarit rigide pour poser des lettres découpées au-dessus d’une lisse.' },
    O02: { nom: 'Gabarit de pose adhésif', module: 'O02_GabaritDePose', icone: 'gab_papier.jpg', chemin: 'ENSEIGNE › POSE › Gabarit de pose papier / adhésif',
      role: 'Gabarit papier ou adhésif avec repères de perçage.' },
    O06: { nom: 'Plan électricien', module: 'O06_PlanElec', icone: 'plan_elec.jpg', chemin: 'ENSEIGNE › POSE › Plan électricien',
      role: 'Repérage des sorties électriques, cotes depuis le bord gauche.' },
    G15: { nom: 'Placement LED CobHE52', module: 'G15_PlacementLed', icone: 'led_cob.jpg', chemin: 'LED › MATEL › CobHE 52 - Placement',
      role: 'Place les modules LED (ou ruban zigzag) dans les formes sélectionnées.' },
    YAKI: { nom: 'Yaki ModulBox 3', module: 'frmYakiModulBox3', icone: 'led_modulbox.jpg', chemin: 'LED › YAKI › Yaki ModulBox 3',
      role: 'Calcul de puissance et de transformateurs.' },
    G05: { nom: 'Drapeau carré', module: 'G05_Drapeau', icone: 'flag_square.jpg', chemin: 'ENSEIGNE › DRAPEAUX › Carré',
      role: 'Drapeau double face : 2 faces alu composite développées.' },
    G06: { nom: 'Drapeau rond joint creux', module: 'G06_DrapeauRondJointCreux', icone: 'flag_round_jc.jpg', chemin: 'ENSEIGNE › DRAPEAUX › Rond joint creux',
      role: 'Drapeau rond lumineux ou non, à l’échelle.' },
    G07: { nom: 'Totem', module: 'G07_Totem', icone: 'totem.jpg', chemin: 'ENSEIGNE › TOTEMS › Totem',
      role: 'Totem à ossature acier, faces alu composite 3 mm.' },
    G04: { nom: 'Totem horaire', module: 'G04_TotemHoraire', icone: 'totem_horaire.jpg', chemin: 'ENSEIGNE › TOTEMS › Totem horaire',
      role: 'Lexan, face, fond 1 et fond 2.' },
    G18: { nom: 'Totem aéroport', module: 'G18_TotemAeroport', icone: 'totem_aeroport.jpg', chemin: 'ENSEIGNE › TOTEMS › Totem aéroport',
      role: 'Petit totem alu composite, développé format couverture.' },
    G17: { nom: 'IronTab', module: 'G17_IronTabLogo', icone: 'irontab.jpg', chemin: 'ENSEIGNE › ENSEIGNES › IronTab',
      role: 'Gabarits tôle tablette + châssis lumineux / non lumineux, avec le logo découpé.' },
    G10: { nom: 'Bardage nervuré', module: 'G10_BardageNervure', icone: 'bardage_nervure.jpg', chemin: 'ENSEIGNE › BARDAGE › Bardage nervuré',
      role: 'Trace une tôle de bardage nervurée à l’échelle.' },
    A09: { nom: 'Calcul bardage', module: 'Admin09_CalculBardage', icone: 'bardage_calcul.jpg', chemin: 'ENSEIGNE › BARDAGE › Calcul bardage',
      role: 'Calepinage du bardage sur un rectangle.' },
    G13: { nom: 'Porte-menu', module: 'G13_PorteMenu', icone: 'porte_menu.jpg', chemin: 'PLV › PORTE-MENU › Porte-menu A5 / A4',
      role: 'Poche PMMA incolore pliée à chaud.' },
    G09: { nom: 'Tête de gondole', module: 'G09_TeteGondole', icone: 'tete_gondole.jpg', chemin: 'NIKITA › PROJETS NIKITA › Tête de gondole',
      role: 'Joues et fronton en alu composite 3 mm.' },
    C13: { nom: 'Contour de découpe', module: 'C13_ContourDecoupe', icone: 'contour_decoupe.jpg', chemin: 'MISE EN PAGE › IMAGES ET DÉCOUPE › Contour de découpe',
      role: 'Vectorise une image et trace la courbe de découpe.' },
    O05: { nom: 'Texte bâton', module: 'O05_TexteBaton', icone: 'texte_baton.jpg', chemin: 'ENSEIGNE › POSE › Texte bâton (gravure)',
      role: 'Écrit un texte en lettres bâton (gravure, néon).' }
  };

  // Familles = onglets du rail de gauche
  var FAMILLES = [
    { id: 'bloc', nom: 'Bloc LEDs', court: 'Bloc LEDs' },
    { id: 'neon', nom: 'Effet néon', court: 'Néon' },
    { id: 'decoupees', nom: 'Lettres découpées', court: 'Découpées' },
    { id: 'reliefs', nom: 'Lettres reliefs et 3D', court: 'Reliefs / 3D' },
    { id: 'boitiers', nom: 'Lettres boîtiers et creuses', court: 'Boîtiers' },
    { id: 'caissons', nom: 'Caissons', court: 'Caissons' },
    { id: 'drapeaux', nom: 'Drapeaux', court: 'Drapeaux' },
    { id: 'totems', nom: 'Totems et auto-portées', court: 'Totems' },
    { id: 'divers', nom: 'Façade et divers', court: 'Divers' }
  ];

  /* ---------- tarifs fictifs ---------- */
  var H_LETTRES = [100, 150, 200, 250, 300, 400, 500, 600, 800, 1000];
  // colonnes : [nom, base €, € par mm de hauteur]
  function grilleLettres(colonnes, hauteurs) {
    var hs = hauteurs || H_LETTRES;
    return {
      unite: 'prix HT par lettre', ligne: 'Hauteur (mm)',
      colonnes: colonnes.map(function (c) { return c[0]; }),
      lignes: hs.map(function (h) {
        return { cle: h + ' mm', valeurs: colonnes.map(function (c) { return Math.round((c[1] + c[2] * h) / 5) * 5; }) };
      })
    };
  }
  function grilleSurface(colonnes) {
    var surfaces = [0.5, 1, 1.5, 2, 3, 4, 6];
    return {
      unite: 'prix HT', ligne: 'Surface (m²)',
      colonnes: colonnes.map(function (c) { return c[0]; }),
      lignes: surfaces.map(function (s) {
        return { cle: String(s).replace('.', ',') + ' m²', valeurs: colonnes.map(function (c) { return Math.round((c[1] + c[2] * s) / 10) * 10; }) };
      })
    };
  }
  function grilleListe(unite, ligne, colonnes, lignes) {
    return { unite: unite, ligne: ligne, colonnes: colonnes, lignes: lignes.map(function (l) { return { cle: l[0], valeurs: l.slice(1) }; }) };
  }

  var LED = 'Couleur de LED (blanc chaud à froid, RGB)';
  var PRODUITS = [
    /* ---- Bloc LEDs ---- */
    { id: 'bl-diffusant', ref: 'BL-01', famille: 'bloc', nom: 'Bloc LEDs face et chant diffusants', sous: 'PMMA opale, éclairage plein',
      lumineux: true, schema: 'bloc',
      desc: 'Lettre pleine en PMMA diffusant, LEDs noyées dans la masse : la face et le chant s’allument. Rendu homogène, sans point lumineux visible.',
      options: ['Vinyle translucide sur la face', LED, 'Fixation sur lisse ou entretoises', 'Alimentation déportée'],
      tarifs: grilleLettres([['Lettre', 35, 0.62], ['Supplément logo', 60, 0.80]]), scripts: ['G02', 'G15'] },
    { id: 'bl-opaque', ref: 'BL-02', famille: 'bloc', nom: 'Bloc LEDs face opaque, chant diffusant', sous: 'Face alu laquée, halo latéral',
      lumineux: true, schema: 'bloc',
      desc: 'Même construction que le bloc diffusant, avec une face alu laquée : seul le chant éclaire. Effet sobre, lisible de jour comme de nuit.',
      options: ['Face laquée RAL au choix', LED, 'Fixation sur lisse ou entretoises'],
      tarifs: grilleLettres([['Lettre', 40, 0.68], ['Supplément logo', 65, 0.85]]), scripts: ['G02', 'G15'] },
    { id: 'bl-neon', ref: 'BL-03', famille: 'bloc', nom: 'Bloc LEDs effet néon', sous: 'Tracé fin, aspect tube',
      lumineux: true, schema: 'neon',
      desc: 'Bloc étroit qui imite un tube néon, sur fond PMMA incolore ou en lettres séparées. Pour la déco intérieure et les vitrines.',
      options: ['Fond PMMA incolore découpé', LED, 'Variateur / télécommande'],
      tarifs: grilleLettres([['Lettre', 30, 0.55], ['Avec fond PMMA', 45, 0.70]]), scripts: ['G02', 'O05'] },

    /* ---- Néon ---- */
    { id: 'neon-silicone', ref: 'NE-01', famille: 'neon', nom: 'Néon flex silicone', sous: 'Lettrage souple sur fond PMMA',
      lumineux: true, schema: 'neon',
      desc: 'Ruban LED en gaine silicone mis en forme sur un fond PMMA. Couleurs franches, faible consommation, sans gaz ni haute tension.',
      options: ['Fond incolore, noir ou blanc', 'Couleur de gaine', 'Variateur / télécommande', 'Kit d’accroche murale ou suspendue'],
      tarifs: grilleListe('prix HT', 'Longueur du tracé', ['Intérieur', 'Extérieur IP65'],
        [['1 m', 120, 170], ['2 m', 210, 290], ['3 m', 290, 400], ['5 m', 450, 620], ['8 m', 680, 930]]), scripts: ['O05', 'C13'] },

    /* ---- Découpées ---- */
    { id: 'dec-pvc', ref: 'DE-01', famille: 'decoupees', nom: 'Lettres découpées PVC, PMMA ou alu composite', sous: 'Épaisseur 3 à 10 mm',
      lumineux: false, schema: 'decoupe',
      desc: 'Lettres et logos découpés à la fraise numérique, laqués ou adhésivés. Pose collée ou sur entretoises pour un effet de relief.',
      options: ['Matière : PVC, PMMA, alu composite', 'Laquage RAL ou vinyle', 'Entretoises (effet décollé)', 'Gabarit de pose'],
      tarifs: grilleLettres([['PVC 10 mm', 6, 0.16], ['PMMA 5 mm', 8, 0.20], ['Alu composite 3 mm', 7, 0.18]]), scripts: ['C09', 'O03', 'O02'] },
    { id: 'dec-alu', ref: 'DE-02', famille: 'decoupees', nom: 'Lettres découpées alu et PVC épais', sous: 'Alu 3 mm ou PVC 19 mm',
      lumineux: false, schema: 'decoupe',
      desc: 'Pour les grandes hauteurs et l’extérieur exposé : alu massif 3 mm ou PVC épais 19 mm, chants laqués.',
      options: ['Laquage RAL', 'Entretoises inox', 'Gabarit de pose', 'Rétro-éclairage (voir Boîtiers)'],
      tarifs: grilleLettres([['Alu 3 mm', 12, 0.30], ['PVC 19 mm', 10, 0.26]]), scripts: ['C09', 'O03'] },

    /* ---- Reliefs / 3D ---- */
    { id: 'rel-alu', ref: 'RE-01', famille: 'reliefs', nom: 'Lettres reliefs alu laqué', sous: 'Profondeur 30 à 80 mm',
      lumineux: false, schema: 'relief',
      desc: 'Lettre fermée (face + chant) en aluminium laqué, posée sur tiges ou entretoises. Option rétro-éclairage par le dos.',
      options: ['Profondeur 30, 50 ou 80 mm', 'Laquage RAL', 'Rétro-éclairage LED', 'Pose sur tiges filetées'],
      tarifs: grilleLettres([['Non lumineux', 30, 0.55], ['Rétro-éclairé', 50, 0.78]]), scripts: ['G03', 'O03'] },
    { id: 'rel-inox', ref: 'RE-02', famille: 'reliefs', nom: 'Lettres reliefs inox', sous: 'Poli miroir ou brossé',
      lumineux: false, schema: 'relief',
      desc: 'Finition haut de gamme en inox poli miroir ou brossé, pour accueils, halls et plaques de prestige.',
      options: ['Poli miroir ou brossé', 'Rétro-éclairage LED', 'Pose sur tiges filetées'],
      tarifs: grilleLettres([['Brossé', 45, 0.85], ['Poli miroir', 55, 0.98]]), scripts: ['G03'] },
    { id: 'rel-3d', ref: 'RE-03', famille: 'reliefs', nom: 'Lettres 3D laquées', sous: 'Volume plein, PVC ou mousse dure',
      lumineux: false, schema: 'relief',
      desc: 'Lettres en volume taillées dans la masse puis laquées. Aspect monolithique, idéal en intérieur et en totem.',
      options: ['Épaisseur 20 à 100 mm', 'Laquage RAL', 'Pose collée ou sur tiges'],
      tarifs: grilleLettres([['Épaisseur 30 mm', 18, 0.35], ['Épaisseur 60 mm', 26, 0.48]]), scripts: ['C09'] },

    /* ---- Boîtiers ---- */
    { id: 'boit-pmma', ref: 'BO-01', famille: 'boitiers', nom: 'Lettres boîtiers face PMMA', sous: 'Chant alu, face lumineuse',
      lumineux: true, schema: 'boitier',
      desc: 'Lettre boîtier : chant alu (bender) laqué, face PMMA diffusante, LEDs sur le fond. La référence pour les façades commerciales.',
      options: ['Chant laqué RAL', 'Face PMMA couleur ou vinyle', LED, 'Sur lisse ou en direct mur'],
      tarifs: grilleLettres([['Lettre', 55, 0.95], ['Avec lisse', 70, 1.05]]), scripts: ['G03', 'G15', 'YAKI', 'O06'] },
    { id: 'boit-alu', ref: 'BO-02', famille: 'boitiers', nom: 'Lettres boîtiers face et chant alu', sous: 'Éclairage indirect (halo mural)',
      lumineux: true, schema: 'boitier',
      desc: 'Lettre entièrement en alu, ouverte au dos : la lumière crée un halo sur le mur. Effet élégant et discret.',
      options: ['Laquage RAL', LED, 'Entretoises de recul 30 à 50 mm'],
      tarifs: grilleLettres([['Lettre', 60, 1.00]]), scripts: ['G03', 'G15'] },
    { id: 'creuse', ref: 'BO-03', famille: 'boitiers', nom: 'Lettres creuses alu laqué', sous: 'Ouvertes en face',
      lumineux: true, schema: 'creuse',
      desc: 'Lettre en U ouverte vers l’avant, avec LEDs ou ampoules apparentes. Style vintage ou industriel.',
      options: ['Laquage RAL intérieur / extérieur', 'LEDs ou ampoules', 'Grille de protection'],
      tarifs: grilleLettres([['Lettre', 50, 0.90]]), scripts: ['G03'] },
    { id: 'lettrage-u', ref: 'BO-04', famille: 'boitiers', nom: 'Lettrage d’un seul tenant sur U', sous: 'Lettres + bande basse',
      lumineux: true, schema: 'boitier',
      desc: 'Lettrage soudé à une bande basse, fabriqué d’une pièce sur profil U. Pose rapide, alignement garanti.',
      options: ['Laquage RAL', LED, 'Fixation par la bande basse'],
      tarifs: grilleListe('prix HT', 'Longueur', ['Non lumineux', 'Lumineux'],
        [['1 m', 380, 560], ['2 m', 690, 1020], ['3 m', 980, 1450], ['4 m', 1260, 1870], ['6 m', 1820, 2700]]), scripts: ['G12'] },

    /* ---- Caissons ---- */
    { id: 'caisson-sf', ref: 'CA-01', famille: 'caissons', nom: 'Caisson simple face', sous: 'Face PMMA, toile tendue ou alu ajouré',
      lumineux: true, schema: 'caisson',
      desc: 'Caisson alu sur mesure, éclairé par LEDs. Face PMMA adhésivée, toile imprimée tendue ou alu ajouré rétro-éclairé.',
      options: ['Face : PMMA, toile tendue, alu ajouré', 'Profondeur 80 à 150 mm', 'Laquage RAL', LED],
      tarifs: grilleSurface([['Face PMMA', 220, 380], ['Toile tendue', 180, 320], ['Alu ajouré', 260, 450]]), scripts: ['G15', 'YAKI', 'O06'] },
    { id: 'caisson-df', ref: 'CA-02', famille: 'caissons', nom: 'Caisson double face', sous: 'Lumineux, les deux faces',
      lumineux: true, schema: 'caisson',
      desc: 'Caisson éclairé visible des deux côtés, en potence ou entre deux murs.',
      options: ['Faces PMMA ou toile', 'Potence murale', LED],
      tarifs: grilleSurface([['Face PMMA', 320, 560], ['Toile tendue', 280, 480]]), scripts: ['G15', 'G05'] },
    { id: 'irontab', ref: 'CA-03', famille: 'caissons', nom: 'Tôle tablette + châssis (IronTab)', sous: 'Bandeau avec logo découpé',
      lumineux: true, schema: 'caisson',
      desc: 'Bandeau en tôle pliée sur châssis, logo découpé et rétro-éclairé ou non. Fabriqué avec le générateur IronTab.',
      options: ['Lumineux ou non lumineux', 'Laquage RAL', 'Logo découpé ou en relief'],
      tarifs: grilleListe('prix HT', 'Longueur de bandeau', ['Non lumineux', 'Lumineux'],
        [['2 m', 850, 1250], ['3 m', 1180, 1720], ['4 m', 1490, 2180], ['6 m', 2100, 3080]]), scripts: ['G17'] },

    /* ---- Drapeaux ---- */
    { id: 'drapeau-carre', ref: 'DR-01', famille: 'drapeaux', nom: 'Drapeau carré double face', sous: 'Alu composite, lumineux ou non',
      lumineux: true, schema: 'drapeau',
      desc: 'Enseigne perpendiculaire en alu composite, deux faces identiques, potence intégrée.',
      options: ['Lumineux ou non', 'Faces ajourées rétro-éclairées', 'Coins arrondis'],
      tarifs: grilleListe('prix HT', 'Format', ['Non lumineux', 'Lumineux'],
        [['500 × 500', 240, 390], ['600 × 600', 290, 460], ['700 × 700', 340, 540], ['800 × 800', 400, 640]]), scripts: ['G05'] },
    { id: 'drapeau-rond', ref: 'DR-02', famille: 'drapeaux', nom: 'Drapeau rond joint creux', sous: 'Lumineux ou non',
      lumineux: true, schema: 'drapeau',
      desc: 'Drapeau rond avec joint creux périphérique, généré à l’échelle.',
      options: ['Diamètre 500 à 800 mm', 'Lumineux ou non', 'Laquage RAL du chant'],
      tarifs: grilleListe('prix HT', 'Diamètre', ['Non lumineux', 'Lumineux'],
        [['Ø 500', 260, 420], ['Ø 600', 310, 500], ['Ø 700', 370, 590], ['Ø 800', 430, 690]]), scripts: ['G06'] },

    /* ---- Totems ---- */
    { id: 'totem', ref: 'TO-01', famille: 'totems', nom: 'Totem ossature acier', sous: 'Faces alu composite 3 mm',
      lumineux: false, schema: 'totem',
      desc: 'Totem sur massif béton, ossature acier, faces planes en alu composite. Option caisson lumineux en tête.',
      options: ['Hauteur 1,5 à 4 m', 'Tête lumineuse', 'Lettres en relief', 'Massif béton'],
      tarifs: grilleListe('prix HT', 'Hauteur', ['Simple', 'Tête lumineuse'],
        [['1,5 m', 1250, 1890], ['2 m', 1580, 2340], ['2,5 m', 1920, 2790], ['3 m', 2290, 3260], ['4 m', 2980, 4150]]), scripts: ['G07', 'A09'] },
    { id: 'totem-horaire', ref: 'TO-02', famille: 'totems', nom: 'Totem horaire', sous: 'Lexan + fonds interchangeables',
      lumineux: false, schema: 'totem',
      desc: 'Totem d’information (horaires, services) avec face lexan et fonds remplaçables.',
      options: ['Fonds imprimés', 'Fixation au sol ou murale'],
      tarifs: grilleListe('prix HT', 'Hauteur', ['Prix'], [['1,2 m', 690], ['1,6 m', 840], ['2 m', 990]]), scripts: ['G04'] },
    { id: 'totem-aero', ref: 'TO-03', famille: 'totems', nom: 'Totem auto-porté léger', sous: 'Alu composite plié',
      lumineux: false, schema: 'totem',
      desc: 'Petit totem auto-porté en alu composite plié, pour l’intérieur ou l’accueil.',
      options: ['Impression 2 faces', 'Lest intégré'],
      tarifs: grilleListe('prix HT', 'Hauteur', ['Prix'], [['1,2 m', 290], ['1,6 m', 360], ['2 m', 440]]), scripts: ['G18'] },

    /* ---- Divers ---- */
    { id: 'bardage', ref: 'DI-01', famille: 'divers', nom: 'Bardage de façade', sous: 'Tôle nervurée laquée',
      lumineux: false, schema: 'bardage',
      desc: 'Habillage de façade en tôle nervurée, calepiné sur mesure pour recevoir l’enseigne.',
      options: ['Laquage RAL', 'Ossature', 'Couvertine'],
      tarifs: grilleSurface([['Fourni posé', 60, 95]]), scripts: ['G10', 'A09'] },
    { id: 'tete-gondole', ref: 'DI-02', famille: 'divers', nom: 'Tête de gondole', sous: 'Alu composite 3 mm',
      lumineux: false, schema: 'caisson',
      desc: 'Joues et fronton en alu composite imprimé, pour la PLV en magasin.',
      options: ['Impression', 'Montage sur place'],
      tarifs: grilleListe('prix HT', 'Largeur', ['Prix'], [['1 m', 320], ['1,25 m', 370], ['1,33 m', 390]]), scripts: ['G09'] },
    { id: 'porte-menu', ref: 'DI-03', famille: 'divers', nom: 'Porte-menu PMMA', sous: 'A5 ou A4, pli à chaud',
      lumineux: false, schema: 'decoupe',
      desc: 'Poche en PMMA incolore pliée à chaud pour menus et tarifs, à poser ou à fixer.',
      options: ['A5 ou A4', 'Gravure du logo'],
      tarifs: grilleListe('prix HT', 'Format', ['Unité', 'Par 10'], [['A5', 18, 150], ['A4', 24, 210]]), scripts: ['G13'] }
  ];

  /* ---------- page Options ---------- */
  var OPTIONS = {
    led: [
      { nom: 'Blanc chaud', k: '2700 K', c: '#FFC98A' }, { nom: 'Blanc doux', k: '3000 K', c: '#FFD9A6' },
      { nom: 'Blanc neutre', k: '4000 K', c: '#FFF1DC' }, { nom: 'Blanc froid', k: '6500 K', c: '#E8F1FF' },
      { nom: 'Rouge', k: '', c: '#E53935' }, { nom: 'Bleu', k: '', c: '#1E88E5' }, { nom: 'Vert', k: '', c: '#43A047' },
      { nom: 'RGB', k: 'multicolore', c: 'linear-gradient(90deg,#e53935,#fdd835,#43a047,#1e88e5,#8e24aa)' }
    ],
    ral: [
      ['9016', 'Blanc signalisation', '#F1F0EA'], ['9010', 'Blanc pur', '#F1ECE1'], ['9005', 'Noir foncé', '#0E0E10'],
      ['7016', 'Gris anthracite', '#383E42'], ['7035', 'Gris clair', '#C5C7C4'], ['9006', 'Alu blanc', '#A1A1A0'],
      ['3020', 'Rouge signalisation', '#BB1E10'], ['3004', 'Rouge pourpre', '#6B1C23'], ['2004', 'Orangé pur', '#E75B12'],
      ['1023', 'Jaune signalisation', '#F0CA00'], ['1036', 'Or perlé', '#70532F'], ['6018', 'Vert jaune', '#57A639'],
      ['6029', 'Vert menthe', '#00694C'], ['6005', 'Vert mousse', '#0F4336'], ['5002', 'Bleu outremer', '#20214F'],
      ['5015', 'Bleu ciel', '#2271B3'], ['5021', 'Bleu d’eau', '#00747D'], ['4005', 'Lilas bleu', '#6C6874'],
      ['8017', 'Brun chocolat', '#44322D'], ['1015', 'Ivoire clair', '#E6D2B5']
    ],
    vinyles: [
      { nom: 'Opaque couleur', desc: 'Pour faces non lumineuses et lettrage.' },
      { nom: 'Translucide', desc: 'Laisse passer la lumière : faces de caissons et blocs LEDs.' },
      { nom: 'Dépoli / sablé', desc: 'Effet verre sablé sur vitrine.' },
      { nom: 'Microperforé', desc: 'Visuel côté rue, vision conservée de l’intérieur.' },
      { nom: 'Impression numérique', desc: 'Photo et dégradés, avec ou sans lamination.' },
      { nom: 'Métallisé / chromé', desc: 'Or, argent, cuivre.' }
    ]
  };

  window.CATALOGUE = { COREL: COREL, SCRIPTS: SCRIPTS, FAMILLES: FAMILLES, PRODUITS: PRODUITS, OPTIONS: OPTIONS, VERSION: 'c2' };
})();
