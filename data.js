/* ============================================================
   RespiQCM — Données des cours et des QCM
   ------------------------------------------------------------
   • COURS     : liste des 20 cours affichés sur l'accueil.
   • qcmData   : tableau de tous les QCM (30 par cours à terme).
   • Ajouter une série = ajouter ses objets dans qcmData.
   ============================================================ */

const COURS = [
  {
    id: "infections-aigues",
    numero: 1,
    titre: "Infections respiratoires aiguës basses communautaires",
    titreCourt: "Infections respiratoires aiguës",
    theme: "Infectieux",
    icone: "pulse",
    description: "Bronchite aiguë, exacerbation de BPCO et pneumonie aiguë communautaire : reconnaître, évaluer la gravité et traiter.",
    motsCles: ["IRABC", "PAC", "bronchite", "pneumonie", "antibiotiques"]
  },
  {
    id: "abces-pulmonaire",
    numero: 2,
    titre: "Abcès pulmonaire",
    titreCourt: "Abcès pulmonaire",
    theme: "Infectieux",
    icone: "cavity",
    description: "Cavité collectée, terrains favorisants, microbiologie et traitement prolongé de l'abcès du poumon.",
    motsCles: ["abcès", "anaérobies", "inhalation", "métronidazole", "pneumopathie"]
  },
  {
    id: "pleuresies-claires",
    numero: 3,
    titre: "Pleurésies à liquide clair",
    titreCourt: "Pleurésies à liquide clair",
    theme: "Plèvre",
    icone: "droplet",
    description: "Différencier transudat et exsudat, explorer une pleurésie et reconnaître les étiologies tuberculeuse et tumorale.",
    motsCles: ["pleurésie", "transudat", "exsudat", "ponction", "thoracentèse"]
  },
  {
    id: "pleuresie-purulente",
    numero: 4,
    titre: "Pleurésie purulente",
    titreCourt: "Pleurésie purulente",
    theme: "Plèvre",
    icone: "layers",
    description: "De l'empyème au drainage : analyse du liquide pleural, antibiothérapie et prise en charge de la pleurésie purulente.",
    motsCles: ["pyothorax", "empyème", "drainage", "fibrine", "purulent"]
  },
  {
    id: "pneumothorax",
    numero: 5,
    titre: "Pneumothorax",
    titreCourt: "Pneumothorax",
    theme: "Plèvre",
    icone: "wind",
    description: "Du pneumothorax spontané primitif au pneumothorax compressif : diagnostic radiologique, drainage et prévention des récidives.",
    motsCles: ["PNO", "exsufflation", "drainage", "blebs", "soupape", "décubitus"]
  },
  {
    id: "tuberculose",
    numero: 6,
    titre: "Tuberculose",
    titreCourt: "Tuberculose",
    theme: "Tuberculose",
    icone: "bacteria",
    description: "Histoire naturelle, physiopathologie et grandes formes de la tuberculose maladie.",
    motsCles: ["BK", "Mycobacterium", "primo-infection", "granulome", "caséeuse"]
  },
  {
    id: "tuberculose-infection",
    numero: 7,
    titre: "Tuberculose infection (PIT)",
    titreCourt: "Tuberculose infection",
    theme: "Tuberculose",
    icone: "shield",
    description: "Primo-infection tuberculeuse : infection latente (ITL) contre infection patente (ITP), diagnostic et prévention.",
    motsCles: ["PIT", "ITL", "ITP", "IDR", "IGRA", "tuberculine"]
  },
  {
    id: "tuberculoses-aigues",
    numero: 8,
    titre: "Tuberculoses pulmonaires aiguës",
    titreCourt: "Tuberculoses pulmonaires aiguës",
    theme: "Tuberculose",
    icone: "zap",
    description: "Miliaire tuberculeuse, pneumonie caséeuse et bronchopneumonie : des urgences diagnostiques et thérapeutiques.",
    motsCles: ["miliaire", "grain de mil", "caséeuse", "phtisie galopante"]
  },
  {
    id: "tuberculose-commune",
    numero: 9,
    titre: "Tuberculose pulmonaire commune (TPC)",
    titreCourt: "Tuberculose pulmonaire commune",
    theme: "Tuberculose",
    icone: "lungs",
    description: "Forme classique du sujet immunocompétent : physiopathologie, clinique, radiologie et diagnostic différentiel.",
    motsCles: ["TPC", "caverne", "BAAR", "toux", "hémoptysie"]
  },
  {
    id: "traitement-tuberculose",
    numero: 10,
    titre: "Traitement de la tuberculose",
    titreCourt: "Traitement de la tuberculose",
    theme: "Tuberculose",
    icone: "pill",
    description: "Antibacillaires de première ligne, schémas thérapeutiques, observance et prévention.",
    motsCles: ["rifampicine", "isoniazide", "pyrazinamide", "éthambutol", "quadrithérapie"]
  },
  {
    id: "vih",
    numero: 11,
    titre: "Infections respiratoires chez le patient VIH",
    titreCourt: "Infections respiratoires et VIH",
    theme: "Infectieux",
    icone: "ribbon",
    description: "Pneumocystose, tuberculose, infections fongiques et virales : raisonner selon le degré d'immunodépression.",
    motsCles: ["VIH", "pneumocystose", "cotrimoxazole", "LBA", "opportuniste"]
  },
  {
    id: "mefaits-tabac",
    numero: 12,
    titre: "Méfaits du tabac",
    titreCourt: "Méfaits du tabac",
    theme: "Tabac",
    icone: "cigarette",
    description: "Effets du tabagisme sur l'appareil respiratoire et les autres organes, et bénéfices du sevrage.",
    motsCles: ["tabac", "nicotine", "BPCO", "cancer", "goudron"]
  },
  {
    id: "sevrage-tabagique",
    numero: 13,
    titre: "Sevrage tabagique",
    titreCourt: "Sevrage tabagique",
    theme: "Tabac",
    icone: "sprout",
    description: "Dépendance nicotinique, entretien motivationnel, substituts nicotiniques et accompagnement du sevrage.",
    motsCles: ["sevrage", "nicotine", "substituts", "motivation", "craving"]
  },
  {
    id: "cancer-bronchique",
    numero: 14,
    titre: "Cancer bronchique primitif",
    titreCourt: "Cancer bronchique primitif",
    theme: "Cancer",
    icone: "scan",
    description: "Épidémiologie, facteurs de risque, diagnostic, bilan d'extension TNM et stratégie thérapeutique du CBP.",
    motsCles: ["CBP", "CBPC", "adénocarcinome", "TNM", "tabac"]
  },
  {
    id: "bpco",
    numero: 15,
    titre: "Bronchopneumopathie chronique obstructive (BPCO)",
    titreCourt: "BPCO",
    theme: "Obstructif",
    icone: "gauge",
    description: "Définition, évaluation GOLD, traitement de fond et prise en charge des exacerbations de BPCO.",
    motsCles: ["BPCO", "VEMS", "GOLD", "exacerbation", "Anthonisen", "bronchodilatateurs"]
  },
  {
    id: "asthme",
    numero: 16,
    titre: "Asthme",
    titreCourt: "Asthme",
    theme: "Obstructif",
    icone: "waves",
    description: "Inflammation chronique et hyperréactivité bronchique, diagnostic fonctionnel, paliers thérapeutiques et exacerbations.",
    motsCles: ["asthme", "VEMS", "réversibilité", "CSI", "exacerbation"]
  },
  {
    id: "saos",
    numero: 17,
    titre: "Syndrome d'apnées obstructives du sommeil (SAOS)",
    titreCourt: "SAOS",
    theme: "Sommeil",
    icone: "moon",
    description: "Dépistage clinique, polygraphie et polysomnographie, conséquences cardiovasculaires et traitement par PPC.",
    motsCles: ["SAOS", "ronflement", "apnées", "PPC", "IAH", "Epworth"]
  },
  {
    id: "pid",
    numero: 18,
    titre: "Pneumopathies interstitielles diffuses (PID)",
    titreCourt: "PID",
    theme: "Interstitiel",
    icone: "grid",
    description: "Classification, présentation clinique et radiologique, EFR et démarche diagnostique devant une PID.",
    motsCles: ["PID", "TDM HR", "fibrose", "LBA", "EFR"]
  },
  {
    id: "pneumoconioses",
    numero: 19,
    titre: "Pneumoconioses",
    titreCourt: "Pneumoconioses",
    theme: "Interstitiel",
    icone: "mountain",
    description: "Silicose, asbestose et autres pneumoconioses : exposition professionnelle, imagerie et complications.",
    motsCles: ["silicose", "asbestose", "mineur", "coquille d'œuf", "fibrose"]
  },
  {
    id: "sarcoidose",
    numero: 20,
    titre: "Sarcoïdose",
    titreCourt: "Sarcoïdose",
    theme: "Interstitiel",
    icone: "nodes",
    description: "Granulomatose systémique d'étiologie inconnue : atteintes thoraciques, classification radiologique et traitement.",
    motsCles: ["sarcoïdose", "granulome", "adénopathies hilaires", "type I", "corticoïdes"]
  }
];

/* ------------------------------------------------------------
   Format d'un QCM :
   {
     id: "pno-01",                 // identifiant unique
     courseId: "pneumothorax",     // doit correspondre à un COURS.id
     type: "single" | "multiple",  // choix unique ou multiples
     question: "Énoncé…",
     options: [{ id: "A", text: "…" }, … jusqu'à E],
     answers: ["A"],               // lettres des bonnes réponses
     explanation: "Justification détaillée…",
     trap: "Le piège à retenir (optionnel)…"
   }
------------------------------------------------------------ */

const qcmData = [
  /* ===== EXEMPLE 1 — Pneumothorax (choix unique) ===== */
  {
    id: "pno-01",
    courseId: "pneumothorax",
    type: "single",
    question: "Un homme de 23 ans, fumeur à 15 paquets-années, de morphologie longiligne, consulte aux urgences pour une douleur thoracique droite brutale, en coup de poignard, majorée par l'inspiration profonde, associée à une dyspnée modérée et une toux sèche quinteuse. À l'auscultation, le murmure vésiculaire est aboli dans l'hémithorax droit. La radiographie thoracique de face, réalisée en inspiration, montre une hyperclarté sans trame vasculaire périphérique, limitée en dedans par un fin liseré correspondant à la plèvre viscérale.\n\nQuel est le diagnostic le plus probable ?",
    options: [
      { id: "A", text: "Pneumothorax spontané primitif droit" },
      { id: "B", text: "Pneumothorax spontané secondaire droit" },
      { id: "C", text: "Pneumothorax traumatique droit" },
      { id: "D", text: "Pneumothorax iatrogène droit" },
      { id: "E", text: "Pneumothorax cataménial" }
    ],
    answers: ["A"],
    explanation: "Le tableau associe un terrain typique de pneumothorax spontané primitif (PSP) — adulte jeune de 20 à 40 ans, sexe masculin, tabagisme et morphologie longiligne — à une douleur thoracique brutale en coup de poignard, une dyspnée et une toux sèche quinteuse. L'abolition du murmure vésiculaire dans l'hémithorax droit et la radiographie thoracique (hyperclarté sans trame vasculaire périphérique, limitée en dedans par un fin liseré pleural) confirment le pneumothorax. Le caractère primitif est retenu en l'absence de traumatisme, de geste médical et de pathologie pulmonaire sous-jacente connue : le mécanisme est la rupture d'une blebs sous-pleurale favorisée par le tabagisme.",
    trap: "Le tabagisme est un facteur de risque du PSP (il favorise l'inflammation des voies aériennes distales et la formation de blebs), mais il ne transforme pas le pneumothorax en forme secondaire. Le PNO secondaire survient sur un poumon pathologique (emphysème, tuberculose, pneumoconiose, histiocytose…)."
  },

  /* ===== EXEMPLE 2 — Pneumothorax (choix multiples) ===== */
  {
    id: "pno-02",
    courseId: "pneumothorax",
    type: "multiple",
    question: "Concernant la prise en charge d'un pneumothorax compressif, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Il résulte d'une fistule à soupape qui laisse l'air entrer dans la plèvre à l'inspiration sans pouvoir en sortir à l'expiration." },
      { id: "B", text: "L'exsufflation est le geste salvateur de première intention, avant le drainage thoracique." },
      { id: "C", text: "Le drainage thoracique doit être réalisé en première intention, avant toute exsufflation." },
      { id: "D", text: "Il peut entraîner une tamponnade gazeuse avec insuffisance ventriculaire droite." },
      { id: "E", text: "L'oxygénothérapie à haut débit est contre-indiquée, car elle ralentit la résorption de l'air pleural." }
    ],
    answers: ["A", "B", "D"],
    explanation: "Le pneumothorax compressif (ou pneumothorax à soupape) est une urgence vitale. Une fistule à soupape laisse l'air pénétrer dans la cavité pleurale à l'inspiration sans pouvoir ressortir à l'expiration : la pression pleurale devient positive, comprimant les deux poumons et refoulant le médiastin. Cette gêne au retour veineux peut provoquer une tamponnade gazeuse avec chute tensionnelle et insuffisance ventriculaire droite. Le traitement de première intention est l'exsufflation, geste salvateur qui décomprime immédiatement le patient en attendant le drainage thoracique, systématique. L'oxygénothérapie à haut débit (O2 > 10 L/min) est au contraire indiquée : elle multiplie par 3 à 4 la vitesse de résorption de l'air pleural.",
    trap: "Deux inversions classiques : l'ordre du traitement (exsufflation d'abord, drainage ensuite) et l'effet de l'oxygène (il accélère la résorption de l'air, il ne la ralentit pas)."
  },

  /* ===== pno-03 : Définition (choix unique) ===== */
  {
    id: "pno-03",
    courseId: "pneumothorax",
    type: "single",
    question: "Parmi les propositions suivantes, laquelle définit le pneumothorax ?",
    options: [
      { id: "A", text: "Un épanchement liquidien dans la cavité pleurale, responsable d'un collapsus pulmonaire." },
      { id: "B", text: "La présence d'air dans l'espace pleural, entraînant un collapsus partiel ou complet du poumon." },
      { id: "C", text: "Une hyperinflation pulmonaire par distension des voies aériennes distales, sans atteinte pleurale." },
      { id: "D", text: "Une collection purulente développée aux dépens du parenchyme pulmonaire." },
      { id: "E", text: "Une fibrose de la plèvre viscérale responsable d'un poumon piégé." }
    ],
    answers: ["B"],
    explanation: "Le pneumothorax (PNO) est défini par la présence d'air dans l'espace pleural, avec un collapsus partiel ou complet du poumon. L'air pleural, le plus souvent issu d'une brèche de la plèvre viscérale (bleb, bulle d'emphysème, kyste, traumatisme), désolidarise le poumon de la paroi thoracique et du diaphragme, ce qui explique le collapsus passif.",
    trap: "Ne pas confondre le pneumothorax (épanchement aérique) avec un épanchement pleural liquidien (pleurésie) ni avec un abcès pulmonaire (collection parenchymateuse)."
  },

  /* ===== pno-04 : Épidémiologie et pronostic (choix multiples) ===== */
  {
    id: "pno-04",
    courseId: "pneumothorax",
    type: "multiple",
    question: "Concernant l'épidémiologie, les intérêts de la question et le pronostic du pneumothorax, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le pneumothorax est fréquent chez l'adulte jeune (20–40 ans) de sexe masculin (80 à 90 %)." },
      { id: "B", text: "Le tabac et la morphologie longiligne sont les principaux facteurs de risque." },
      { id: "C", text: "Le diagnostic positif repose en premier lieu sur la TDM thoracique, la radiographie standard n'étant pas contributive." },
      { id: "D", text: "La radiographie thoracique permet un diagnostic facile." },
      { id: "E", text: "Le pronostic est en général bon si la prise en charge est précoce et adaptée." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Le pneumothorax est une situation fréquente en pneumologie et aux urgences, urgence diagnostique et thérapeutique pouvant engager le pronostic vital. Il touche surtout l'adulte jeune (20–40 ans) de sexe masculin (80 à 90 %), avec pour principaux facteurs de risque le tabac (+++) et la morphologie longiligne. Le diagnostic est facile par radiographie thoracique (+++) et le traitement repose essentiellement sur le drainage thoracique (+++). Le pronostic est en général bon si la prise en charge est précoce et adaptée.",
    trap: "La radiographie thoracique de face en inspiration est le gold standard du diagnostic positif ; la TDM n'est pas systématique."
  },

  /* ===== pno-05 : Circonstances favorisantes (choix unique) ===== */
  {
    id: "pno-05",
    courseId: "pneumothorax",
    type: "single",
    question: "Parmi les circonstances favorisantes suivantes, laquelle correspond à une diminution de la pression intrathoracique ?",
    options: [
      { id: "A", text: "Effort à glotte fermée" },
      { id: "B", text: "Manœuvre de Valsalva" },
      { id: "C", text: "Mesure de la pression inspiratoire maximale (PImax)" },
      { id: "D", text: "Accouchement" },
      { id: "E", text: "Asthme grave" }
    ],
    answers: ["C"],
    explanation: "Le cours distingue les circonstances qui augmentent la pression intrathoracique (efforts à glotte fermée, Valsalva et équivalents, asthme grave, bronchiolite du fumeur, accidents de décélération, accouchement, intoxication par la marijuana) de celles qui la diminuent (inspiration contre résistance, manœuvre de Müller et équivalents, mesure de la PImax, ascension rapide, vol aérien, accident de décompression, intoxication par la marijuana, présence de bulles sous-pleurales). Les principaux facteurs de risque sont le tabagisme (risque relatif 8 à 20/1), le sexe masculin (8 à 20/1) et le phénotype longiligne (4 à 8 H/1 F).",
    trap: "Valsalva, accouchement et asthme grave augmentent la pression intrathoracique ; Müller, inspiration contre résistance et mesure de la PImax la diminuent."
  },

  /* ===== pno-06 : Classification (choix multiples) ===== */
  {
    id: "pno-06",
    courseId: "pneumothorax",
    type: "multiple",
    question: "Parmi les propositions suivantes, lesquelles correspondent à des formes de pneumothorax spontané ?",
    options: [
      { id: "A", text: "Pneumothorax primaire, survenant sur un poumon normal" },
      { id: "B", text: "Pneumothorax secondaire, survenant sur un poumon pathologique" },
      { id: "C", text: "Pneumothorax cataménial, survenant chez la femme lors des menstruations" },
      { id: "D", text: "Pneumothorax iatrogène, compliquant un geste médical" },
      { id: "E", text: "Pneumothorax non iatrogène par traumatisme fermé ou ouvert du thorax" }
    ],
    answers: ["A", "B", "C"],
    explanation: "On distingue cinq formes de pneumothorax, différentes par leur présentation clinique, leur mécanisme de survenue et leur prise en charge, regroupées en deux entités : le pneumothorax spontané (primaire sur poumon normal, secondaire sur poumon pathologique, cataménial lors des menstruations) et le pneumothorax traumatique (iatrogène après un geste médical ; non iatrogène par traumatisme fermé ou ouvert du thorax).",
    trap: "Le pneumothorax iatrogène et le pneumothorax traumatique non iatrogène appartiennent à l'entité « pneumothorax traumatique », pas au pneumothorax spontané."
  },

  /* ===== pno-07 : Physiologie pleurale et pressions (choix unique, proposition fausse) ===== */
  {
    id: "pno-07",
    courseId: "pneumothorax",
    type: "single",
    question: "Concernant la physiologie de la cavité pleurale et la constitution du pneumothorax, laquelle des propositions suivantes est fausse ?",
    options: [
      { id: "A", text: "À l'état physiologique, la pression pleurale est négative par rapport à la pression alvéolaire (Ppl < Palv)." },
      { id: "B", text: "La cavité pleurale virtuelle contient normalement 5 à 20 mL de liquide." },
      { id: "C", text: "La pression pleurale négative et l'accolement des feuillets permettent de transmettre au parenchyme pulmonaire les mouvements du thorax osseux et musculaire, en particulier du diaphragme." },
      { id: "D", text: "En cas de pneumothorax, la pression pleurale peut devenir positive (Ppl > Palv > 0), ce qui explique la gravité potentielle du pneumothorax de tension." },
      { id: "E", text: "À l'inspiration, la contraction du diaphragme chasse l'air hors des poumons." }
    ],
    answers: ["E"],
    explanation: "La cavité pleurale est un espace virtuel (5 à 20 cc de liquide) délimité par deux feuillets accolés, où règne une pression négative (environ -4 mmHg) par rapport à la pression alvéolaire : Ppl < Palv. Cette négativité et l'accolement des feuillets maintiennent les bronchioles ouvertes et permettent de transmettre au parenchyme les mouvements du thorax osseux et musculaire, notamment du diaphragme. À l'inspiration, la contraction du diaphragme fait entrer l'air dans les poumons ; à l'expiration, la rétraction élastique du poumon est transmise au thorax, la cage thoracique s'affaisse et les coupoles diaphragmatiques s'incurvent vers le haut, chassant l'air. En cas de pneumothorax, l'air pleural élève ou rend moins négative la pression pleurale, et sa positivation (Ppl > Palv > 0) explique la gravité potentielle du pneumothorax de tension.",
    trap: "Ne pas inverser les deux temps : l'air entre à l'inspiration et sort à l'expiration ; la positivation de la pression pleurale signe le pneumothorax de tension."
  },

  /* ===== pno-08 : Mécanismes du PSP (choix unique, proposition exclue) ===== */
  {
    id: "pno-08",
    courseId: "pneumothorax",
    type: "single",
    question: "Parmi les mécanismes suivants, lequel n'est pas responsable d'un pneumothorax spontané primitif (PSP) ?",
    options: [
      { id: "A", text: "Rupture d'une bleb sous-pleurale, favorisée par l'inflammation des voies aériennes distales liée à la fumée du tabac." },
      { id: "B", text: "Porosité exagérée de la plèvre viscérale liée à une anomalie du tissu conjonctif sous-pleural." },
      { id: "C", text: "Barotraumatisme avec fuite de gaz de l'alvéole vers l'espace interstitiel péri-alvéolaire, puis péri-médiastinal et pleural." },
      { id: "D", text: "Rupture d'une bulle d'emphysème de plus d'1 cm, survenant sur un poumon pathologique." },
      { id: "E", text: "Augmentation de la pression alvéolaire favorisée par l'inflammation des voies aériennes distales chez le fumeur." }
    ],
    answers: ["D"],
    explanation: "Le PSP survient sur un poumon d'apparence normale. Ses mécanismes sont la rupture d'une bleb sous-pleurale (cause majeure : petite hernie de la plèvre viscérale, favorisée par l'inflammation des voies aériennes distales due au tabac, avec augmentation de la pression alvéolaire), la porosité exagérée de la plèvre viscérale (anomalie du tissu conjonctif sous-pleural entraînant un passage d'air de l'alvéole vers la plèvre) et le barotraumatisme (fuite de gaz de l'alvéole vers l'espace interstitiel péri-alvéolaire, puis péri-médiastinal et pleural). La rupture d'une bulle d'emphysème de plus d'1 cm, qui correspond à une destruction du parenchyme en aval des bronchioles terminales, survient sur un poumon pathologique et donne un pneumothorax spontané secondaire (PSS).",
    trap: "Bleb sous-pleurale = poumon d'apparence normale → PSP ; bulle d'emphysème > 1 cm = poumon pathologique → PSS."
  },

  /* ===== pno-09 : Cas clinique de PSS (choix unique) ===== */
  {
    id: "pno-09",
    courseId: "pneumothorax",
    type: "single",
    question: "Un homme de 58 ans, tabagique à 40 paquets-années, connu pour une BPCO emphysémateuse, consulte aux urgences pour une douleur thoracique droite brutale en coup de poignard avec dyspnée aiguë. La radiographie thoracique montre un pneumothorax droit complet. Quel est le diagnostic le plus probable ?",
    options: [
      { id: "A", text: "Pneumothorax spontané primitif" },
      { id: "B", text: "Pneumothorax spontané secondaire" },
      { id: "C", text: "Pneumothorax cataménial" },
      { id: "D", text: "Pneumothorax iatrogène" },
      { id: "E", text: "Pneumothorax traumatique" }
    ],
    answers: ["B"],
    explanation: "Le patient a plus de 50 ans, un tabagisme lourd et une BPCO emphysémateuse : son poumon est pathologique. Le pneumothorax résulte ici de la rupture d'une bulle d'emphysème de plus d'1 cm, correspondant à une destruction du parenchyme pulmonaire en aval des bronchioles terminales, le plus souvent consécutive à l'intoxication tabagique (emphysème centrolobulaire). Il s'agit donc d'un pneumothorax spontané secondaire (PSS), volontiers mal toléré et survenant sur un poumon pathologique.",
    trap: "Le tabagisme n'est pas réservé au PSP : ici, l'âge > 50 ans et l'emphysème préexistant (poumon pathologique) orientent vers un PSS par rupture de bulle d'emphysème."
  },

  /* ===== pno-10 : Kystes et cavités (choix multiples) ===== */
  {
    id: "pno-10",
    courseId: "pneumothorax",
    type: "multiple",
    question: "Parmi les situations suivantes, lesquelles peuvent provoquer un pneumothorax secondaire par rupture d'une lésion kystique ou nécrosante du parenchyme pulmonaire ?",
    options: [
      { id: "A", text: "Tuberculose pulmonaire avec caverne" },
      { id: "B", text: "Accident de décompression" },
      { id: "C", text: "Histiocytose pulmonaire" },
      { id: "D", text: "Ponction pleurale trans-pariétale" },
      { id: "E", text: "Pneumoconiose" }
    ],
    answers: ["A", "C", "E"],
    explanation: "Un certain nombre de maladies pulmonaires — pneumoconiose, tuberculose, histiocytose… — peuvent s'accompagner de lésions kystiques ou nécrosantes du parenchyme pulmonaire, susceptibles de se rompre dans la cavité pleurale et d'entraîner un pneumothorax spontané secondaire (PSS), par exemple par rupture d'une caverne tuberculeuse ou d'un kyste. L'accident de décompression est une circonstance favorisante liée à la variation de pression, et la ponction pleurale est une cause iatrogène.",
    trap: "Toute maladie kystique ou nécrosante (tuberculose, histiocytose, pneumoconiose…) peut se rompre dans la plèvre ; ne pas la confondre avec les mécanismes du pneumothorax iatrogène ou du barotraumatisme."
  },

  /* ===== pno-11 : PNO traumatique (choix multiples) ===== */
  {
    id: "pno-11",
    courseId: "pneumothorax",
    type: "multiple",
    question: "Concernant les pneumothorax traumatiques, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Dans un traumatisme fermé du thorax, le mécanisme principal est la plaie de la plèvre par une côte fracturée." },
      { id: "B", text: "Un blast pulmonaire (explosion, massage cardiaque agressif, VNI) peut provoquer des ruptures alvéolaires multiples et un pneumothorax." },
      { id: "C", text: "Le pneumothorax traumatique est toujours dû à une plaie pénétrante par arme blanche." },
      { id: "D", text: "Dans un traumatisme ouvert du thorax, la plaie se limite à la plèvre pariétale sans atteindre la plèvre viscérale ni le parenchyme pulmonaire." },
      { id: "E", text: "Le pneumothorax traumatique peut s'associer à un emphysème sous-cutané, un pneumomédiastin ou un pneumopéricarde." }
    ],
    answers: ["A", "B", "E"],
    explanation: "Dans un traumatisme fermé du thorax, le mécanisme principal est la plaie de la plèvre par une côte fracturée, qui rentre brièvement en dedans et blesse successivement la plèvre pariétale, la plèvre viscérale et le parenchyme pulmonaire, créant une brèche broncho-pleurale et une fuite d'air. Le blast pulmonaire (explosion, massage cardiaque agressif, VNI) provoque des ruptures alvéolaires multiples par augmentation de la pression intrathoracique. Dans un traumatisme ouvert, une plaie pénétrante par arme blanche ou balle blesse successivement la plèvre pariétale, la plèvre viscérale et le parenchyme. Le pneumothorax traumatique peut s'associer à un emphysème sous-cutané, un pneumomédiastin ou un pneumopéricarde.",
    trap: "« Toujours » est faux : le pneumothorax traumatique peut être fermé (côte fracturée, blast) ou ouvert (plaie pénétrante)."
  },

  /* ===== pno-12 : PNO iatrogène et cataménial (choix multiples) ===== */
  {
    id: "pno-12",
    courseId: "pneumothorax",
    type: "multiple",
    question: "Concernant le pneumothorax iatrogène et le pneumothorax cataménial, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le pneumothorax iatrogène peut compliquer une ponction biopsie pleurale ou la pose d'une voie veineuse centrale." },
      { id: "B", text: "Le pneumothorax cataménial est souvent récidivant avec une prédilection pour le côté gauche." },
      { id: "C", text: "Le pneumothorax cataménial survient typiquement chez la femme entre 30 et 40 ans, dans les 24 à 72 heures suivant le début des menstruations." },
      { id: "D", text: "Il peut résulter d'une endométriose pleurale ou d'une fente diaphragmatique congénitale faisant communiquer les cavités pleurale et péritonéale, avec aspiration d'air via le tractus génital." },
      { id: "E", text: "Le pneumothorax iatrogène survient uniquement après une ponction pleurale et jamais après une ventilation non invasive." }
    ],
    answers: ["A", "C", "D"],
    explanation: "Le pneumothorax iatrogène complique un geste médical : ponction biopsie pleurale, voie veineuse centrale, ventilation non invasive… Le pneumothorax cataménial survient typiquement chez la femme entre 30 et 40 ans, dans les 24 à 72 heures suivant le début des menstruations ; il est souvent récidivant, avec une prédilection pour le côté droit. Deux mécanismes sont décrits : une fente diaphragmatique congénitale faisant communiquer la cavité pleurale et la cavité péritonéale, avec aspiration d'air via le tractus génital, et une localisation pleurale d'endométriose.",
    trap: "Le pneumothorax cataménial siège préférentiellement à DROITE (pas à gauche) et récidive volontiers."
  },

  /* ===== pno-13 : Conséquences physiopathologiques (choix unique, proposition fausse) ===== */
  {
    id: "pno-13",
    courseId: "pneumothorax",
    type: "single",
    question: "Concernant les conséquences physiopathologiques du pneumothorax, laquelle des propositions suivantes est fausse ?",
    options: [
      { id: "A", text: "L'issue d'air dans la cavité pleurale désolidarise le poumon de la paroi thoracique et du diaphragme." },
      { id: "B", text: "Le poumon normalement élastique se rétracte : le collapsus est passif." },
      { id: "C", text: "Les mouvements du thorax ne sont plus transmis au poumon." },
      { id: "D", text: "Le pneumothorax entraîne une hyperventilation alvéolaire des territoires collabés, responsable d'une hyperoxémie." },
      { id: "E", text: "L'hypoventilation alvéolaire crée un effet shunt dans un territoire perfusé mais non ventilé, responsable d'une hypoxémie." }
    ],
    answers: ["D"],
    explanation: "L'issue d'air dans la cavité pleurale désolidarise le poumon de la paroi thoracique et du diaphragme. Le poumon, normalement élastique, se rétracte : c'est le collapsus passif. Les mouvements du thorax ne sont plus transmis au poumon, d'où une hypoventilation alvéolaire dans un territoire qui reste perfusé mais n'est plus ventilé : c'est un effet shunt, responsable d'une hypoxémie. Il n'y a donc pas d'hyperventilation alvéolaire des territoires collabés ni d'hyperoxémie.",
    trap: "Effet shunt = territoire perfusé mais non ventilé → hypoxémie ; ne pas imaginer une hyperventilation des territoires collabés."
  },

  /* ===== pno-14 : Clinique (choix unique, proposition fausse) ===== */
  {
    id: "pno-14",
    courseId: "pneumothorax",
    type: "single",
    question: "Concernant le tableau clinique habituel d'un pneumothorax spontané, laquelle des propositions suivantes est fausse ?",
    options: [
      { id: "A", text: "La douleur thoracique est brutale, en coup de poignard, latéro-thoracique ou postérieure, majorée par l'inspiration profonde et la toux." },
      { id: "B", text: "On peut observer une dyspnée d'intensité variable et une toux sèche quinteuse." },
      { id: "C", text: "L'hémithorax est normal ou distendu et moins mobile ; l'auscultation retrouve un syndrome d'épanchement aérique." },
      { id: "D", text: "La douleur est typiquement constrictive, irradiant vers le bras gauche et calmée par la position assise penchée en avant." },
      { id: "E", text: "Le tableau associe des signes fonctionnels (douleur, dyspnée, toux sèche) et des signes physiques d'épanchement aérique." }
    ],
    answers: ["D"],
    explanation: "Les signes fonctionnels associent une douleur thoracique brutale, en coup de poignard, latéro-thoracique ou postérieure, majorée par l'inspiration profonde et la toux ; une dyspnée d'intensité variable ; et une toux sèche quinteuse. Les signes physiques sont un hémithorax normal ou une distension thoracique avec diminution de la mobilité, et un syndrome d'épanchement aérique à l'auscultation. La douleur constrictive irradiant vers le bras gauche n'est pas celle du pneumothorax.",
    trap: "La douleur du pneumothorax est une douleur pleurale brutale en coup de poignard, majorée par l'inspiration et la toux, et non une douleur constrictive de type angineux."
  },

  /* ===== pno-15 : Signes de gravité clinique (choix unique, proposition exclue) ===== */
  {
    id: "pno-15",
    courseId: "pneumothorax",
    type: "single",
    question: "Parmi les propositions suivantes, laquelle n'est pas un signe de gravité clinique du pneumothorax ?",
    options: [
      { id: "A", text: "Thorax totalement immobile" },
      { id: "B", text: "Polypnée avec fréquence respiratoire ≥ 30/min" },
      { id: "C", text: "Hémithorax distendu et moins mobile, sans autre anomalie" },
      { id: "D", text: "Hypotension artérielle avec PAS ≤ 90 mmHg" },
      { id: "E", text: "Tachycardie ou bradycardie, cyanose, asphyxie, malaise, agitation ou trouble de conscience" }
    ],
    answers: ["C"],
    explanation: "Devant un pneumothorax, il faut toujours chercher les trois détresses : respiratoire, neurologique et hémodynamique. Les signes de gravité clinique sont : thorax totalement immobile, polypnée avec FR ≥ 30/min, hypotension avec PAS ≤ 90 mmHg, tachycardie ou bradycardie, cyanose et asphyxie, malaise et agitation, trouble de conscience. Un hémithorax simplement distendu et moins mobile est le signe physique habituel du pneumothorax, pas un signe de gravité.",
    trap: "Hémithorax distendu et moins mobile = signe physique habituel ; la gravité se cherche par les trois détresses (thorax totalement immobile, FR ≥ 30/min, PAS ≤ 90 mmHg, dysrythmie, cyanose, troubles de conscience)."
  },

  /* ===== pno-16 : Radiographie thoracique standard (choix unique) ===== */
  {
    id: "pno-16",
    courseId: "pneumothorax",
    type: "single",
    question: "Concernant la radiographie thoracique de face en inspiration dans le pneumothorax, laquelle des propositions suivantes est exacte ?",
    options: [
      { id: "A", text: "Elle n'a aucun intérêt pour apprécier la taille du pneumothorax." },
      { id: "B", text: "Le fin liseré visible en dedans de l'hyperclarté correspond à la plèvre pariétale." },
      { id: "C", text: "Le moignon pulmonaire est refoulé vers la base controlatérale." },
      { id: "D", text: "Elle montre une hyperclarté sans trame vasculaire périphérique, limitée en dedans par un fin liseré correspondant à la plèvre viscérale, et elle permet d'apprécier la taille du pneumothorax." },
      { id: "E", text: "Un décollement de moins de 2 cm au niveau du hile définit la grande abondance du pneumothorax." }
    ],
    answers: ["D"],
    explanation: "La radiographie thoracique de face en inspiration est le gold standard du diagnostic positif. Elle a un triple intérêt : confirmer le pneumothorax en montrant une hyperclarté sans trame vasculaire périphérique, limitée en dedans par un fin liseré correspondant à la plèvre viscérale et cernant en dedans le moignon pulmonaire refoulé vers la région hilaire ; apprécier la taille du pneumothorax, un décollement sur toute la hauteur de la ligne axillaire et ≥ 2 cm au niveau du hile définissant la grande abondance ; et mettre en évidence des signes de gravité radiologiques (déviation médiastinale, anomalies du parenchyme sous-jacent ou controlatéral, bride sous tension, pneumothorax bilatéral ou sur poumon unique).",
    trap: "Le liseré est la plèvre VISCÉRALE (pas pariétale), et le seuil de grande abondance est un décollement ≥ 2 cm au niveau du hile, sur toute la hauteur de la ligne axillaire."
  },

  /* ===== pno-17 : Gravité radiologique et échographie (choix multiples) ===== */
  {
    id: "pno-17",
    courseId: "pneumothorax",
    type: "multiple",
    question: "Concernant les signes de gravité radiologiques et l'échographie thoracique dans le pneumothorax, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Une déviation médiastinale homolatérale évoque un pneumothorax compressif." },
      { id: "B", text: "L'échographie thoracique est moins sensible que le cliché standard pour détecter un pneumothorax résiduel après drainage." },
      { id: "C", text: "Des anomalies du parenchyme pulmonaire sous-jacent ou controlatéral, une bride sous tension et un pneumothorax bilatéral ou sur poumon unique sont des signes de gravité radiologique." },
      { id: "D", text: "L'échographie thoracique permet un diagnostic immédiat au lit du patient." },
      { id: "E", text: "Une bride sous tension peut se rompre et provoquer un hémopneumothorax." }
    ],
    answers: ["C", "D", "E"],
    explanation: "Les signes de gravité radiologiques sont la déviation médiastinale (pneumothorax compressif, avec déviation des éléments du médiastin vers le côté controlatéral), les anomalies du parenchyme pulmonaire sous-jacent ou controlatéral, la bride sous tension, et le pneumothorax bilatéral ou sur poumon unique. La rupture d'une bride peut entraîner un hémopneumothorax. L'échographie thoracique permet un diagnostic immédiat au lit du patient et elle est plus sensible que le cliché thoracique standard pour détecter un pneumothorax résiduel après drainage.",
    trap: "L'échographie est PLUS sensible que le cliché standard pour le pneumothorax résiduel après drainage ; la déviation médiastinale d'un pneumothorax compressif se fait vers le côté opposé."
  },

  /* ===== pno-18 : Indications de la TDM (choix multiples) ===== */
  {
    id: "pno-18",
    courseId: "pneumothorax",
    type: "multiple",
    question: "Concernant la TDM thoracique dans le pneumothorax, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Elle est systématique dans tout pneumothorax." },
      { id: "B", text: "Elle est indiquée devant un pneumothorax traumatique." },
      { id: "C", text: "Elle est indiquée devant un pneumothorax secondaire, à la recherche d'une pathologie pulmonaire sous-jacente." },
      { id: "D", text: "Elle peut être indiquée en cas de doute diagnostique entre pneumothorax partiel et bulle d'emphysème." },
      { id: "E", text: "Elle est réalisée avec injection systématique de produit de contraste." }
    ],
    answers: ["B", "C", "D"],
    explanation: "La TDM thoracique sans injection de produit de contraste n'est pas systématique. Ses indications sont : le pneumothorax traumatique ; le pneumothorax secondaire, à la recherche d'une pathologie pulmonaire sous-jacente ; et le doute diagnostique, notamment entre un pneumothorax partiel et une bulle d'emphysème.",
    trap: "TDM non systématique et sans injection de contraste ; retenir les trois indications : PNO traumatique, PNO secondaire (recherche de pathologie sous-jacente), doute diagnostique PNO partiel vs bulle d'emphysème."
  },

  /* ===== pno-19 : Bilan de retentissement (choix unique, proposition fausse) ===== */
  {
    id: "pno-19",
    courseId: "pneumothorax",
    type: "single",
    question: "Concernant le bilan de retentissement d'un pneumothorax, laquelle des propositions suivantes est fausse ?",
    options: [
      { id: "A", text: "L'ECG est typiquement modifié lors d'un pneumothorax droit, avec une déviation axiale." },
      { id: "B", text: "La gazométrie artérielle peut montrer une hypoxémie par effet shunt." },
      { id: "C", text: "L'ECG peut montrer un trouble du rythme cardiaque dans les formes graves." },
      { id: "D", text: "L'ECG peut être modifié lors d'un pneumothorax gauche, avec une déviation axiale." },
      { id: "E", text: "L'ETT peut objectiver des signes d'insuffisance cardiaque droite dans les formes graves (tamponnade gazeuse)." }
    ],
    answers: ["A"],
    explanation: "Le bilan de retentissement comprend la gazométrie artérielle, qui peut montrer une hypoxémie par effet shunt ; l'ECG, qui peut être modifié lors d'un pneumothorax gauche (déviation axiale) et montrer un trouble du rythme cardiaque dans les formes graves ; et l'échographie transthoracique (ETT), qui peut objectiver des signes d'insuffisance cardiaque droite dans les formes graves, notamment la tamponnade gazeuse. L'ECG n'est pas typiquement modifié par un pneumothorax droit.",
    trap: "ECG modifié lors du pneumothorax GAUCHE (déviation axiale), pas du droit ; l'ETT recherche une insuffisance cardiaque DROITE dans les formes graves."
  },

  /* ===== pno-20 : Formes graves, frustes et topographiques (choix multiples) ===== */
  {
    id: "pno-20",
    courseId: "pneumothorax",
    type: "multiple",
    question: "Concernant les formes graves, frustes et topographiques du pneumothorax, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Un pneumothorax survenant sur une pathologie respiratoire préexistante est grave, car la réserve ventilatoire est réduite." },
      { id: "B", text: "Le pneumothorax bilatéral est rare mais en général suffocant." },
      { id: "C", text: "Un pneumothorax avec bride peut se compliquer d'hémopneumothorax par rupture de la bride." },
      { id: "D", text: "Les formes frustes sont toujours bruyantes et ne sont jamais de découverte fortuite." },
      { id: "E", text: "Le pneumothorax localisé est toujours mal toléré et impose un drainage bilatéral." }
    ],
    answers: ["A", "B", "C"],
    explanation: "Les formes graves (pneumothorax suffocant) associent une dyspnée aiguë et/ou un collapsus tensionnel, quel que soit le décollement pleural. Elles comprennent notamment le pneumothorax sur pathologie respiratoire préexistante (réserve ventilatoire réduite), le pneumothorax bilatéral (rare mais en général suffocant) et le pneumothorax avec bride (risque de rupture de la bride et d'hémopneumothorax). Les formes frustes ont une symptomatologie très réduite, parfois asymptomatique, de découverte fortuite sur une radiographie thoracique. Le pneumothorax localisé est souvent bien toléré : unique (sommet, base, axillaire, rarement médiastinal) ou multiple (cloisonné ou étagé).",
    trap: "Les formes frustes peuvent être totalement asymptomatiques et découvertes sur une radiographie ; le pneumothorax bilatéral, lui, est rare mais en général suffocant."
  },

  /* ===== pno-21 : PNO spontané secondaire (choix multiples) ===== */
  {
    id: "pno-21",
    courseId: "pneumothorax",
    type: "multiple",
    question: "Concernant le pneumothorax spontané secondaire (PSS), quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Il survient typiquement chez un sujet de plus de 50 ans, souvent porteur d'un poumon pathologique, et il est souvent mal toléré." },
      { id: "B", text: "Il peut compliquer une BPCO ou un emphysème, mais jamais un asthme ni une mucoviscidose." },
      { id: "C", text: "Il peut révéler une maladie du tissu conjonctif (Marfan, Ehlers-Danlos type IV, sclérodermie) ou une maladie infiltrative diffuse." },
      { id: "D", text: "La tuberculose, la pneumocystose, la pneumonie nécrosante et l'abcès pulmonaire font partie des causes infectieuses." },
      { id: "E", text: "Le cancer bronchopulmonaire, le sarcome et le lymphome ne peuvent jamais se compliquer d'un pneumothorax secondaire." }
    ],
    answers: ["A", "C", "D"],
    explanation: "Le PSS touche typiquement le sujet de plus de 50 ans, souvent porteur d'un poumon pathologique, et il est souvent mal toléré. Ses étiologies sont nombreuses : troubles ventilatoires obstructifs (BPCO, emphysème, mucoviscidose, asthme, inhalation de toxiques, maladies de Menkes et de Fabry), maladies infiltratives diffuses (fibrose pulmonaire idiopathique, sarcoïdose, histiocytose, pneumopathie interstitielle desquamative, etc.), maladies infectieuses (pneumocystose, tuberculose, pneumonie nécrosante, abcès pulmonaire), maladies du tissu conjonctif (polyarthrite rhumatoïde, sclérodermie, Marfan, Ehlers-Danlos type IV, cutis laxa), néoplasies (cancer bronchopulmonaire, sarcome, lymphome) et causes diverses.",
    trap: "Le PSS est l'apanage du sujet > 50 ans avec poumon pathologique ; le PSP est celui de l'adulte jeune de 20–40 ans avec poumon sain. Les néoplasies sont aussi des causes de PSS."
  },

  /* ===== pno-22 : Syndrome de Marfan (choix multiples) ===== */
  {
    id: "pno-22",
    courseId: "pneumothorax",
    type: "multiple",
    question: "Concernant le syndrome de Marfan, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "C'est une maladie héréditaire rare du tissu conjonctif, avec des atteintes oculaires, osseuses, cardiaques, vasculaires, pulmonaires et du système nerveux central." },
      { id: "B", text: "L'Ape index (envergure des bras/taille) est typiquement inférieur à 0,9." },
      { id: "C", text: "Il expose à un pneumothorax (PSS)." },
      { id: "D", text: "Il associe classiquement une hyperlaxité articulaire, mais jamais de déformation thoracique ni de cypho-scoliose." },
      { id: "E", text: "Les bras et les doigts sont anormalement longs, avec un Ape index supérieur à 1,1." }
    ],
    answers: ["A", "C", "E"],
    explanation: "Le syndrome de Marfan est une maladie héréditaire rare du tissu conjonctif provoquant des anomalies oculaires, osseuses, cardiaques, vasculaires, pulmonaires et du système nerveux central. Les symptômes varient de légers à graves : bras et doigts anormalement longs avec Ape index > 1,1 (Ape index = envergure des bras/taille = 0,9 à 1,1 habituellement) ; atteinte pulmonaire à type de pneumothorax (PSS) ; déformations thoraciques (pectus excavatum ou carinatum), cypho-scoliose, hyperlaxité articulaire ; problèmes cardiaques et du système nerveux central.",
    trap: "Ape index > 1,1 dans le Marfan (normale : 0,9–1,1) ; devant un PSS chez un sujet jeune avec morphotype marfanoïde, penser au syndrome de Marfan."
  },

  /* ===== pno-23 : Bilan étiologique du PSS (choix unique, proposition fausse) ===== */
  {
    id: "pno-23",
    courseId: "pneumothorax",
    type: "single",
    question: "En cas de pneumothorax secondaire, à distance de l'épisode aigu, laquelle des propositions suivantes est fausse concernant le bilan étiologique ?",
    options: [
      { id: "A", text: "L'EFR avec DLCO peut aider à dépister un emphysème débutant." },
      { id: "B", text: "Le dosage de l'alpha-1-antitrypsine recherche un emphysème pan-lobulaire par déficit en alpha-1-antitrypsine." },
      { id: "C", text: "Le bilan étiologique doit être réalisé pendant la phase aiguë et la tuberculose n'a pas à être recherchée." },
      { id: "D", text: "Une TDM thoracique avec coupes millimétriques peut analyser le parenchyme à la recherche d'une maladie kystique, d'une tuberculose ou d'une autre anomalie sous-jacente." },
      { id: "E", text: "Une bronchoscopie avec LBA, un bilan immunologique et un bilan infectieux (tuberculose +++) peuvent être réalisés selon l'orientation étiologique." }
    ],
    answers: ["C"],
    explanation: "En cas de pneumothorax secondaire, le bilan étiologique est mené à distance de l'épisode aigu, en fonction de l'orientation : EFR + DLCO pour dépister un emphysème débutant ; TDM thoracique avec coupes millimétriques pour mieux analyser le parenchyme et rechercher une anomalie sous-jacente (maladie kystique, infection tuberculeuse ou autres) ; bronchoscopie + LBA ; dosage de l'alpha-1-antitrypsine (emphysème pan-lobulaire par déficit) ; bilan immunologique ; et bilan infectieux, la tuberculose devant être recherchée (+++).",
    trap: "Le bilan étiologique d'un PSS se fait à distance de l'épisode aigu ; la tuberculose doit être recherchée (bilan infectieux TBK+++), et le déficit en alpha-1-antitrypsine donne un emphysème pan-lobulaire."
  },

  /* ===== pno-24 : Diagnostic différentiel (choix unique, proposition fausse) ===== */
  {
    id: "pno-24",
    courseId: "pneumothorax",
    type: "single",
    question: "Concernant le diagnostic différentiel du pneumothorax, laquelle des propositions suivantes est fausse ?",
    options: [
      { id: "A", text: "Devant une douleur thoracique ou une dyspnée aiguë, il faut éliminer une embolie pulmonaire, un infarctus du myocarde ou un œdème aigu du poumon." },
      { id: "B", text: "Une décompensation de BPCO, d'asthme ou de fibrose pulmonaire peut mimer un pneumothorax." },
      { id: "C", text: "La radiographie thoracique suffit toujours à différencier une bulle d'emphysème géante d'un pneumothorax." },
      { id: "D", text: "Une bulle d'emphysème géante est un diagnostic différentiel radiologique du pneumothorax." },
      { id: "E", text: "La TDM thoracique présente un intérêt pour différencier un pneumothorax partiel d'une bulle d'emphysème géante." }
    ],
    answers: ["C"],
    explanation: "Sur le plan clinique, le pneumothorax doit être différencié des autres étiologies d'une douleur thoracique aiguë ou d'une dyspnée aiguë (embolie pulmonaire, infarctus du myocarde, œdème aigu du poumon…) et des décompensations d'une pathologie respiratoire chronique (BPCO++, asthme, fibrose pulmonaire…). Sur la radiographie thoracique, une bulle d'emphysème géante est un diagnostic différentiel du pneumothorax ; la TDM thoracique a ici un intérêt (++) pour trancher.",
    trap: "Une bulle d'emphysème géante peut mimer un pneumothorax ; la radiographie ne suffit pas toujours et la TDM est alors utile."
  },

  /* ===== pno-25 : Moyens thérapeutiques (choix multiples) ===== */
  {
    id: "pno-25",
    courseId: "pneumothorax",
    type: "multiple",
    question: "Concernant les moyens thérapeutiques du pneumothorax, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "L'abstention thérapeutique n'a aucune place, même dans un petit pneumothorax récent bien toléré." },
      { id: "B", text: "L'exsufflation se réalise au 4e ou 5e espace intercostal axillaire et le drain doit être dirigé vers la base." },
      { id: "C", text: "L'oxygénothérapie à haut débit (O2 > 10 L/min) multiplie par 3 à 4 la vitesse de résorption de l'air pleural." },
      { id: "D", text: "L'exsufflation est un geste accessible partout, salvateur dans le pneumothorax compressif ; l'aiguille est introduite au 2e EIC antérieur sur la ligne médio-claviculaire, avec une asepsie rigoureuse, et l'air est aspiré à la seringue de 50 mL." },
      { id: "E", text: "Le drainage thoracique utilise un drain à mandrin (drain de Jolly), posé sous anesthésie locale au 2e EIC antérieur ou au 4e/5e EIC axillaire, fixé à la peau et dirigé vers le sommet." }
    ],
    answers: ["C", "D", "E"],
    explanation: "Les méthodes non invasives comprennent l'abstention thérapeutique (résorption spontanée d'environ 50 cc/j), le repos strict au lit et l'oxygénothérapie à haut débit (O2 > 10 L/min), qui multiplie par 3 à 4 la vitesse de résorption de l'air pleural. L'exsufflation est accessible partout, salvateur dans le pneumothorax compressif : aiguille ou cathéter, asepsie rigoureuse, introduction au 2e EIC antérieur sur la ligne médio-claviculaire, aspiration à la seringue de 50 mL. Le drainage thoracique utilise un drain à mandrin (drain de Jolly), sous asepsie chirurgicale et anesthésie locale, au 2e EIC antérieur ou au 4e/5e EIC axillaire ; le drain est maintenu fixé à la peau et dirigé vers le sommet.",
    trap: "Exsufflation = 2e EIC antérieur, ligne médio-claviculaire ; drainage = 2e EIC antérieur ou 4e/5e axillaire, drain dirigé vers le SOMMET (pas la base)."
  },

  /* ===== pno-26 : Indications thérapeutiques standard (choix multiples) ===== */
  {
    id: "pno-26",
    courseId: "pneumothorax",
    type: "multiple",
    question: "Concernant les indications thérapeutiques du pneumothorax, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Pour un pneumothorax compressif, le drainage thoracique doit être réalisé d'emblée, avant toute exsufflation." },
      { id: "B", text: "Pour un PSP récent de petite taille (< 2 cm), bien toléré avec un état hémodynamique stable : repos strict, oxygénothérapie haut débit et surveillance clinique et radiographique quotidienne." },
      { id: "C", text: "Pour un pneumothorax spontané (primitif ou secondaire) unilatéral, partiel et mal toléré : exsufflation seule, le drainage n'étant pas indiqué." },
      { id: "D", text: "Pour un pneumothorax complet (> 2 cm) : exsufflation ou drainage thoracique en 1re intention." },
      { id: "E", text: "Pour un pneumothorax compressif : exsufflation en 1re intention (geste salvateur), puis drainage thoracique systématique." }
    ],
    answers: ["B", "D", "E"],
    explanation: "Les indications dépendent du nombre d'épisodes, de l'importance du pneumothorax, de l'étiologie et du risque de récidive ; l'hospitalisation est la règle (une sortie précoce avec suivi ambulatoire est parfois possible pour un PSP toléré si l'organisation de la filière est assurée en amont). Pour un PSP récent, de petite taille (< 2 cm), bien toléré avec un état hémodynamique stable : repos strict, oxygénothérapie à haut débit et surveillance clinique et radiographique quotidienne, avec en 2e intention une exsufflation ou un drainage si aggravation radiologique ou absence de retour du poumon à la paroi après 5 jours. Pour un pneumothorax spontané unilatéral, partiel et mal toléré : drainage d'emblée. Pour un pneumothorax complet (> 2 cm) : exsufflation ou drainage en 1re intention. Pour un pneumothorax compressif : exsufflation d'abord (décompression immédiate en attendant le transfert et la préparation du drainage), puis drainage thoracique systématique.",
    trap: "Pneumothorax compressif : exsufflation d'abord (geste salvateur), puis drainage systématique ; ne pas inverser l'ordre."
  },

  /* ===== pno-27 : Indications dans les situations particulières (choix multiples) ===== */
  {
    id: "pno-27",
    courseId: "pneumothorax",
    type: "multiple",
    question: "Concernant les indications thérapeutiques dans les situations particulières, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Pneumothorax bilatéral : drainage thoracique bilatéral." },
      { id: "B", text: "Pneumothorax cataménial : simple surveillance, sans drainage ni traitement étiologique." },
      { id: "C", text: "Hémopneumothorax : correction de l'hypovolémie, drainage thoracique en 1re intention, chirurgie d'hémostase si aggravation ou non-amélioration." },
      { id: "D", text: "Pneumothorax iatrogène partiel et bien toléré : drainage d'emblée ; s'il est partiel mal toléré ou total : repos au lit." },
      { id: "E", text: "Pneumothorax sous ventilation mécanique : drainage thoracique d'emblée." }
    ],
    answers: ["A", "C", "E"],
    explanation: "Le pneumothorax bilatéral nécessite un drainage thoracique bilatéral. L'hémopneumothorax impose la correction de l'hypovolémie (+++) pour rétablir l'hémodynamique, un drainage thoracique en 1re intention, et une chirurgie d'hémostase en cas d'aggravation ou de non-amélioration. Le pneumothorax iatrogène partiel et bien toléré se traite par repos au lit ; s'il est partiel mal toléré ou total, un drainage est réalisé d'emblée. Le pneumothorax chez un patient sous ventilation mécanique comme le pneumothorax cataménial relèvent d'un drainage thoracique d'emblée ; le pneumothorax cataménial nécessite en plus un traitement étiologique hormonal ou chirurgical (ligature tubaire si contre-indication du traitement hormonal et absence de désir de grossesse).",
    trap: "Pneumothorax sous ventilation mécanique et pneumothorax cataménial : drainage thoracique d'emblée ; le pneumothorax cataménial nécessite en plus un traitement étiologique (hormonal ou chirurgical)."
  },

  /* ===== pno-28 : Méthodes invasives, kinésithérapie et autres moyens (choix multiples) ===== */
  {
    id: "pno-28",
    courseId: "pneumothorax",
    type: "multiple",
    question: "Concernant les méthodes invasives, la kinésithérapie et les autres moyens du traitement du pneumothorax, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La pleurodèse (thoracoscopie médicale) est réalisée sous ALR ; elle permet de visualiser l'anomalie responsable du pneumothorax et d'indiquer le traitement chirurgical, et de prévenir la récidive par insufflation de talc aérosolisé (2 g) ou de tétracycline, entraînant l'accolement des feuillets pariétal et viscéral." },
      { id: "B", text: "La thoracoscopie chirurgicale est réalisée sous AG ; elle permet de traiter la cause (électrocoagulation des bulles, section de brides, bullectomie) et de prévenir la récidive par une pleurodèse par abrasion ou par pleurectomie." },
      { id: "C", text: "L'arrêt du tabac n'a pas d'intérêt dans la prise en charge du pneumothorax." },
      { id: "D", text: "La kinésithérapie respiratoire est contre-indiquée, car elle favorise la pachypleurite et le pneumothorax chronique." },
      { id: "E", text: "Le traitement symptomatique associe un antalgique et, au besoin, un antitussif ; un traitement préventif par antibiotique ou anticoagulant peut être discuté." }
    ],
    answers: ["A", "B", "E"],
    explanation: "La pleurodèse (thoracoscopie médicale) est réalisée sous ALR : elle visualise l'anomalie responsable du pneumothorax, indique le traitement chirurgical et prévient la récidive par insufflation de talc aérosolisé (2 g) ou de tétracycline, entraînant l'accolement des feuillets pariétal et viscéral. La thoracoscopie chirurgicale se fait sous AG : elle traite la cause (électrocoagulation des bulles, section de brides, bullectomie) et prévient la récidive par pleurodèse par abrasion ou par pleurectomie. La kinésithérapie respiratoire accélère la réexpansion pulmonaire et évite l'évolution vers la pachypleurite (pneumothorax chronique). Le traitement symptomatique associe un antalgique et, au besoin, un antitussif ; un traitement préventif par antibiotique ou anticoagulant peut être discuté, et l'arrêt du tabac est systématique (+++).",
    trap: "Pleurodèse = ALR (talc 2 g ou tétracycline) ; thoracoscopie chirurgicale = AG (traiter la cause : bullectomie, section de brides, électrocoagulation) ; l'arrêt du tabac est systématique."
  },

  /* ===== pno-29 : Surveillance et ablation du drain (choix multiples) ===== */
  {
    id: "pno-29",
    courseId: "pneumothorax",
    type: "multiple",
    question: "Concernant la surveillance d'un patient porteur d'un drain thoracique pour pneumothorax, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le drain peut être retiré dès que le bullage diminue, même si le poumon n'est pas réexpansé." },
      { id: "B", text: "La surveillance clinique porte sur les constantes (SaO2, FR, FC, TA, T°), l'EVA douleur et l'emphysème sous-cutané (apparition ou résorption)." },
      { id: "C", text: "La radiographie thoracique n'est utile que si le drain cesse de buller, et la gazométrie artérielle est inutile chez l'insuffisant respiratoire." },
      { id: "D", text: "La surveillance du drain porte sur l'état de la peau autour de l'orifice, l'intégrité du système (stérilité, étanchéité, perméabilité) et le bocal (bullage, quantité, aspect du liquide collecté)." },
      { id: "E", text: "Le drain peut être retiré lorsque le bullage est arrêté depuis plus de 24 heures, que le drain ramène moins de 50 mL/j d'un liquide non sanglant et non purulent, et que le poumon est complètement réexpansé sur la radiographie de contrôle." }
    ],
    answers: ["B", "D", "E"],
    explanation: "La surveillance du malade est clinique (constantes : SaO2, FR, FC, TA, T° ; EVA douleur ; apparition ou résorption d'un emphysème sous-cutané) et paraclinique (radiographie thoracique pour la position du drain et le retour du poumon à la paroi ; gazométrie chez l'insuffisant respiratoire). Une radiographie thoracique est systématiquement réalisée après drainage pour vérifier la position du drain (intérêt médico-légal). La surveillance du drain porte sur la peau autour de l'orifice, l'intégrité du système (stérilité, étanchéité, perméabilité) et le bocal (bullage, quantité, aspect du liquide). L'ablation est possible lorsque le drain ramène moins de 50 cc/j d'un liquide non sanglant et non purulent, que le bullage est arrêté depuis plus de 24 h (± épreuve de clampage) et que le retour du poumon à la paroi est complet sur la radiographie de contrôle.",
    trap: "Ablation du drain : < 50 mL/j de liquide non sanglant et non purulent + arrêt du bullage > 24 h (± épreuve de clampage) + réexpansion complète à la radiographie de contrôle ; une simple diminution du bullage ne suffit pas."
  },

  /* ===== pno-30 : Évolution et prévention (choix multiples) ===== */
  {
    id: "pno-30",
    courseId: "pneumothorax",
    type: "multiple",
    question: "Concernant l'évolution et la prévention du pneumothorax, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "L'évolution est en règle favorable pour le pneumothorax spontané primaire du sujet jeune." },
      { id: "B", text: "Le taux de récidive homolatérale est de 83 % après un 1er épisode, 62 % au 2e épisode et 30 % au 3e épisode." },
      { id: "C", text: "La récidive survient dans les 2 premières années ; elle est souvent homolatérale et, lorsqu'elle est controlatérale, réalise un pneumothorax à bascule." },
      { id: "D", text: "Le pneumothorax chronique correspond à un poumon qui reste collabé par absence ou insuffisance de traitement, avec une pachypleurite qui l'emprisonne." },
      { id: "E", text: "La prévention associe l'arrêt du tabac et la symphyse pleurale, mais autorise la plongée et le vol aérien à court terme." }
    ],
    answers: ["A", "C", "D"],
    explanation: "L'évolution est en règle favorable pour le pneumothorax spontané primaire du sujet jeune. La récidive survient dans les 2 premières années (d'où l'importance d'avertir le patient pour qu'il prenne ses précautions) ; elle est souvent homolatérale et, lorsqu'elle est controlatérale, réalise un pneumothorax à bascule. Le taux de récidive homolatérale est de 30 % après un 1er épisode, 62 % au 2e épisode et 83 % au 3e épisode (30 % des pneumothorax spontanés récidivent après un 1er épisode et 50 % après un second). Le pneumothorax chronique correspond à un poumon qui reste collabé par absence ou insuffisance de traitement, avec une pachypleurite qui emprisonne le poumon sous-jacent. La prévention repose sur l'arrêt systématique de l'intoxication tabagique (+++), la symphyse pleurale (++) pour éviter la récidive, et l'interdiction de la plongée, du vol aérien et du séjour en altitude à court et moyen terme (+++).",
    trap: "Les chiffres de récidive homolatérale augmentent avec le nombre d'épisodes : 30 % → 62 % → 83 % (et non l'inverse) ; la récidive se concentre sur les 2 premières années."
  },

  /* ===== tbk-01 : Historique de la tuberculose (choix unique) ===== */
  {
    id: "tbk-01",
    courseId: "tuberculose",
    type: "single",
    question: "Parmi les propositions suivantes concernant l'histoire de la tuberculose, laquelle est exacte ?",
    options: [
      { id: "A", text: "Le BCG a été mis au point entre 1908 et 1920 à partir d'une souche atténuée de bacille tuberculeux bovin, et la vaccination a débuté dès 1908." },
      { id: "B", text: "Robert Koch identifie en 1882 le bacille responsable de la tuberculose, Mycobacterium tuberculosis, également appelé bacille de Koch." },
      { id: "C", text: "La streptomycine, premier antibiotique actif contre le bacille tuberculeux, est découverte en 1967 par Waksman." },
      { id: "D", text: "L'isoniazide est découvert en 1944, la même année que la streptomycine." },
      { id: "E", text: "La collapsothérapie (pneumothorax thérapeutique, thoracoplastie) a été utilisée jusqu'aux années 2000, avant d'être remplacée par les antibiotiques." }
    ],
    answers: ["B"],
    explanation: "Robert Koch identifie le bacille tuberculeux en 1882 (bacille de Koch, Mycobacterium tuberculosis). Le BCG a été mis au point entre 1908 et 1920 par Calmette et Guérin à partir d'une souche vivante atténuée de bacille tuberculeux bovin, et la vaccination par le BCG a débuté à partir de 1921. La streptomycine est le premier antibiotique actif contre le BK (Waksman, années 1940) ; l'isoniazide est découvert en 1952, la rifampicine et les autres antituberculeux en 1967. La collapsothérapie (pneumothorax thérapeutique ou thoracoplastie) a été utilisée jusque vers 1950, puis détrônée par les antibiotiques.",
    trap: "Dates à ne pas confondre : BK découvert en 1882, BCG mis au point en 1908–1920 et vaccin utilisé à partir de 1921, isoniazide en 1952, rifampicine en 1967, collapsothérapie jusque vers 1950."
  },

  /* ===== tbk-02 : Épidémiologie mondiale (choix multiples) ===== */
  {
    id: "tbk-02",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant l'épidémiologie de la tuberculose dans le monde, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Plus de 2 milliards de personnes sont infectées par le bacille tuberculeux dans le monde." },
      { id: "B", text: "En 2023, 10,8 millions de nouveaux cas ont été enregistrés (dont 55 % d'hommes, 33 % de femmes et 12 % d'enfants), soit le nombre le plus élevé jamais enregistré depuis le début du suivi de l'OMS en 1995." },
      { id: "C", text: "En 2023, la tuberculose est restée derrière la COVID-19 parmi les causes de décès imputables à un seul agent infectieux." },
      { id: "D", text: "La tuberculose n'est pas une cause majeure de mortalité chez les personnes vivant avec le VIH." },
      { id: "E", text: "En 2023, 1,25 million de décès par tuberculose ont été recensés (dont 161 000 porteurs du VIH) ; la tuberculose est l'une des principales causes de décès liées à la résistance aux antituberculeux." }
    ],
    answers: ["A", "B", "E"],
    explanation: "L'OMS estime que plus de 2 milliards de personnes sont infectées par le BK. En 2023, 10,8 millions de nouveaux cas ont été enregistrés (6 millions d'hommes, 3,6 millions de femmes, 1,3 million d'enfants), le nombre le plus élevé depuis le début du suivi en 1995, avec 1,25 million de décès dont 161 000 porteurs du VIH. La tuberculose est redevenue la principale cause de décès imputable à un seul agent infectieux, dépassant la COVID-19, et elle est également la principale cause de mortalité chez les personnes vivant avec le VIH. En 2023, 175 923 cas de tuberculose multirésistante ou résistante à la rifampicine ont été diagnostiqués. La plupart des cas se trouvent en Asie du Sud-Est (45 %), en Afrique (24 %) et dans le Pacifique occidental (17 %).",
    trap: "En 2023, la tuberculose a dépassé la COVID-19 comme cause de décès par agent infectieux unique et reste la première cause de mortalité chez les patients VIH+ ; elle est liée à la résistance aux antituberculeux."
  },

  /* ===== tbk-03 : Épidémiologie au Maroc (choix multiples) ===== */
  {
    id: "tbk-03",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant l'épidémiologie de la tuberculose au Maroc, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "En 2023, l'incidence était de 92/100 000 habitants ; 30 355 nouveaux cas ont été notifiés et mis sous traitement en 2022, avec un taux de mortalité de 4 décès/100 000 habitants par an." },
      { id: "B", text: "La proportion de tuberculose extra-pulmonaire parmi les nouveaux cas notifiés a régressé, passant de 49 % en 1980 à 24 % en 2021." },
      { id: "C", text: "En 2021, la tuberculose pulmonaire représentait 51 % des nouveaux cas notifiés ; la tuberculose extra-pulmonaire (49 %) comprenait 41 % de formes ganglionnaires, 25 % de formes pleurales et 7 % de formes abdominales." },
      { id: "D", text: "En 2019, 610 patients ont développé une tuberculose multirésistante ou ultrarésistante (21 % d'anciennement traités et 1 % de nouveaux cas) ; la co-infection VIH-tuberculose représentait 1,7 %." },
      { id: "E", text: "La tuberculose au Maroc touche surtout le sujet âgé : 80 % des cas ont plus de 65 ans, avec une moyenne d'âge de 64 ans." }
    ],
    answers: ["A", "C", "D"],
    explanation: "Au Maroc, en 2023, l'incidence de la tuberculose était de 92/100 000 habitants, et 30 355 nouveaux cas ont été notifiés et mis sous traitement en 2022, avec un taux de mortalité de 4 décès/100 000 habitants par an. En 2021, la tuberculose pulmonaire représentait 51 % des nouveaux cas notifiés ; la proportion de tuberculose extra-pulmonaire a progressivement augmenté de 24 % en 1980 à 49 % en 2021 (dont 41 % de forme ganglionnaire, 25 % pleurale et 7 % abdominale). En 2019, 610 patients ont développé une tuberculose multirésistante ou ultrarésistante (21 % d'anciennement traités et 1 % de nouveaux cas) et la co-infection VIH-tuberculose était de 1,7 %. La maladie touche l'adulte jeune : 65 % des cas ont entre 15 et 45 ans, 80 % ont moins de 45 ans, avec une moyenne d'âge de 34 ans ; le sexe masculin représente 59 % des cas.",
    trap: "Ne pas inverser la tendance de la TEP au Maroc : elle augmente (24 % en 1980 → 49 % en 2021) ; l'âge moyen est de 34 ans et non 64 ans."
  },

  /* ===== tbk-04 : Agent causal et complexe « tuberculosis » (choix multiples) ===== */
  {
    id: "tbk-04",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant l'agent pathogène de la tuberculose (bacille de Koch) et le complexe « tuberculosis », quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le bacille de Koch appartient à la famille des Mycobactériacées (Mycobactéries) et au genre Mycobacterium ; Mycobacterium tuberculosis est l'agent de la tuberculose humaine (+++)." },
      { id: "B", text: "Mycobacterium leprae, agent de la lèpre, fait partie du complexe « tuberculosis »." },
      { id: "C", text: "Le complexe « tuberculosis » comprend notamment Mycobacterium hominis (+++), Mycobacterium bovis, Mycobacterium africanum et Mycobacterium bovis BCG." },
      { id: "D", text: "Mycobacterium bovis est transmis uniquement par voie aérienne et n'est jamais responsable de tuberculose ganglionnaire chez l'enfant." },
      { id: "E", text: "Mycobacterium bovis, transmis à l'homme par consommation de lait contaminé, est responsable de 30 % des tuberculoses ganglionnaires de l'enfant et est spontanément résistant au pyrazinamide (PZA)." }
    ],
    answers: ["A", "C", "E"],
    explanation: "Le bacille de Koch est Mycobacterium tuberculosis, famille des Mycobactériacées, genre Mycobacterium ; M. tuberculosis est l'agent de la tuberculose (+++), tandis que M. leprae est responsable de la lèpre et que les mycobactéries atypiques constituent un autre groupe. Le complexe « tuberculosis » comprend Mycobacterium hominis (+++), Mycobacterium bovis, Mycobacterium africanum et Mycobacterium bovis BCG. Mycobacterium bovis touche surtout les bovins mais peut être transmis à l'homme ; il est responsable de 30 % des tuberculoses ganglionnaires de l'enfant par consommation de lait contaminé et est spontanément résistant au pyrazinamide (PZA).",
    trap: "M. leprae (lèpre) et les mycobactéries atypiques ne font pas partie du complexe « tuberculosis » ; M. bovis = lait contaminé, 30 % des TB ganglionnaires de l'enfant et résistance naturelle au PZA."
  },

  /* ===== tbk-05 : Propriétés biologiques du BK (choix multiples) ===== */
  {
    id: "tbk-05",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant les propriétés biologiques du bacille de Koch, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le BK est un bacille aérobie facultatif, sans affinité particulière pour l'apex du poumon, et il se multiplie toutes les 20 minutes." },
      { id: "B", text: "C'est un bacille aérobie strict, à affinité pour l'apex du poumon, dont la croissance est lente avec une multiplication toutes les 20 heures." },
      { id: "C", text: "Sa paroi étant pauvre en lipides, il est sensible aux désinfectants, aux antiseptiques, aux antibiotiques et aux enzymes lysosomiales." },
      { id: "D", text: "Sa paroi riche en lipides (acide mycolique) explique l'acido-alcoolo-résistance (BAAR) et la résistance aux désinfectants, antiseptiques, antibiotiques et enzymes lysosomiales ; il résiste au froid, à l'humidité et à la dessiccation, mais est sensible à la chaleur, aux UV et aux rayons X." },
      { id: "E", text: "La multiplication est intracellulaire (polynucléaires et macrophages) ; sur milieu de Löwenstein-Jensen, la culture est positive en plus de 2–3 semaines, donnant des colonies beige-crème, verruqueuses, rugueuses « en chou-fleur »." }
    ],
    answers: ["B", "D", "E"],
    explanation: "Le BK est un bacille aérobie strict, à affinité pour l'apex du poumon (là où la pression partielle en oxygène est la plus élevée), et sa croissance est lente : multiplication toutes les 20 heures. Sa paroi riche en lipides (acide mycolique) entraîne l'acido-alcoolo-résistance (BAAR) et une résistance aux désinfectants, antiseptiques, antibiotiques et enzymes lysosomiales ; il résiste au froid, à l'humidité et à la dessiccation, mais est sensible à la chaleur, aux UV et aux rayons X. La multiplication est intracellulaire (polynucléaires et macrophages). Sur milieu de Löwenstein-Jensen, la culture est positive en plus de 2–3 semaines, avec des colonies caractéristiques beige-crème, verruqueuses, rugueuses « en chou-fleur ». Il existe des mutants résistants « souches sauvages » : 1/10^5 pour l'INH et 1/10^10 pour la RIF.",
    trap: "Croissance lente (toutes les 20 heures, pas 20 minutes) ; culture sur Löwenstein-Jensen en plus de 2–3 semaines, pas en 24–48 h."
  },

  /* ===== tbk-06 : Résistances du BK (choix unique) ===== */
  {
    id: "tbk-06",
    courseId: "tuberculose",
    type: "single",
    question: "Parmi les propositions suivantes concernant les résistances du bacille tuberculeux, laquelle est exacte ?",
    options: [
      { id: "A", text: "La multirésistance (MDR) est définie par la résistance à l'isoniazide (INH) et à la rifampicine (R)." },
      { id: "B", text: "La résistance primaire survient chez un patient ayant reçu une chimiothérapie antituberculeuse avec posologie ou durée insuffisante." },
      { id: "C", text: "La résistance naturelle est acquise sous l'effet d'un traitement antituberculeux mal conduit." },
      { id: "D", text: "L'ultrarésistance (XDR) associe une résistance à l'INH et à la R, sans résistance aux aminosides ni aux quinolones." },
      { id: "E", text: "La résistance totale (TDR) correspond à une résistance à un seul antibacillaire de première ligne." }
    ],
    answers: ["A"],
    explanation: "On définit 6 types de résistances : la résistance naturelle (bacilles naturellement résistants, mutation génétique spontanée) ; la résistance primaire (patients jamais traités par antibacillaires mais contaminés par des bacilles résistants émis par des malades déjà traités) ; la résistance secondaire ou acquise (patient ayant reçu une chimiothérapie antituberculeuse avec posologie ou durée insuffisante) ; la multirésistance (MDR : résistance à l'isoniazide et à la rifampicine) ; l'ultrarésistance (XDR : résistance à l'INH + R + amikacine + kanamycine + quinolones) ; et la résistance totale (TDR : résistance à tous les antibacillaires connus).",
    trap: "MDR = INH + R ; XDR = INH + R + amikacine + kanamycine + quinolones ; TDR = tous les antibacillaires connus. Ne pas confondre résistance primaire (patient jamais traité) et secondaire/acquise (traitement insuffisant)."
  },

  /* ===== tbk-07 : Populations de BK (choix multiples) ===== */
  {
    id: "tbk-07",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant les différentes populations de bacilles de Koch dans les foyers tuberculeux, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le BK extracellulaire de la caverne siège au niveau de la paroi ramollie du caséum : 10^8 éléments par foyer, multiplication toutes les 20 heures, pH neutre." },
      { id: "B", text: "Le BK intracellulaire, situé dans le macrophage, se multiplie rapidement (toutes les 20 heures) à pH neutre et représente 10^8 éléments par foyer." },
      { id: "C", text: "Le BK intracellulaire (macrophage) a une multiplication lente, un pH acide, et représente 10^4 à 10^5 éléments par foyer." },
      { id: "D", text: "Le BK extracellulaire des foyers caséeux solides a une multiplication rapide et se situe dans une caverne bien oxygénée." },
      { id: "E", text: "Le BK extracellulaire des foyers caséeux solides a une multiplication lente à intermittente du fait de la mauvaise oxygénation, à pH neutre, avec 10^4 à 10^5 éléments par foyer." }
    ],
    answers: ["A", "C", "E"],
    explanation: "On distingue 3 groupes de BK : le BK extracellulaire de la caverne (paroi ramollie du caséum), 10^8 éléments/foyer, multiplication toutes les 20 heures (active), pH neutre ; le BK intracellulaire (macrophage), multiplication lente, pH acide, 10^4 à 10^5 éléments/foyer ; et le BK extracellulaire des foyers caséeux solides, multiplication lente à intermittente du fait de la mauvaise oxygénation, pH neutre, 10^4 à 10^5 éléments/foyer. Les populations intracellulaires et des foyers solides expliquent la persistance des bacilles et les formes pauci-bacillaires.",
    trap: "Multiplication rapide (toutes les 20 heures) et pH neutre = BK extracellulaire de la caverne ; le BK intracellulaire du macrophage a une multiplication lente et un pH acide (10^4 à 10^5 éléments/foyer)."
  },

  /* ===== tbk-08 : Réservoir et transmission (choix multiples) ===== */
  {
    id: "tbk-08",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant le réservoir et les modes de transmission de la tuberculose, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le réservoir principal est l'homme (maladie à transmission interhumaine) ; les petits mammifères (chats, chiens) et les gros mammifères d'élevage peuvent s'infecter et devenir des vecteurs, mais de façon rare." },
      { id: "B", text: "La transmission se fait par voie aérienne directe (++++), à partir d'un aérosol de gouttelettes de Pflügge émises des sécrétions bronchiques d'une personne présentant une tuberculose bacillifère, rejetées lors de la toux, la parole, l'éternuement ou les expirations provoquées." },
      { id: "C", text: "Le risque de contamination augmente avec la charge bacillaire (frottis positif) et la tuberculose cavitaire (++), la fréquence, la sévérité et la productivité de la toux, la durée et la proximité de l'exposition, les espaces surpeuplés et mal ventilés, ainsi qu'avec le retard diagnostique ou de mise en route d'un traitement efficace." },
      { id: "D", text: "Les autres voies de contamination (alimentaire par lait non pasteurisé à M. bovis, cutanée par peau infectée, indirecte par objets souillés) sont fréquentes et dominent la transmission de la tuberculose." },
      { id: "E", text: "En l'absence de traitement, un sujet ayant une tuberculose pulmonaire contamine 10 à 15 personnes par an." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Le réservoir est l'homme (+++), hôte principal d'une maladie à transmission interhumaine ; les petits mammifères (chats, chiens) et les gros mammifères d'élevage peuvent s'infecter et devenir vecteurs, mais rarement. La transmission est avant tout aérienne directe (++++), par aérosol de gouttelettes de Pflügge émises lors de la toux, la parole, l'éternuement ou les expirations provoquées. Le risque augmente avec la charge bacillaire (frottis positif), la TB cavitaire (++), la fréquence, la sévérité et la productivité de la toux, la durée et la proximité de l'exposition, les espaces surpeuplés mal ventilés, et le retard diagnostique ou thérapeutique. Sans traitement, un sujet ayant une TB pulmonaire contamine 10 à 15 personnes par an. Les autres voies sont rares : alimentaire (lait non pasteurisé, M. bovis), cutanée (pénétration par peau infectée), contamination indirecte par objets souillés (exceptionnelle).",
    trap: "Voie aérienne directe = mode dominant (++++), gouttelettes de Pflügge ; voies alimentaire, cutanée et indirecte sont rares."
  },

  /* ===== tbk-09 : Primo-infection tuberculeuse (choix multiples) ===== */
  {
    id: "tbk-09",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant la primo-infection tuberculeuse et les lésions initiales, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Après inhalation, le BK arrive dans l'alvéole où se produit une réaction inflammatoire locale non spécifique et asymptomatique (alvéolite exsudative puis caséeuse), réalisant le chancre d'inoculation ou foyer primaire." },
      { id: "B", text: "Le BK est phagocyté par les macrophages alvéolaires et les cellules dendritiques, se multiplie à l'intérieur du macrophage, puis gagne par les lymphatiques les ganglions hilaires satellites du foyer primaire, réalisant les adénopathies satellites." },
      { id: "C", text: "L'immunité cellulaire portée par les lymphocytes T CD4 se développe en 6 à 8 semaines (phase antéallergique) et aboutit au follicule tuberculeux fait de lymphocytes, de cellules épithélioïdes et de cellules géantes de Langhans avec nécrose caséeuse, soit un granulome épithélio-giganto-cellulaire." },
      { id: "D", text: "La guérison fibreuse spontanée des lésions primaires survient dans 70 % des cas ; elle s'accompagne de leur calcification ultérieure et d'une auto-stérilisation du chancre d'inoculation (+++)." },
      { id: "E", text: "Dans les formes évoluant vers l'infection tuberculeuse latente, les BK sont totalement éliminés de l'organisme et il ne persiste aucune bactérie vivante." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "Le BK inhalé parvient dans l'alvéole où se développe une alvéolite exsudative puis caséeuse, non spécifique et asymptomatique : chancre d'inoculation = foyer primaire. Après phagocytose par les macrophages alvéolaires et les cellules dendritiques, le BK se multiplie dans le macrophage et gagne par voie lymphatique les ganglions hilaires satellites (adénopathies satellites). Un passage dans la circulation sanguine est possible, avec dissémination et foyers secondaires (à l'origine des localisations extrapulmonaires post-primaires). L'immunité cellulaire (LT CD4) se met en place en 6 à 8 semaines (phase antéallergique) et organise le granulome épithélio-giganto-cellulaire avec nécrose caséeuse (lymphocytes, cellules épithélioïdes, cellules géantes de Langhans). La guérison fibreuse spontanée des lésions primaires survient dans 70 % des cas, avec calcification ultérieure et auto-stérilisation du chancre. Dans l'ITL (90 à 95 % des cas), les BK persistent à l'intérieur des macrophages pendant des mois ou des années : BK quiescents ou dormants, activité et multiplication bloquées.",
    trap: "L'immunité cellulaire se développe en 6 à 8 semaines (et non en 6–8 jours) ; l'ITL n'est pas une stérilisation : les BK quiescents persistent dans les macrophages."
  },

  /* ===== tbk-10 : Évolution vers la tuberculose maladie (choix multiples) ===== */
  {
    id: "tbk-10",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant l'évolution de la tuberculose infection vers la tuberculose maladie, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La tuberculose maladie survient dans 5 à 10 % des cas (passage non obligatoire), soit immédiatement après l'infection (particulièrement chez le nourrisson), soit après une période de latence de durée variable, souvent dans les 2 premières années suivant l'ITL." },
      { id: "B", text: "La rupture de l'équilibre est exclusivement due à une réinfection exogène ; la réactivation des BK quiescents par diminution des défenses immunitaires n'intervient pas." },
      { id: "C", text: "Au niveau pulmonaire, les bacilles se multiplient fortement, le caséum se liquéfie (se ramollit) et une caverne contenant une grande quantité de BK se forme, s'ouvrant dans une bronche de drainage et permettant un essaimage bronchogène (tuberculose pulmonaire commune bacillifère)." },
      { id: "D", text: "La tuberculose maladie peut survenir après surinfection exogène (nouvel apport de bacilles) ou réactivation endogène des BK quiescents à l'occasion d'une baisse immunitaire ; elle se développe le plus souvent au niveau pulmonaire (TP), plus rarement dans les organes à distance par voie systémique (TEP)." },
      { id: "E", text: "Facteurs favorisants : faible niveau socio-économique (malnutrition, promiscuité, précarité, habitat mal ensoleillé, humidité), habitudes toxiques (tabagisme, alcoolisme, toxicomanie), âges extrêmes, facteurs diminuant les défenses (malnutrition, insuffisance rénale, hémopathies malignes, tumeurs solides, corticothérapie prolongée, immunosuppresseurs dont anti-TNFα ++, VIH) et absence de vaccination par le BCG." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "L'évolution vers la tuberculose maladie concerne 5 à 10 % des infectés (passage non obligatoire) : soit immédiatement après l'infection (surtout le nourrisson), soit après une latence de durée variable, souvent dans les 2 premières années suivant l'ITL. L'équilibre peut être rompu par une surinfection exogène (nouvel apport de bacilles) ou par une réactivation endogène des BK quiescents lors d'une baisse des défenses immunitaires. La tuberculose maladie se développe le plus souvent au poumon (TP), plus rarement dans les organes à distance par voie systémique (TEP : ganglionnaire, pleurale, plus rarement abdominale, méningo-encéphalique, uro-génitale, ostéo-articulaire). Au poumon, les bacilles se multiplient, le caséum se liquéfie et se ramollit, formant une caverne riche en BK qui s'ouvre dans une bronche de drainage, à l'origine d'un essaimage bronchogène (TPC bacillifère). Les facteurs favorisants sont le bas niveau socio-économique, les habitudes toxiques, les âges extrêmes, les facteurs diminuant les défenses (malnutrition, insuffisance rénale, hémopathies malignes, tumeurs solides, corticothérapie prolongée, immunosuppresseurs dont anti-TNFα ++, VIH) et l'absence de vaccination BCG.",
    trap: "La rupture de l'équilibre peut être liée à une surinfection exogène OU à une réactivation endogène des BK quiescents ; le passage à la tuberculose maladie n'est pas obligatoire (5 à 10 %)."
  },

  /* ===== tbk-11 : Clinique de la tuberculose (choix multiples) ===== */
  {
    id: "tbk-11",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant la clinique de la tuberculose (signes généraux, fonctionnels, contage et examen physique), quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le début est généralement insidieux, sans symptôme spécifique ; les signes généraux sont souvent présents : fébricule à 38 °C à prédominance nocturne, sueurs nocturnes, AEG (asthénie, anorexie, amaigrissement)." },
      { id: "B", text: "Dans la tuberculose pulmonaire : toux évoluant depuis plusieurs semaines (> 2 semaines), ± productive (expectorations purulentes ou muco-purulentes), hémoptysie (du simple crachat hémoptoïque à l'hémoptysie grave), dyspnée plus rare et généralement tardive, douleur thoracique si épanchement pleural associé." },
      { id: "C", text: "Dans la tuberculose extra-pulmonaire : adénopathies évoluant vers le ramollissement puis la fistulisation, réalisant les « écrouelles » ; le mal de Pott est une localisation ostéo-articulaire ; l'arthrite peut réaliser la « tumeur blanche du genou » (gros genou douloureux, unilatéral, chaud, raide et en flexion)." },
      { id: "D", text: "Le contage tuberculeux se définit par un contact étroit et prolongé avec un sujet ayant une tuberculose pulmonaire à microscopie positive (TPM+) durant les 5 années précédentes ; il faut aussi rechercher un traitement antituberculeux antérieur et les facteurs de risque." },
      { id: "E", text: "L'examen physique est toujours anormal au cours de la tuberculose maladie." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "La tuberculose débute généralement de façon insidieuse, sans symptôme spécifique. Les signes généraux sont souvent présents : fébricule à 38 °C à prédominance nocturne, sueurs nocturnes, AEG (asthénie, anorexie, amaigrissement). Les signes fonctionnels dépendent de l'organe atteint : dans la TP, toux > 2 semaines ± productive, hémoptysie, dyspnée plus rare et tardive, douleur thoracique si épanchement pleural ; dans la TEP, adénopathies évoluant vers le ramollissement puis la fistulisation (« écrouelles »), syndrome méningé avec AEG et signes neurologiques de début subaigu, mal de Pott, arthrite (« tumeur blanche du genou » : gros genou douloureux, unilatéral, chaud, raide et en flexion), épanchements séreux (pleurésie, péricardite, ascite), nodules cutanés ulcérés non spécifiques. Le contage tuberculeux est un contact étroit et prolongé avec un sujet TPM+ durant les 5 années précédentes. L'examen physique peut être normal : râles crépitants, syndrome de condensation, syndrome d'épanchement pleural liquidien, ADP périphériques (cervicales+++, inflammatoires, tendance à la fistulisation), douleur abdominale, ascite, hépatomégalie, nodule cutané. La persistance des signes et l'absence d'amélioration sous traitement non spécifique doivent faire penser à la tuberculose.",
    trap: "L'examen physique peut être normal ; le contage = contact étroit et prolongé avec un sujet TPM+ dans les 5 années précédentes (pas un contact bref)."
  },

  /* ===== tbk-12 : Radiographie thoracique (choix multiples) ===== */
  {
    id: "tbk-12",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant les images radiologiques thoraciques évocatrices de tuberculose, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le nodule est une opacité ronde peu dense à contours flous, de 3 mm à 1,5 cm de diamètre, unique ou multiple ± confluente." },
      { id: "B", text: "L'infiltrat correspond à des plages aux limites floues, hétérogènes, confluentes, souvent avec excavations." },
      { id: "C", text: "La caverne est une lésion excavée, image la plus évocatrice de la tuberculose pulmonaire commune : clarté de 2 à 3 cm de diamètre cernée d'un liseré de 2 à 5 mm d'épaisseur, réalisant parfois une image « en raquette » ou une image hydro-aérique." },
      { id: "D", text: "Ces lésions siègent surtout dans les segments inférieurs et antérieurs des lobes inférieurs, où la pression partielle en oxygène est la plus faible." },
      { id: "E", text: "Ces 3 types de lésions peuvent être associés, bilatéraux et extensifs ; d'autres images non spécifiques (épanchement pleural liquidien ou aérien, condensation) et des images de séquelles (calcifications, bulles d'emphysème) peuvent s'observer." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "La radiographie thoracique montre 3 types d'images évocatrices : le nodule (opacité ronde peu dense à contours flous, 3 mm à 1,5 cm, isolé ou multiples ± confluents) ; l'infiltrat (plages aux limites floues, hétérogènes, confluentes, souvent avec excavations) ; la caverne (lésion excavée, image la plus évocatrice de la TPC : clarté de 2 à 3 cm de diamètre cernée d'un liseré de 2 à 5 mm d'épaisseur, parfois image « en raquette » ou hydro-aérique). Ces lésions peuvent être associées, bilatérales et extensives, et siègent généralement dans les segments supérieurs et postérieurs (lobes supérieurs +++), là où la pression partielle en oxygène est la plus élevée. D'autres images sont non spécifiques : épanchement pleural liquidien ou aérien, condensation pulmonaire. Les séquelles peuvent être des calcifications ou des bulles d'emphysème.",
    trap: "Siège préférentiel = segments supérieurs et postérieurs des lobes supérieurs (+++), où la pression partielle en O₂ est la plus élevée ; ne pas inverser avec les bases."
  },

  /* ===== tbk-13 : TDM et échographie (choix unique) ===== */
  {
    id: "tbk-13",
    courseId: "tuberculose",
    type: "single",
    question: "Concernant l'apport de la tomodensitométrie (TDM) et de l'échographie dans la tuberculose, laquelle des propositions suivantes est exacte ?",
    options: [
      { id: "A", text: "La TDM thoracique met en évidence des images infra-radiologiques : excavations, image en « arbre en bourgeon » traduisant une infection active, adénopathies médiastinales hypodenses souvent nécrosées." },
      { id: "B", text: "L'image en « arbre en bourgeon » à la TDM thoracique traduit une infection ancienne, inactive, à type de séquelle fibreuse." },
      { id: "C", text: "L'échographie thoracique n'a aucun intérêt dans la recherche d'un épanchement pleuro-péricardique." },
      { id: "D", text: "L'échographie abdominale est indiquée uniquement dans les localisations pleurale et péricardique." },
      { id: "E", text: "Les adénopathies médiastinales de la tuberculose sont typiquement hyperdenses et jamais nécrosées à la TDM." }
    ],
    answers: ["A"],
    explanation: "La TDM thoracique met en évidence des images infra-radiologiques : excavations, image en « arbre en bourgeon » traduisant une infection active, adénopathies médiastinales hypodenses souvent de caractère nécrosé. L'échographie est utile pour rechercher : à l'échographie transthoracique (ETT), un épanchement pleuro-péricardique en cas de localisation pleurale et péricardique ; à l'échographie abdominale, un épaississement de la paroi intestinale et de la région iléo-cæcale, un épanchement péritonéal ou des ADP profondes en cas de localisation abdominale. L'imagerie est guidée par la localisation.",
    trap: "« Arbre en bourgeon » = infection active (et non séquelle fibreuse) ; ADP médiastinales hypodenses souvent nécrosées."
  },

  /* ===== tbk-14 : IDR à la tuberculine (choix multiples) ===== */
  {
    id: "tbk-14",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant l'intradermoréaction à la tuberculine (IDR), quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "L'IDR reflète l'existence d'une hypersensibilité retardée (afflux de lymphocytes et de macrophages) résultant de l'infection tuberculeuse (et du BCG) ; sa valeur est limitée surtout dans les pays à haute prévalence de tuberculose." },
      { id: "B", text: "Elle peut appuyer le diagnostic en cas de tuberculose pulmonaire à microscopie négative (TPMO) et de tuberculose extra-pulmonaire (TEP), et servir au dépistage de l'ITL chez l'enfant de moins de 5 ans vivant au contact de malades contagieux." },
      { id: "C", text: "La technique consiste en une injection intradermique de 1 unité (0,1 mL) de tuberculine purifiée à la face antérieure de l'avant-bras, avec lecture à 24 heures." },
      { id: "D", text: "La lecture se fait à 48–72 heures par la mesure du diamètre transversal de l'induration (papule indurée en « peau d'orange » entourée d'un érythème ± phlyctène) ; l'IDR est positive si ≥ 6–10 mm et négative si < 6 mm." },
      { id: "E", text: "Une IDR négative peut s'observer en cas de phase initiale de l'infection (phase antéallergique), de déficit immunitaire (VIH +++), de tuberculine périmée ou d'erreur technique." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "L'IDR reflète une hypersensibilité retardée (afflux de lymphocytes et de macrophages) due à l'infection tuberculeuse et au BCG ; sa valeur est limitée surtout dans les pays à haute prévalence. Elle peut appuyer le diagnostic en cas de TPMO ou de TEP, et sert au dépistage de l'ITL chez l'enfant de moins de 5 ans vivant au contact de malades contagieux. Technique : injection intradermique stricte, seringue type insuline, 10 unités (0,1 mL) de tuberculine purifiée à la face antérieure de l'avant-bras. Résultat : papule indurée en « peau d'orange » entourée d'un érythème ± phlyctène. Lecture à 48–72 heures en mesurant le diamètre transversal de l'induration : positive si ≥ 6–10 mm, négative si < 6 mm. IDR positive : contact avec un patient contagieux, vaccination BCG, infection par le BK. IDR négative : pas de contact, absence de BCG, phase initiale de l'infection (phase antéallergique), déficit immunitaire (VIH +++), faux négatifs (tuberculine périmée, erreur technique).",
    trap: "Dose = 10 unités (0,1 mL) et lecture à 48–72 h (et non 1 unité ni 24 h) ; une IDR négative n'élimine pas l'infection (phase antéallergique, VIH, tuberculine périmée)."
  },

  /* ===== tbk-15 : Tests de libération de l'interféron gamma (choix multiples) ===== */
  {
    id: "tbk-15",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant les tests de libération de l'interféron gamma (IGRA), quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Ce sont des tests sanguins détectant la production in vitro d'IFN gamma après stimulation antigénique spécifique de M. tuberculosis ; les 2 tests disponibles sont le Quantiféron TB Gold In Tube et le T SPOT.TB." },
      { id: "B", text: "Un test positif signifie que le patient a développé une réponse immunitaire contre une mycobactérie du complexe M. tuberculosis rencontrée il y a plus de 3 mois." },
      { id: "C", text: "Le test renseigne sur la date exacte du contage et sur l'activité de la tuberculose, et se négative après guérison." },
      { id: "D", text: "Avantages par rapport à l'IDR : technique simple (prélèvement sanguin), interprétation rapide et non dépendante de l'opérateur, plus spécifique et sensible que l'IDR, non influencé par la vaccination." },
      { id: "E", text: "Indications : enquête autour d'un cas (adulte > 15 ans), enquête avant traitement par anti-TNFα, médecine du travail (bilan d'embauche), diagnostic des formes compliquées ; ils ne sont pas indiqués chez les anciens tuberculeux." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Les tests de libération de l'interféron gamma sont des tests sanguins qui détectent la production in vitro d'IFN gamma après stimulation antigénique par des antigènes spécifiques de M. tuberculosis. Deux tests sont disponibles : Quantiféron TB Gold In Tube et T SPOT.TB. Un résultat positif indique que le patient a développé une réponse immunitaire contre une mycobactérie du complexe M. tuberculosis rencontrée il y a plus de 3 mois ; il ne renseigne ni sur la date du contage ni sur l'activité de la tuberculose (tuberculose guérie = idem). Avantages par rapport à l'IDR : technique simple (prélèvement sanguin), interprétation rapide et non dépendante de l'opérateur, plus spécifique et sensible que l'IDR, non influencé par la vaccination. Indications : enquête autour d'un cas (adulte > 15 ans), enquête avant traitement par anti-TNFα, médecine du travail (bilan d'embauche), diagnostic des formes compliquées. Intérêts : dépistage de l'ITL, orientation du diagnostic de TPMO et de TEP. Ils ne sont pas indiqués chez les anciens tuberculeux.",
    trap: "Un IGRA positif ne date pas le contage et ne dit pas si la TB est active (TB guérie = idem) ; il n'est pas indiqué chez les anciens tuberculeux."
  },

  /* ===== tbk-16 : Adénosine désaminase (choix multiples) ===== */
  {
    id: "tbk-16",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant le dosage de l'adénosine désaminase (ADA) et les autres examens d'orientation, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "L'ADA est une enzyme du métabolisme des bases pyrimidiques, dont le taux s'élève dans le sérum mais jamais dans les épanchements des séreuses." },
      { id: "B", text: "L'ADA est une enzyme intervenant dans le métabolisme des bases puriques, largement retrouvée dans les lymphocytes T, les monocytes et les macrophages activés lors d'un processus d'immunité à médiation cellulaire." },
      { id: "C", text: "Sa concentration augmente dans la tuberculose, surtout celle des séreuses (pleurésie tuberculeuse, tuberculose péritonéale), avec une sensibilité et une spécificité ≈ 90 %." },
      { id: "D", text: "Un taux d'ADA < 25 UI/L dans une pleurésie lymphocytaire peut éliminer la tuberculose ; la tuberculose s'accompagne par ailleurs d'une hyponatrémie et d'un syndrome inflammatoire non spécifique (VS et CRP élevées)." },
      { id: "E", text: "La tuberculose s'accompagne typiquement d'une hypernatrémie et d'un syndrome inflammatoire avec VS et CRP normales." }
    ],
    answers: ["B", "C", "D"],
    explanation: "L'ADA est une enzyme intervenant dans le métabolisme des bases puriques, largement retrouvée dans les lymphocytes T, les monocytes et les macrophages activés lors d'un processus d'immunité à médiation cellulaire. Sa concentration augmente dans la tuberculose, surtout celle des séreuses : pleurésie tuberculeuse, tuberculose péritonéale, avec une sensibilité et une spécificité ≈ 90 %. Un ADA < 25 UI/L dans les pleurésies lymphocytaires peut éliminer la tuberculose. La tuberculose s'accompagne d'une hyponatrémie (Na+ ↓↓) et d'un syndrome inflammatoire non spécifique avec VS et CRP élevées.",
    trap: "Bases puriques (et non pyrimidiques) ; ADA < 25 UI/L dans une pleurésie lymphocytaire peut éliminer la TB ; hyponatrémie et VS/CRP ↑↑ (et non l'inverse)."
  },

  /* ===== tbk-17 : Prélèvements pour la recherche du BK (choix multiples) ===== */
  {
    id: "tbk-17",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant les prélèvements pour la recherche du BK, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "L'identification du BK ne dépend pas des conditions de prélèvement : l'excrétion des bacilles est continue dans la journée et un prélèvement après le début du traitement antibacillaire est optimal." },
      { id: "B", text: "L'identification du BK dépend de la qualité du recueil, de la répétition (excrétion intermittente dans la journée), du prélèvement avant traitement antibacillaire et d'une conservation à +4 °C si la lecture n'est pas immédiate." },
      { id: "C", text: "Pour la localisation pulmonaire : expectorations le matin à jeun, recueillies sur 2 jours de suite dans des flacons propres à fermeture étanche ; en cas de toux sèche, expectorations induites par nébulisation de sérum salé hypertonique ou fibro-aspiration." },
      { id: "D", text: "Le tubage gastrique s'adresse au patient qui n'arrive pas à expectorer : le matin à jeun avant le lever, à l'aide d'une sonde gastrique, il prélève les sécrétions bronchiques avalées durant la nuit avant la vidange gastrique, car les BK sont des BAAR qui résistent à l'acidité gastrique." },
      { id: "E", text: "Pour les localisations extra-pulmonaires : liquides d'épanchement des séreuses (pleural, péricardique, ascite, LCR, urine, sang, pus) et prélèvements biopsiques (PBP, biopsie d'ADP, cutanée, hépatique), en associant la recherche bactériologique à l'examen anatomopathologique chaque fois que possible." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "L'identification du BK dépend de la qualité du recueil, de la répétition (excrétion des BK intermittente dans la journée), du prélèvement avant traitement antibacillaire et d'une conservation à +4 °C si la lecture n'est pas immédiate. Localisation pulmonaire : expectorations le matin à jeun, recueillies sur 2 jours de suite dans des flacons propres à fermeture étanche ; en cas de toux sèche, expectorations induites par nébulisation de sérum salé hypertonique, ou fibro-aspiration. Le tubage gastrique s'utilise si le patient n'arrive pas à expectorer : le matin à jeun avant le lever, par sonde gastrique, pour prélever les sécrétions bronchiques avalées durant la nuit avant la vidange gastrique, car les BK sont des BAAR qui résistent à l'acidité gastrique. Localisations extra-pulmonaires : liquides d'épanchement des séreuses (pleural, péricardique, ascite, LCR, urine, sang, pus) et prélèvements biopsiques (PBP, biopsie d'ADP, cutanée, hépatique) ; associer la recherche bactériologique à l'examen anatomopathologique chaque fois que possible.",
    trap: "Excrétion intermittente → multiplier les prélèvements matinaux à jeun, avant tout traitement, et conserver à +4 °C ; le tubage gastrique se fait avant le lever."
  },

  /* ===== tbk-18 : Examen direct / bacilloscopie (choix multiples) ===== */
  {
    id: "tbk-18",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant l'examen microscopique (examen direct ou bacilloscopie) dans la tuberculose, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "C'est la méthode la plus rapide, la plus simple et la moins coûteuse pour le diagnostic de la tuberculose pulmonaire chez les patients les plus contagieux (TPM+), et pour le suivi évolutif sous traitement antibacillaire." },
      { id: "B", text: "Le frottis est fait à partir d'une parcelle muco-purulente étalée sur lame, séchée à l'air puis fixée à la chaleur ; la coloration de Ziehl-Neelsen (fuchsine phéniquée, décoloration acide + alcool, bleu de méthylène) montre des bacilles rouge-vif sur fond bleu, l'auramine des bacilles vert-jaune brillant sur fond rouge sombre." },
      { id: "C", text: "Le résultat quantitatif de l'examen direct identifie spécifiquement Mycobacterium tuberculosis et élimine les autres BAAR." },
      { id: "D", text: "L'examen direct est peu sensible : il nécessite > 10^4 bacilles/mL de produit pathologique pour être positif, et l'examen de plusieurs échantillons en améliore la sensibilité." },
      { id: "E", text: "L'examen direct est plus sensible que la culture et reste positif même sous traitement bien conduit." }
    ],
    answers: ["A", "B", "D"],
    explanation: "L'examen microscopique (examen direct = bacilloscopie) est la méthode la plus rapide, la plus simple et la moins coûteuse pour établir le diagnostic de tuberculose pulmonaire chez les patients les plus contagieux (TPM+), mais aussi pour le suivi évolutif des patients sous traitement antibacillaire. Le frottis est confectionné à partir d'une parcelle muco-purulente du produit pathologique étalée sur une lame, séchée à l'air puis fixée à la chaleur. Coloration de Ziehl-Neelsen : fuchsine phéniquée, décoloration par l'acide et l'alcool, recolororation au bleu de méthylène → bacilles rouge-vif sur fond bleu. Coloration à l'auramine : bacilles vert-jaune brillant sur fond rouge sombre. Le résultat est quantitatif et correspond à des BAAR, et non pas seulement à M. tuberculosis. L'examen est peu sensible : il nécessite > 10^4 bacilles/mL de produit pathologique pour être positif ; l'examen de plusieurs échantillons améliore la sensibilité. La culture est plus sensible que l'examen direct.",
    trap: "L'ED quantitatif identifie des BAAR (pas seulement M. tuberculosis) et son seuil est > 10^4 bacilles/mL ; la culture est plus sensible que l'ED."
  },

  /* ===== tbk-19 : Culture du BK (choix multiples) ===== */
  {
    id: "tbk-19",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant la culture du bacille tuberculeux, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La culture est moins sensible que l'examen direct et n'est pas l'examen de référence pour le diagnostic de la tuberculose pulmonaire à microscopie négative (TPMO)." },
      { id: "B", text: "La culture est l'examen de référence pour le diagnostic de la TPMO ; elle est plus sensible que l'examen direct et utilise les mêmes prélèvements, ainsi que les biopsies d'organe." },
      { id: "C", text: "L'échantillon est prétraité par décontamination et centrifugation ; si une culture est positive, il faut toujours reconfirmer par un examen direct (+++)." },
      { id: "D", text: "Le milieu de Löwenstein-Jensen est un milieu solide enrichi en blanc d'œuf, incubé à 37 °C, dont le résultat est lisible en 4 à 6 semaines avec lecture visuelle régulière." },
      { id: "E", text: "Le milieu MGIT (Bactec) est un milieu liquide donnant un résultat en 10 à 15 jours en moyenne, avec surveillance continue automatisée ; la culture permet l'identification de l'espèce (différenciation BK/mycobactéries atypiques par l'aspect des colonies et les propriétés biochimiques)." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "La culture est l'examen de référence pour le diagnostic de la tuberculose pulmonaire à microscopie négative (TPMO) ; elle est plus sensible que l'examen direct et utilise les mêmes prélèvements ainsi que les biopsies d'organe. L'échantillon est prétraité par décontamination et centrifugation ; si une culture est positive, il faut toujours reconfirmer par un examen direct (+++). Le milieu de Löwenstein-Jensen est un milieu solide enrichi en blanc d'œuf, incubé à 37 °C, donnant un résultat en 4 à 6 semaines avec lecture visuelle régulière. Le milieu MGIT (Bactec) est un milieu liquide donnant un résultat en 10 à 15 jours en moyenne, avec surveillance continue automatisée. La culture permet l'identification de l'espèce : différenciation entre bacille tuberculeux et mycobactéries atypiques par l'aspect des colonies et les propriétés biochimiques. Les tests de sensibilité reposent sur la méthode des proportions : recherche de mutants résistants, comparaison de l'inoculum en présence et en absence d'antibiotique, avec des résultats tardifs en 2 à 3 mois (2 cultures).",
    trap: "Culture = examen de référence pour la TPMO (plus sensible que l'ED) ; toute culture positive doit être reconfirmée par un ED ; l'antibiogramme par la méthode des proportions est tardif (2 à 3 mois)."
  },

  /* ===== tbk-20 : GeneXpert et méthodes génétiques (choix multiples) ===== */
  {
    id: "tbk-20",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant la méthode GeneXpert (Xpert MTB/RIF) et les méthodes génétiques, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "GeneXpert est une technique d'hybridation moléculaire inverse sur bandelettes (LiPA) dont le résultat est rendu en 48 heures à partir d'une culture." },
      { id: "B", text: "GeneXpert est un test moléculaire utilisant la PCR en temps réel, détectant l'ADN du complexe Mycobacterium tuberculosis directement à partir d'échantillons cliniques, avec un résultat rapide en 2 heures ; il est plus sensible que l'examen direct." },
      { id: "C", text: "La sensibilité de GeneXpert pour M. tuberculosis est de 72,5 à 98,2 % et sa spécificité de 99,2 % ; il détecte les mutations conférant la résistance à la rifampicine (sensibilité 98 %, spécificité 99 %)." },
      { id: "D", text: "Ses 2 intérêts sont le diagnostic de la tuberculose et la recherche d'une résistance à la rifampicine ; il est indiqué en intention chez les patients suspects de tuberculose multirésistante (ex. anciens tuberculeux) ou de tuberculose chez les PVVIH, et en intention après la microscopie des expectorations si le frottis est négatif." },
      { id: "E", text: "Les méthodes génétiques ont pour avantages la rapidité et la recherche de la sensibilité aux antituberculeux ; deux techniques sont disponibles au Maroc : GeneXpert et LiPA (HAIN)." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "GeneXpert (Xpert MTB/RIF) est un test moléculaire utilisant la PCR en temps réel ; il détecte l'ADN du complexe Mycobacterium tuberculosis directement à partir d'échantillons cliniques, avec un résultat rapide en 2 heures, et il est plus sensible que l'examen direct. Sensibilité pour M. tuberculosis : 72,5 à 98,2 % ; spécificité : 99,2 %. Il détecte les mutations conférant la résistance à la rifampicine (sensibilité 98 %, spécificité 99 %). Ses 2 intérêts sont le diagnostic de la tuberculose et la recherche d'une résistance à la rifampicine. Indications dans la tuberculose pulmonaire : en intention chez les patients suspects de tuberculose multirésistante (ex. anciens tuberculeux) ou de tuberculose chez les patients vivant avec le VIH ; en intention après l'examen microscopique des expectorations si le frottis est négatif. Les méthodes génétiques apportent rapidité et recherche de sensibilité aux antituberculeux ; deux techniques sont disponibles au Maroc : GeneXpert et la LiPA (HAIN), technique d'hybridation moléculaire inverse sur bandelettes.",
    trap: "GeneXpert = PCR en temps réel (pas LiPA), résultat en 2 h directement sur échantillon clinique ; il recherche la résistance à la rifampicine (pas à l'isoniazide, qui relève de la LiPA)."
  },

  /* ===== tbk-21 : LiPA et test urinaire LAM (choix multiples) ===== */
  {
    id: "tbk-21",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant la LiPA (HAIN) et le test urinaire de lipo-arabino-mannane (LAM), quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La LiPA (HAIN) est indispensable pour la détection des résistances (LiPA 1re ligne : rifampicine et isoniazide ; LiPA 2e ligne : fluoroquinolones et molécules injectables) mais n'a pas de place dans le diagnostic de la tuberculose." },
      { id: "B", text: "La LiPA 1re ligne détecte la résistance aux fluoroquinolones et aux molécules injectables, et la LiPA 2e ligne la résistance à la rifampicine et à l'isoniazide." },
      { id: "C", text: "Le test urinaire LAM détecte le lipo-arabino-mannane, composant des parois de Mycobacterium tuberculosis (antigène urinaire), avec un résultat rapide en 25 minutes." },
      { id: "D", text: "Le LAM a une sensibilité de 37 % et une spécificité de 97 % ; sa sensibilité est faible chez les patients immunocompétents et plus élevée chez les patients immunodéprimés ; il est indiqué chez les patients vivant avec le VIH (PVVIH)." },
      { id: "E", text: "Le test LAM s'applique à la tuberculose pulmonaire et à la tuberculose extra-pulmonaire." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "La LiPA (HAIN) n'a pas de place dans le diagnostic de la tuberculose, mais elle est indispensable pour la détection des résistances : LiPA 1re ligne pour la résistance à la rifampicine (R) et à l'isoniazide (H) ; LiPA 2e ligne pour la résistance aux fluoroquinolones (FQ) et aux molécules injectables. Le test urinaire de lipo-arabino-mannane (LAM) est un test antigénique qui détecte le LAM, composant des parois de Mycobacterium tuberculosis : il s'applique à la tuberculose pulmonaire et extra-pulmonaire, avec un résultat rapide en 25 minutes. Sa sensibilité est de 37 % et sa spécificité de 97 % ; la sensibilité est faible chez les patients immunocompétents et plus élevée chez les patients immunodéprimés. Indication : patients vivant avec le VIH (PVVIH).",
    trap: "LiPA 1re ligne = R + H ; LiPA 2e ligne = FQ + injectables (ne pas inverser). LAM : sensibilité 37 % seulement, spécificité 97 %, indiqué chez les PVVIH, avec une meilleure sensibilité chez les immunodéprimés."
  },

  /* ===== tbk-22 : Histologie (choix unique) ===== */
  {
    id: "tbk-22",
    courseId: "tuberculose",
    type: "single",
    question: "Concernant l'histologie dans le diagnostic de la tuberculose, laquelle des propositions suivantes est exacte ?",
    options: [
      { id: "A", text: "Les fragments de biopsie destinés à l'anatomopathologie sont mis dans l'eau distillée et ceux destinés à la culture dans du formol." },
      { id: "B", text: "Les fragments de biopsie doivent être envoyés uniquement en culture ; l'examen anatomopathologique n'a aucun intérêt." },
      { id: "C", text: "L'histologie a peu d'intérêt dans le diagnostic des tuberculoses extra-pulmonaires." },
      { id: "D", text: "L'histologie a un grand intérêt dans le diagnostic de la tuberculose extra-pulmonaire (+++) : les lésions spécifiques sont des granulomes épithélioïdes et giganto-cellulaires avec nécrose caséeuse ; les fragments de biopsie sont envoyés à la fois en anatomopathologie (formol) et en culture (eau distillée ou sérum salé)." },
      { id: "E", text: "Les granulomes tuberculeux sont dépourvus de nécrose caséeuse et ne comportent pas de cellules géantes." }
    ],
    answers: ["D"],
    explanation: "L'histologie a un grand intérêt dans le diagnostic de la tuberculose extra-pulmonaire (+++). Les lésions histologiques spécifiques sont des granulomes épithélioïdes et giganto-cellulaires avec nécrose caséeuse. Les fragments de biopsie doivent être envoyés à la fois pour l'étude anatomopathologique (fragments mis dans du formol) et pour la culture (fragments mis dans de l'eau distillée ou du sérum salé).",
    trap: "Ne pas inverser les milieux de transport : formol pour l'anatomopathologie, eau distillée ou sérum salé pour la culture ; les deux examens sont réalisés."
  },

  /* ===== tbk-23 : Tuberculose infection et PIT (choix multiples) ===== */
  {
    id: "tbk-23",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant la tuberculose infection et la primo-infection tuberculeuse (PIT), quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La tuberculose infection correspond aux manifestations secondaires liées à la réactivation des BK quiescents ; elle est toujours symptomatique." },
      { id: "B", text: "La PIT patente constitue 90 % des primo-infections tuberculeuses." },
      { id: "C", text: "La PIT latente est la forme la plus fréquente (90 %) : elle est asymptomatique, marquée par le virage tuberculinique, et justifie le dépistage des personnes à risque." },
      { id: "D", text: "La tuberculose infection regroupe l'ensemble des manifestations liées au premier contact avec le BK : la primo-infection tuberculeuse (PIT), dont il existe 2 types, latente et patente." },
      { id: "E", text: "La PIT patente est la forme symptomatique (subaiguë ou aiguë), avec phénomènes de type allergique, pleurésie et formes sévères." }
    ],
    answers: ["C", "D", "E"],
    explanation: "La tuberculose infection regroupe l'ensemble des manifestations liées au premier contact avec le BK : la primo-infection tuberculeuse (PIT). On distingue 2 types : la PIT latente, forme la plus fréquente (90 %), asymptomatique, marquée par le virage tuberculinique, qui justifie le dépistage des personnes à risque ; et la PIT patente, forme symptomatique (subaiguë ou aiguë), avec des phénomènes de type allergique, une pleurésie et des formes sévères.",
    trap: "PIT latente = forme la plus fréquente (90 %), asymptomatique, avec virage tuberculinique ; PIT patente = forme symptomatique (subaiguë ou aiguë)."
  },

  /* ===== tbk-24 : Tuberculoses pulmonaires aiguës (choix multiples) ===== */
  {
    id: "tbk-24",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant les tuberculoses pulmonaires aiguës, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Ce sont des formes fréquentes et de pronostic bénin, ne nécessitant pas de traitement urgent." },
      { id: "B", text: "Ce sont des formes rares et graves ; elles comprennent 3 entités : les miliaires tuberculeuses aiguës (+++), la pneumonie caséeuse et la broncho-pneumonie." },
      { id: "C", text: "Le début est brutal, avec une symptomatologie bruyante (insuffisance respiratoire aiguë) : ce sont des urgences médicales diagnostiques et thérapeutiques." },
      { id: "D", text: "Le pronostic est sévère en l'absence de traitement précoce." },
      { id: "E", text: "Elles correspondent à la forme la plus « classique » et la plus contagieuse de la tuberculose maladie, en dehors de la primo-infection." }
    ],
    answers: ["B", "C", "D"],
    explanation: "Les tuberculoses pulmonaires aiguës sont des formes rares et graves. Elles comprennent 3 entités : les miliaires tuberculeuses aiguës (+++), la pneumonie caséeuse et la broncho-pneumonie. Le début est brutal, avec une symptomatologie bruyante (insuffisance respiratoire aiguë) : ce sont des urgences médicales diagnostiques et thérapeutiques, et le pronostic est sévère en l'absence de traitement précoce. À ne pas confondre avec la tuberculose pulmonaire commune, forme la plus « classique » et la plus contagieuse de la tuberculose maladie, en dehors de la primo-infection et des formes aiguës.",
    trap: "Tuberculoses pulmonaires aiguës = formes rares et graves (miliaires +++, pneumonie caséeuse, broncho-pneumonie), urgences médicales ; ne pas les confondre avec la TPC, forme classique et très bacillifère."
  },

  /* ===== tbk-25 : Tuberculose pulmonaire commune (choix multiples) ===== */
  {
    id: "tbk-25",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant la tuberculose pulmonaire commune (TPC), quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La TPC est une atteinte parenchymateuse pulmonaire d'origine tuberculeuse survenant en dehors de la primo-infection et des formes aiguës." },
      { id: "B", text: "Elle est caractérisée par des lésions pauci-bacillaires et une faible contagiosité." },
      { id: "C", text: "C'est la forme la plus « classique » de la tuberculose maladie et la plus contagieuse (très bacillifère) : la caverne contient une grande quantité de BK, à l'origine d'un essaimage bronchogène." },
      { id: "D", text: "Elle complique dans la majorité des cas une tuberculose extra-pulmonaire." },
      { id: "E", text: "Elle est très bacillifère, ce qui explique la positivité fréquente de l'examen direct des expectorations." }
    ],
    answers: ["A", "C", "E"],
    explanation: "La tuberculose pulmonaire commune est une atteinte parenchymateuse pulmonaire d'origine tuberculeuse survenant en dehors de la primo-infection et des formes aiguës. C'est la forme la plus « classique » de la tuberculose maladie et la plus contagieuse : elle est très bacillifère, la caverne contenant une grande quantité de BK, à l'origine d'un essaimage bronchogène, ce qui explique la positivité fréquente de l'examen direct des expectorations. Elle n'est donc ni pauci-bacillaire, ni secondaire à une tuberculose extra-pulmonaire.",
    trap: "TPC = forme la plus classique et la plus contagieuse (très bacillifère) ; à l'opposé des TEP, qui sont volontiers pauci-bacillaires."
  },

  /* ===== tbk-26 : Pleurésie tuberculeuse (choix multiples) ===== */
  {
    id: "tbk-26",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant la pleurésie tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "C'est la 2e localisation de la tuberculose après le poumon ; elle est secondaire à l'effraction d'un foyer parenchymateux sous-pleural souvent infra-radiologique." },
      { id: "B", text: "Elle est souvent unilatérale (98,5 %, avec 56 % à droite) ; le liquide est clair jaune citrin, exsudatif et lymphocytaire." },
      { id: "C", text: "L'examen direct est rarement positif, la culture est positive dans 30 à 50 % des cas, l'histologie montre un GEGC dans 50 à 97 % des cas, et le dosage de l'ADA présente un intérêt." },
      { id: "D", text: "L'examen direct du liquide pleural est presque toujours positif." },
      { id: "E", text: "Le liquide pleural est typiquement purulent, hémorragique, à prédominance polynucléaire neutrophile." }
    ],
    answers: ["A", "B", "C"],
    explanation: "La pleurésie tuberculeuse est la 2e localisation de la tuberculose après le poumon. Elle est secondaire à l'effraction d'un foyer parenchymateux sous-pleural souvent infra-radiologique. Elle est souvent unilatérale : 98,5 % (56 % à droite). Le liquide est clair (jaune citrin), exsudatif et lymphocytaire. L'examen direct est rarement positif ; la culture est positive dans 30 à 50 % des cas ; l'histologie montre un GEGC dans 50 à 97 % des cas ; le dosage de l'adénosine désaminase (ADA) présente un intérêt.",
    trap: "Pleurésie tuberculeuse = liquide clair jaune citrin, lymphocytaire, exsudatif ; examen direct rarement positif, culture positive dans 30 à 50 % seulement ; GEGC à l'histologie dans 50 à 97 % des cas."
  },

  /* ===== tbk-27 : TEP et tuberculose ganglionnaire (choix multiples) ===== */
  {
    id: "tbk-27",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant les tuberculoses extra-pulmonaires (TEP), en particulier la tuberculose ganglionnaire, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Les TEP sont moins fréquentes que la tuberculose pulmonaire, isolées dans 30 % des cas ; elles sont pauci-bacillaires (examen direct souvent négatif) et leur diagnostic est souvent histologique." },
      { id: "B", text: "La tuberculose ganglionnaire touche surtout les ganglions médiastinaux et n'est jamais due à Mycobacterium bovis." },
      { id: "C", text: "La tuberculose ganglionnaire est une forme fréquente des TEP, souvent cervicale, parfois due à M. bovis ; la confirmation bactériologique repose sur l'examen direct et la culture du pus ganglionnaire, et parfois sur la culture d'un fragment biopsique." },
      { id: "D", text: "Les TEP sont fortement bacillifères, avec un examen direct le plus souvent positif." },
      { id: "E", text: "Les TEP peuvent toucher tous les autres organes : os, péricarde, péritoine, appareil génito-urinaire, méninges, peau…" }
    ],
    answers: ["A", "C", "E"],
    explanation: "Les tuberculoses extra-pulmonaires sont moins fréquentes que la tuberculose pulmonaire ; elles sont isolées dans 30 % des cas. Elles sont pauci-bacillaires (examen direct souvent négatif) et leur diagnostic est souvent histologique. La tuberculose ganglionnaire est une forme fréquente des TEP ; elle est souvent cervicale et parfois due à Mycobacterium bovis. La confirmation bactériologique repose sur l'examen direct et la culture du pus ganglionnaire, et parfois sur la culture d'un fragment biopsique. Les TEP peuvent toucher tous les autres organes : os, péricarde, péritoine, appareil génito-urinaire, méninges, peau…",
    trap: "TEP = pauci-bacillaires (ED souvent négatif), souvent de diagnostic histologique ; TB ganglionnaire souvent cervicale, parfois due à M. bovis (pas médiastinale exclusive ni M. tuberculosis exclusif)."
  },

  /* ===== tbk-28 : Co-infection tuberculose-VIH (choix multiples) ===== */
  {
    id: "tbk-28",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant la co-infection tuberculose-VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La co-infection tuberculose-VIH est rare, concernant moins de 5 % des PVVIH." },
      { id: "B", text: "Elle est fréquente : 30 % des PVVIH+." },
      { id: "C", text: "Au stade avancé d'immunodépression, le tableau clinique et radiologique reste identique à celui des sujets VIH−, avec prédominance des formes pulmonaires typiques." },
      { id: "D", text: "Au stade précoce, le tableau est similaire aux sujets VIH− ; au stade avancé d'immunodépression, on observe des tableaux atypiques avec fréquence des TEP, des images et localisations radiologiques atypiques et une AEG importante." },
      { id: "E", text: "On note des effets secondaires fréquents des médicaments, des interactions entre antibacillaires et trithérapie antirétrovirale, une fréquence des résistances et une prophylaxie systématique (TPT)." }
    ],
    answers: ["B", "D", "E"],
    explanation: "La co-infection tuberculose-VIH est fréquente : 30 % des PVVIH+. Au stade précoce, le tableau est similaire à celui des sujets VIH−. Au stade avancé d'immunodépression, on observe des tableaux atypiques avec fréquence des TEP, des images et localisations radiologiques atypiques et une AEG importante. On note également des effets secondaires fréquents des médicaments, des interactions entre les médicaments des 2 affections (antibacillaires et trithérapie antirétrovirale), une fréquence des résistances et une prophylaxie systématique (TPT).",
    trap: "Co-infection TB-VIH = 30 % des PVVIH+ ; au stade avancé, tableaux atypiques avec TEP et localisations atypiques (et non un tableau superposable aux sujets VIH−)."
  },

  /* ===== tbk-29 : Tuberculose, silicose et cancer bronchique (choix multiples) ===== */
  {
    id: "tbk-29",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant la tuberculose associée à la silicose ou au cancer bronchique, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La tuberculose n'est pas favorisée par la silicose, qui protège contre l'infection tuberculeuse." },
      { id: "B", text: "La tuberculose est une complication fréquente des pneumoconioses, en particulier la silicose ; le diagnostic est difficile car les signes cliniques et radiologiques peuvent être attribuables à la pneumoconiose ou à la tuberculose." },
      { id: "C", text: "La tuberculose peut revêtir le masque d'un cancer bronchique (forme pseudotumorale) ou s'y associer." },
      { id: "D", text: "Un cancer broncho-pulmonaire peut se développer sur des cicatrices de tuberculose, et chez les cancéreux la tuberculose est plus fréquente que dans la population générale." },
      { id: "E", text: "Chez un patient silicotique, le diagnostic de tuberculose est facile car les lésions radiologiques sont spécifiques et ne posent aucun problème de confusion avec la pneumoconiose." }
    ],
    answers: ["B", "C", "D"],
    explanation: "La tuberculose est une complication fréquente des pneumoconioses, en particulier la silicose. Le diagnostic est difficile car les signes cliniques et radiologiques peuvent être attribuables à la pneumoconiose ou à la tuberculose. La tuberculose peut revêtir le masque d'un cancer bronchique ou s'y associer. Un cancer broncho-pulmonaire peut se développer sur des cicatrices de tuberculose, et chez les cancéreux la tuberculose est plus fréquente que dans la population générale.",
    trap: "La silicose favorise la tuberculose (pas l'inverse) et rend son diagnostic difficile ; la tuberculose peut mimer un cancer bronchique et le cancer se développe volontiers sur cicatrices de tuberculose."
  },

  /* ===== tbk-30 : Tuberculome, séquelles et conclusion (choix multiples) ===== */
  {
    id: "tbk-30",
    courseId: "tuberculose",
    type: "multiple",
    question: "Concernant le tuberculome, les séquelles de tuberculose et la conclusion générale, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le tuberculome est une lésion encapsulée fibro-caséeuse circonscrite, à BK négatifs, très peu évolutive, répondant mal au traitement ; le doute diagnostique (ex. cancer du poumon) conduit souvent à la chirurgie." },
      { id: "B", text: "Les séquelles de tuberculose pleuro-pulmonaire comprennent : nodules calcifiés, lésions fibreuses rétractiles (poumon détruit), dilatations des bronches (bronchectasie), aspergillome (greffe d'Aspergillus dans une cavité résiduelle) et pachypleurite (pleurésie tuberculeuse)." },
      { id: "C", text: "Le tuberculome est une lésion riche en BK, très évolutive, qui répond bien au traitement médical et ne nécessite jamais de chirurgie." },
      { id: "D", text: "La tuberculose est une maladie infectieuse très contagieuse à transmission interhumaine aérienne : au 1er contact avec le BK (primo-infection tuberculeuse), la latence correspond à l'infection tuberculeuse latente (ITL), et le passage de l'ITL à la tuberculose maladie est possible à tout moment, principalement dans les 2 ans suivant la primo-infection, surtout aux âges extrêmes et en cas d'immunodépression." },
      { id: "E", text: "Le poumon est la principale localisation de la maladie ; le diagnostic de certitude repose sur la mise en évidence du BK sur des prélèvements multiples ; la prise en charge se fait dans les centres de diagnostic et de traitement (CDTMR), avec maladie à déclaration obligatoire et recherche des sujets contacts (PNLAT) ; la vaccination par le BCG est recommandée (+++)." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Le tuberculome est une lésion encapsulée fibro-caséeuse circonscrite, à BK négatifs, très peu évolutive, répondant mal au traitement ; le doute diagnostique (notamment avec un cancer du poumon) conduit souvent à la chirurgie. Les séquelles de tuberculose pleuro-pulmonaire sont : nodules calcifiés, lésions fibreuses rétractiles (poumon détruit), dilatations des bronches (bronchectasie), aspergillome (greffe d'Aspergillus dans une cavité résiduelle) et pachypleurite (pleurésie tuberculeuse). En conclusion : maladie infectieuse très contagieuse à transmission interhumaine aérienne ; au 1er contact avec le BK (primo-infection tuberculeuse), la latence correspond à l'infection tuberculeuse latente (ITL) ; le passage de l'ITL à la tuberculose maladie est possible à tout moment, principalement dans les 2 ans suivant la primo-infection, aux âges extrêmes et en cas d'immunodépression ; le poumon est la principale localisation ; le diagnostic de certitude repose sur la mise en évidence du BK sur des prélèvements multiples ; la prise en charge se fait dans les CDTMR ; la maladie est à déclaration obligatoire ; le programme national de lutte antituberculeuse (PNLAT) recherche et dépiste les sujets contacts ; la vaccination par le BCG est recommandée (+++).",
    trap: "Tuberculome = lésion fibro-caséeuse encapsulée, BK négatifs, peu évolutive, répondant mal au traitement (souvent chirurgicale pour doute diagnostique) ; ne pas la confondre avec une caverne bacillifère."
  },

  /* ===== tin-01 : Définition de la PIT (choix unique) ===== */
  {
    id: "tin-01",
    courseId: "tuberculose-infection",
    type: "single",
    question: "Parmi les propositions suivantes concernant la définition de la primo-infection tuberculeuse (PIT), laquelle est exacte ?",
    options: [
      { id: "A", text: "La PIT correspond à la réactivation endogène de BK quiescents survenant après une baisse de l'immunité." },
      { id: "B", text: "La PIT se limite à la présence asymptomatique de BK quiescents chez un sujet déjà anciennement infecté." },
      { id: "C", text: "La PIT est l'ensemble des manifestations cliniques, biologiques (immunologiques) et radiologiques qui accompagnent la 1re pénétration du BK (Mycobacterium tuberculosis) dans un organisme jusque-là indemne, jamais infecté auparavant." },
      { id: "D", text: "La PIT ne comporte jamais de manifestations radiologiques." },
      { id: "E", text: "La PIT est l'ensemble des manifestations liées à l'inoculation du BCG." }
    ],
    answers: ["C"],
    explanation: "La tuberculose infection ou primo-infection tuberculeuse (PIT) est l'ensemble des manifestations cliniques, biologiques (immunologiques) et radiologiques qui accompagnent la 1re pénétration du mycobactérium tuberculosis (BK) dans un organisme jusque-là indemne (jamais infecté auparavant). La réactivation des BK quiescents correspond à la tuberculose maladie post-primaire, et le BCG constitue une PIT artificielle (moyen de prévention).",
    trap: "PIT = 1er contact avec le BK chez un organisme jamais infecté, avec manifestations cliniques, immunologiques et radiologiques ; ne pas la confondre avec la réactivation endogène (tuberculose maladie post-primaire)."
  },

  /* ===== tin-02 : Intérêts de la tuberculose infection (choix multiples) ===== */
  {
    id: "tin-02",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant les intérêts de la tuberculose infection, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La PIT ne doit jamais être traitée, car elle guérit toujours spontanément sans risque de tuberculose maladie." },
      { id: "B", text: "La tuberculose est une maladie infectieuse à transmission interhumaine due à Mycobacterium tuberculosis ; c'est un problème de santé publique dans le monde et au Maroc (pays endémique)." },
      { id: "C", text: "C'est une maladie à déclaration obligatoire (++)." },
      { id: "D", text: "Le traitement de toute PIT évite le développement d'une tuberculose maladie (TP ou TEP)." },
      { id: "E", text: "Le BCG constitue une PIT artificielle et représente un moyen de prévention (+++)." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "La tuberculose est une maladie infectieuse à transmission interhumaine due à Mycobacterium tuberculosis ; c'est un problème de santé publique dans le monde et au Maroc, pays endémique. C'est une maladie à déclaration obligatoire (++). Sur le plan thérapeutique, le traitement de toute PIT évite le développement d'une tuberculose maladie (TP ou TEP). Sur le plan préventif, le BCG (+++) constitue une PIT artificielle.",
    trap: "Le traitement d'une PIT est utile : il évite l'évolution vers une tuberculose maladie (TP ou TEP) ; le BCG = PIT artificielle (+++)."
  },

  /* ===== tin-03 : Histoire naturelle de la tuberculose infection (choix multiples) ===== */
  {
    id: "tin-03",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant l'histoire naturelle de la tuberculose infection, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La protection conférée par l'immunité cellulaire est absolue : aucune réactivation des BK quiescents ni tuberculose maladie post-primaire n'est possible." },
      { id: "B", text: "Après la pénétration du BK chez un sujet indemne, la multiplication in situ dure 15 à 20 jours et aboutit au chancre d'inoculation (alvéolite exsudative inflammatoire non spécifique)." },
      { id: "C", text: "Le BK est phagocyté par les macrophages qui ne peuvent pas le détruire, puis migre vers le ganglion satellite et par voie hématogène (localisation secondaire) ; le complexe primaire associe chancre d'inoculation et ADP satellite." },
      { id: "D", text: "Après une phase anté-allergique de 6 à 8 semaines, la réaction immunitaire cellulaire arrête la diffusion bacillaire avec formation d'un follicule tuberculeux (GEGC avec nécrose caséeuse), siège de l'allergie tuberculinique." },
      { id: "E", text: "10 % des primo-infections sont patentes (tuberculose maladie primaire) et 90 % restent latentes (BK quiescents = ITL) ; la réactivation des BK quiescents est à l'origine d'une tuberculose maladie post-primaire." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "Après pénétration du BK chez un sujet indemne, il n'y a pas de réaction tissulaire immédiate ; la multiplication in situ dure 15 à 20 jours et aboutit au chancre d'inoculation (alvéolite exsudative inflammatoire non spécifique). Le BK, phagocyté par les macrophages qui ne peuvent pas le détruire, migre vers le ganglion satellite puis par voie hématogène (localisation secondaire) : le complexe primaire associe chancre d'inoculation et ADP satellite. Après une phase anté-allergique de 6 à 8 semaines, la réaction immunitaire cellulaire arrête la diffusion bacillaire avec formation d'un follicule tuberculeux (GEGC avec nécrose caséeuse), siège de l'allergie tuberculinique. La protection n'est pas absolue : 10 % des primo-infections sont patentes (tuberculose maladie primaire) et 90 % restent latentes (BK quiescents = ITL) ; la réactivation des BK quiescents est à l'origine d'une tuberculose maladie post-primaire.",
    trap: "10 % des primo-infections sont patentes et 90 % restent latentes (BK quiescents) ; la protection n'est pas absolue, une réactivation reste possible."
  },

  /* ===== tin-04 : IDR à la tuberculine et ITL (choix multiples) ===== */
  {
    id: "tin-04",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant l'IDR à la tuberculine dans le diagnostic de l'ITL (contexte national), quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "C'est le principal moyen de diagnostic de l'ITL dans le contexte national (+++)." },
      { id: "B", text: "Une IDR > 5 mm suffit à affirmer l'ITL, même en cas de vaccination par le BCG." },
      { id: "C", text: "Elle ne permet pas de distinguer entre ITL, tuberculose maladie, infection à mycobactéries atypiques et vaccination antérieure par le BCG." },
      { id: "D", text: "L'IDR est considérée positive si > 10 mm en l'absence de vaccination antérieure par le BCG, ou > 15 mm en cas de vaccination." },
      { id: "E", text: "Une augmentation de plus de 10 mm entre deux IDR à 3 mois d'intervalle correspond à un virage tuberculinique." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "L'IDR à la tuberculine (+++) est le principal moyen de diagnostic de l'ITL dans le contexte national. Elle ne permet pas de distinguer entre ITL, tuberculose maladie, infection à mycobactéries atypiques ou vaccination BCG. Elle est retenue positive si IDR > 10 mm en l'absence de vaccination antérieure par le BCG, ou IDR > 15 mm en cas de vaccination ; une augmentation de plus de 10 mm entre deux IDR à 3 mois d'intervalle correspond à un virage tuberculinique. Le test de libération de l'interféron gamma (INFγ) est indiqué si l'IDRt est négative ou impossible à réaliser ; il est sensible et spécifique du complexe MT et oriente vers une ITL récente.",
    trap: "Seuils : IDR > 10 mm sans BCG, > 15 mm si vaccination, virage = augmentation > 10 mm entre deux IDR à 3 mois ; l'IDR ne distingue pas ITL, TB maladie, mycobactéries atypiques ou BCG."
  },

  /* ===== tin-05 : IGRA dans l'ITL (choix multiples) ===== */
  {
    id: "tin-05",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant le test de libération de l'interféron gamma (IGRA) dans la stratégie diagnostique de l'ITL, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "C'est un test sanguin in vitro, positif en cas d'infection tuberculeuse." },
      { id: "B", text: "Il est indiqué si l'IDRt est négative ou impossible à réaliser." },
      { id: "C", text: "Il est sensible et spécifique du complexe M. tuberculosis et oriente vers une ITL récente." },
      { id: "D", text: "Il remplace systématiquement l'IDR en première intention dans le contexte national." },
      { id: "E", text: "Comme l'IDR, il permet de distinguer une ITL d'une tuberculose maladie active." }
    ],
    answers: ["A", "B", "C"],
    explanation: "Le test de libération de l'interféron gamma (IGRA) est un test sanguin in vitro, positif en cas d'infection tuberculeuse. Il est indiqué si l'IDRt est négative ou impossible à réaliser ; il est sensible et spécifique du complexe M. tuberculosis et oriente vers une ITL récente. L'IDR reste le principal moyen de diagnostic de l'ITL dans le contexte national.",
    trap: "IGRA indiqué si l'IDRt est négative ou impossible à réaliser ; l'IDR demeure le principal moyen de diagnostic de l'ITL dans le contexte national."
  },

  /* ===== tin-06 : Démarche diagnostique de l'ITL (choix multiples) ===== */
  {
    id: "tin-06",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant la démarche diagnostique de l'ITL (directives du PNLAT), quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Avant de retenir le diagnostic d'ITL par IDRt ou IGRA, il faut toujours éliminer une tuberculose maladie active (clinique + radiographie thoracique)." },
      { id: "B", text: "Chez les groupes à risque (en dehors des PVVIH et des enfants contacts < 5 ans), en l'absence de symptômes, on réalise IDRt ou IGRA ; s'ils sont positifs, on réalise une radiographie thoracique." },
      { id: "C", text: "En cas de symptômes, il faut commencer par traiter une ITL sans rechercher de tuberculose maladie ni d'autre pathologie." },
      { id: "D", text: "Si la radiographie thoracique est sans anomalie chez un sujet avec IDRt/IGRA positifs, le diagnostic d'ITL est retenu et un TPT est proposé." },
      { id: "E", text: "En cas de symptômes, il faut d'abord rechercher une tuberculose maladie ou une autre pathologie." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Avant de retenir le diagnostic d'ITL par IDRt ou IGRA, il faut toujours éliminer une tuberculose maladie active (clinique + radiographie thoracique). Chez les groupes à risque (en dehors des PVVIH et des enfants contacts < 5 ans), en l'absence de symptômes, on réalise IDRt ou IGRA ; s'ils sont positifs, on réalise une radiographie thoracique : en cas d'anomalies radiologiques, on recherche une tuberculose maladie ; en l'absence d'anomalie, le diagnostic d'ITL est retenu et un TPT est proposé. En cas de symptômes, il faut d'abord rechercher une tuberculose maladie ou une autre pathologie.",
    trap: "La radiographie thoracique et la clinique sont indispensables avant de conclure à une ITL et de débuter le TPT ; toute symptomatologie fait d'abord rechercher une tuberculose maladie."
  },

  /* ===== tin-07 : Groupes à risque ciblés par le TPT (choix multiples) ===== */
  {
    id: "tin-07",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant les groupes à risque ciblés par le traitement préventif de la tuberculose (TPT) selon les directives du PNLAT, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Sujets contacts (quel que soit l'âge) : contact domestique étroit de patients atteints de tuberculose respiratoire bactériologiquement confirmée (TPM+)." },
      { id: "B", text: "Personnes vivant avec le VIH, patients souffrant de silicose, patients hémodialysés." },
      { id: "C", text: "Patients candidats à un traitement par anti-TNF ou toute autre biothérapie déprimant l'immunité vis-à-vis de la TB ; patients se préparant à une greffe d'organe ou hématologique (cellules souches sanguines)." },
      { id: "D", text: "Les sujets contacts ne sont concernés par le TPT que s'ils ont plus de 15 ans." },
      { id: "E", text: "En dehors des PVVIH et des enfants contacts < 5 ans, le dépistage de l'ITL est systématique par IDRt ou IGRA chez les autres groupes (+++) avant de démarrer le TPT." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Les groupes à risque ciblés par le TPT sont : les sujets contacts (quel que soit l'âge) ayant un contact domestique étroit avec un patient atteint de tuberculose respiratoire bactériologiquement confirmée (TPM+) ; les personnes vivant avec le VIH ; les patients souffrant de silicose ; les patients candidats à un traitement par anti-TNF ou toute autre biothérapie déprimant l'immunité vis-à-vis de la TB ; les patients hémodialysés ; les patients se préparant à une greffe d'organe ou hématologique (cellules souches sanguines). En dehors des PVVIH et des enfants contacts < 5 ans, le dépistage de l'ITL est systématique par IDRt ou IGRA chez les autres groupes (+++) avant de démarrer un TPT.",
    trap: "Sujets contacts = quel que soit l'âge (contact domestique étroit d'un TPM+) ; en dehors des PVVIH et des enfants contacts < 5 ans, IDRt ou IGRA sont systématiques chez les autres groupes à risque avant le TPT."
  },

  /* ===== tin-08 : Allergie tuberculinique (choix multiples) ===== */
  {
    id: "tin-08",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant l'allergie tuberculinique, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "C'est une hypersensibilité tuberculinique qui apparaît après une phase de latence dite période anté-allergique de 6 à 8 semaines après le contact infectant." },
      { id: "B", text: "Elle est spécifique : elle n'apparaît que pour des antigènes spécifiques (BK vivant, tué ou extraits de BK ± purifiés)." },
      { id: "C", text: "Elle est retardée : elle n'apparaît qu'après une certaine durée (5 à 6 h) et atteint son maximum en 24 à 48 h." },
      { id: "D", text: "Elle est à médiation cellulaire." },
      { id: "E", text: "Elle est à médiation humorale et peut être transmise par le sérum." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "L'allergie tuberculinique est une hypersensibilité tuberculinique qui apparaît après une phase de latence dite « période anté-allergique » de 6 à 8 semaines après le contact infectant. Elle est spécifique (elle n'apparaît que pour des antigènes spécifiques : BK vivant, tué ou extraits de BK ± purifiés), retardée (elle n'apparaît qu'après une certaine durée, 5 à 6 h, et atteint son maximum en 24 à 48 h) et à médiation cellulaire (elle ne peut pas être transmise par le sérum).",
    trap: "Allergie tuberculinique = spécifique, retardée (5–6 h, maximum 24–48 h) et à médiation cellulaire (non transmissible par le sérum) ; elle apparaît après 6 à 8 semaines."
  },

  /* ===== tin-09 : Risque de passage ITL → tuberculose maladie (choix multiples) ===== */
  {
    id: "tin-09",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant le risque de passage de l'ITL à une tuberculose maladie, quelles estimations sont exactes ?",
    options: [
      { id: "A", text: "Enfant < 1 an contact : 1,5 à 4 % ; patients traités par anti-TNF : 30 à 40 %." },
      { id: "B", text: "Adulte sain infecté : 5 à 10 %." },
      { id: "C", text: "Enfant < 1 an contact : 30 à 40 % ; enfant de 1–2 ans contact : 10 à 20 %." },
      { id: "D", text: "Sujets VIH : 50 à 110 % ; transplantés : 20 à 74 %." },
      { id: "E", text: "Hémodialysés : 10 à 25 % ; patients traités par anti-TNF : 1,5 à 4 %." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "Le risque de passer de l'ITL à une tuberculose maladie est estimé à : adulte sain infecté 5 à 10 % ; enfant < 1 an contact 30 à 40 % ; enfant de 1–2 ans contact 10 à 20 % ; sujets VIH 50 à 110 % ; transplantés 20 à 74 % ; hémodialysés 10 à 25 % ; patients traités par anti-TNF 1,5 à 4 %. La chimioprophylaxie a pour but d'éviter le passage de la tuberculose infection ou tuberculose latente à la tuberculose maladie.",
    trap: "Risque maximal chez le nourrisson contact (< 1 an : 30 à 40 %) et chez le VIH (50 à 110 %) ; anti-TNF : 1,5 à 4 % (ne pas inverser avec l'enfant < 1 an)."
  },

  /* ===== tin-10 : But de la chimioprophylaxie (choix unique) ===== */
  {
    id: "tin-10",
    courseId: "tuberculose-infection",
    type: "single",
    question: "Parmi les propositions suivantes concernant la chimioprophylaxie, laquelle est exacte ?",
    options: [
      { id: "A", text: "La chimioprophylaxie remplace la vaccination par le BCG chez le nouveau-né." },
      { id: "B", text: "Elle consiste à stériliser les cavernes tuberculeuses d'un patient bacillifère." },
      { id: "C", text: "Son but est de traiter les complications tardives de la primo-infection tuberculeuse." },
      { id: "D", text: "Elle est réservée aux patients ayant déjà développé une tuberculose maladie." },
      { id: "E", text: "Elle a pour but d'éviter le passage de la tuberculose infection ou tuberculose latente à la tuberculose maladie." }
    ],
    answers: ["E"],
    explanation: "La chimioprophylaxie a pour but d'éviter le passage de la tuberculose infection ou tuberculose latente à la tuberculose maladie. Elle ne remplace pas la vaccination par le BCG, ne consiste pas à stériliser les cavernes d'un patient bacillifère et ne traite pas les complications tardives de la PIT.",
    trap: "Chimioprophylaxie = prévention du passage ITL → tuberculose maladie ; elle ne remplace pas le BCG."
  },

  /* ===== tin-11 : Infection tuberculeuse latente — définition (choix unique) ===== */
  {
    id: "tin-11",
    courseId: "tuberculose-infection",
    type: "single",
    question: "Concernant l'infection tuberculeuse latente (ITL), laquelle des propositions suivantes est exacte ?",
    options: [
      { id: "A", text: "L'ITL correspond à la présence de BK à l'état quiescent dans l'organisme, sans aucune manifestation clinique ni radiologique de la maladie." },
      { id: "B", text: "L'ITL est la forme la plus rare de l'infection tuberculeuse (10 % des cas)." },
      { id: "C", text: "L'ITL s'accompagne toujours de signes cliniques et radiologiques." },
      { id: "D", text: "Dans l'ITL, le BK est totalement éliminé et le test tuberculinique reste négatif." },
      { id: "E", text: "L'ITL est définie par la présence de BK en multiplication active dans une caverne." }
    ],
    answers: ["A"],
    explanation: "L'ITL correspond à la présence de bacilles tuberculeux à l'état quiescent à l'intérieur de l'organisme, sans aucune manifestation clinique ni radiologique de la maladie. C'est la forme la plus fréquente (90 % des cas) ; sa seule expression est le virage du test tuberculinique (allergie tuberculinique dans les semaines qui suivent le contact infectant) ou des tests IGRA. Devant une ITL, la notion de contage impose de dépister le contaminateur (un proche ou un parent le plus souvent).",
    trap: "ITL = 90 % des cas (forme la plus fréquente), BK quiescents, aucune manifestation clinique ni radiologique ; seule expression = virage tuberculinique ou IGRA."
  },

  /* ===== tin-12 : ITL — fréquence, expression, contage (choix multiples) ===== */
  {
    id: "tin-12",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant l'infection tuberculeuse latente (ITL), quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "C'est la forme la plus fréquente de la tuberculose infection (90 % des cas)." },
      { id: "B", text: "L'ITL est toujours symptomatique, avec fièvre et AEG." },
      { id: "C", text: "Devant une ITL, la notion de contage impose de dépister le contaminateur (un proche ou un parent le plus souvent)." },
      { id: "D", text: "Sa seule expression est le virage du test tuberculinique (allergie tuberculinique dans les semaines qui suivent le contact infectant) ou des tests IGRA." },
      { id: "E", text: "L'ITL expose à un risque de réactivation de la tuberculose maladie, variable selon les groupes à risque." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "L'ITL est la forme la plus fréquente de la tuberculose infection (90 % des cas). Elle correspond à la présence de BK à l'état quiescent dans l'organisme, sans aucune manifestation clinique ni radiologique de la maladie ; sa seule expression est le virage du test tuberculinique (allergie tuberculinique dans les semaines qui suivent le contact infectant) ou des tests IGRA. Devant une ITL, la notion de contage impose de dépister le contaminateur (un proche ou un parent le plus souvent). Le risque de passage à une tuberculose maladie varie selon les groupes à risque (adulte sain 5 à 10 %, enfant < 1 an contact 30 à 40 %, VIH 50 à 110 %, anti-TNF 1,5 à 4 %…).",
    trap: "ITL = forme la plus fréquente (90 %), strictement asymptomatique sur les plans clinique et radiologique ; seule expression = virage tuberculinique ou IGRA, et le contaminateur doit être dépisté."
  },

  /* ===== tin-13 : ITP — définition et caractéristiques générales (choix multiples) ===== */
  {
    id: "tin-13",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant l'infection tuberculeuse patente (ITP) ou primo-infection tuberculeuse patente (PIP), quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Elle représente la forme la plus fréquente de la tuberculose infection (90 % des cas)." },
      { id: "B", text: "Elle correspond à une maladie tuberculeuse évoluant d'emblée (primaire) en raison d'une inhalation massive et prolongée de BK et/ou d'une immunodépression." },
      { id: "C", text: "C'est une forme moins fréquente (10 % environ) mais plus grave (conséquences +++)." },
      { id: "D", text: "Elle est plus fréquente et plus grave chez le nourrisson ou le jeune enfant." },
      { id: "E", text: "À côté de la positivité de la réaction tuberculinique ou des tests IGRA, le patient présente des signes cliniques et radiologiques." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "L'infection tuberculeuse patente (ITP, ou PIP) correspond à une maladie tuberculeuse évoluant d'emblée (primaire) en raison d'une inhalation massive et prolongée de BK et/ou d'une immunodépression. Ce sont des formes moins fréquentes (10 % environ), plus graves (conséquences +++), plus fréquentes et plus graves chez le nourrisson ou le jeune enfant. À côté de la positivité de la réaction tuberculinique ou des tests IGRA, le patient présente des signes cliniques et radiologiques.",
    trap: "ITP = 10 % environ des primo-infections (l'ITL en représente 90 %), forme plus grave, surtout chez le nourrisson ou le jeune enfant, avec signes cliniques et radiologiques associés à la positivité IDR/IGRA."
  },

  /* ===== tin-14 : ITP — forme subaiguë (choix multiples) ===== */
  {
    id: "tin-14",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant la forme subaiguë de la primo-infection tuberculeuse patente, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Elle se caractérise par une fièvre à 39–40 °C sans dissociation pouls-température, avec hémocultures positives." },
      { id: "B", text: "Asthénie, anorexie et amaigrissement (AEG)." },
      { id: "C", text: "Fièvre et sueurs le soir, avec toux persistante." },
      { id: "D", text: "Baisse du rendement scolaire et fatigue." },
      { id: "E", text: "Transpiration et amaigrissement peuvent s'observer." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "La forme subaiguë associe une AEG (asthénie, anorexie et amaigrissement), une fièvre et des sueurs le soir, une toux persistante, une baisse du rendement scolaire, une fatigue, une transpiration et un amaigrissement. La fièvre à 39–40 °C sans dissociation pouls-température avec hémocultures positives appartient à la forme aiguë pseudotyphique de Landouzy.",
    trap: "Forme subaiguë = AEG + fièvre/sueurs vespérales + toux persistante + baisse du rendement scolaire ; la fièvre à 39–40 °C sans dissociation pouls-température correspond à la forme pseudotyphique de Landouzy."
  },

  /* ===== tin-15 : Forme aiguë pseudotyphique de Landouzy (choix multiples) ===== */
  {
    id: "tin-15",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant la forme aiguë pseudotyphique de Landouzy (typhobacillose de Landouzy), quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Début brutal avec fièvre à 39–40 °C sans dissociation pouls-température." },
      { id: "B", text: "Il existe typiquement des signes digestifs marqués (diarrhée, douleurs abdominales) avec une langue saburrale." },
      { id: "C", text: "Signes généraux : AEG, sueurs nocturnes, céphalées ; absence de signes digestifs, langue propre et discrète splénomégalie." },
      { id: "D", text: "Signes respiratoires : toux ± expectoration, dyspnée." },
      { id: "E", text: "Hémocultures et sérodiagnostic de la typhoïde sont négatifs ; la persistance de la fièvre chez un enfant en bon état général doit faire suspecter une PIT." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "La forme aiguë pseudotyphique de Landouzy (typhobacillose de Landouzy) débute brutalement par une fièvre à 39–40 °C sans dissociation pouls-température, avec des signes généraux (AEG, sueurs nocturnes, céphalées), une absence de signes digestifs, des signes respiratoires (toux ± expectoration, dyspnée). À l'examen : langue propre, discrète splénomégalie ; hémocultures et sérodiagnostic de la typhoïde négatifs. La persistance de la fièvre chez un enfant en bon état général doit faire suspecter une PIT.",
    trap: "Landouzy = pseudotyphique : fièvre 39–40 °C sans dissociation pouls-température, absence de signes digestifs, langue propre, discrète splénomégalie, hémocultures et sérodiagnostic de typhoïde négatifs."
  },

  /* ===== tin-16 : Érythème noueux (choix multiples) ===== */
  {
    id: "tin-16",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant l'érythème noueux au cours de la primo-infection tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Nodosités violacées enchâssées dans le derme et l'épiderme de 1 à 4 cm de diamètre, chaudes et douloureuses à la pression, siégeant à la face antérieure des jambes (surtout le tibia)." },
      { id: "B", text: "Il s'agit de nodules indolores et froids, prédominant au visage et sur le tronc." },
      { id: "C", text: "Évolution par poussées successives, accompagnée de fièvre discrète et d'arthralgies." },
      { id: "D", text: "Disparition en 2 à 5 semaines." },
      { id: "E", text: "C'est un phénomène de type allergique." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "L'érythème noueux est un phénomène de type allergique : nodosités violacées enchâssées dans le derme et l'épiderme de 1 à 4 cm de diamètre, chaudes et douloureuses à la pression, sur la face antérieure des jambes, surtout au tibia. Évolution par poussées successives, accompagnée de fièvre discrète et d'arthralgies, avec disparition en 2 à 5 semaines.",
    trap: "Érythème noueux = nodules violacés 1–4 cm, chauds et douloureux, face antérieure des jambes (tibia), par poussées, fièvre discrète + arthralgies, disparition en 2–5 semaines ; phénomène de type allergique."
  },

  /* ===== tin-17 : Kérato-conjonctivite phlycténulaire (choix unique) ===== */
  {
    id: "tin-17",
    courseId: "tuberculose-infection",
    type: "single",
    question: "Concernant la kérato-conjonctivite phlycténulaire au cours de la PIT, laquelle des propositions suivantes est exacte ?",
    options: [
      { id: "A", text: "Elle est fréquente, bilatérale et évolue vers la cécité." },
      { id: "B", text: "Elle est toujours associée à un érythème noueux et ne peut jamais être isolée." },
      { id: "C", text: "C'est une atteinte rare, isolée ou associée à un érythème noueux : conjonctivite unilatérale avec de très petites phlyctènes en tête d'épingle, larmoiement et photophobie, guérissant sans séquelles." },
      { id: "D", text: "Tout œil rouge chez l'enfant doit faire rechercher en priorité une tuberculose maladie bacillifère." },
      { id: "E", text: "Elle se caractérise par une conjonctivite bilatérale avec hypertrophie des paupières." }
    ],
    answers: ["C"],
    explanation: "La kérato-conjonctivite phlycténulaire est une atteinte rare, pouvant être isolée ou associée à un érythème noueux. Il s'agit d'une conjonctivite unilatérale avec de très petites phlyctènes en tête d'épingle, larmoiement et photophobie ; elle guérit sans séquelles. Tout œil rouge chez l'enfant doit faire rechercher une PIT.",
    trap: "Kérato-conjonctivite phlycténulaire = rare, unilatérale, phlyctènes en tête d'épingle, larmoiement et photophobie, guérison sans séquelles ; tout œil rouge chez l'enfant doit faire rechercher une PIT."
  },

  /* ===== tin-18 : Autres formes cliniques de la PIT patente (choix multiples) ===== */
  {
    id: "tin-18",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant les autres formes cliniques de la primo-infection tuberculeuse patente, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La pleurésie fait partie des autres formes." },
      { id: "B", text: "La méningite et la miliaire en font partie." },
      { id: "C", text: "Les autres formes se limitent aux manifestations ORL (otite, rhinite)." },
      { id: "D", text: "Le mal de Pott (tuberculose du rachis) en fait partie." },
      { id: "E", text: "La PIT patente se limite aux formes subaiguë et pseudotyphique de Landouzy." }
    ],
    answers: ["A", "B", "D"],
    explanation: "En dehors de la forme subaiguë et de la forme aiguë pseudotyphique de Landouzy, la PIT patente peut se présenter sous d'autres formes : pleurésie, méningite, miliaire et mal de Pott (tuberculose du rachis).",
    trap: "Autres formes de la PIT patente = pleurésie, méningite, miliaire et mal de Pott (tuberculose du rachis) ; ne pas limiter la PIT patente aux formes subaiguë et pseudotyphique."
  },

  /* ===== tin-19 : Chancre d'inoculation à la radiographie (choix unique) ===== */
  {
    id: "tin-19",
    courseId: "tuberculose-infection",
    type: "single",
    question: "Concernant le chancre d'inoculation (nodule basale droit) à la radiographie thoracique de la PIT, laquelle des propositions suivantes est exacte ?",
    options: [
      { id: "A", text: "C'est une opacité arrondie de 3 à 10 cm siégeant à l'apex gauche." },
      { id: "B", text: "C'est une opacité arrondie de 3 à 10 mm siégeant à la base droite, 5 à 6 cm au-dessus du diaphragme." },
      { id: "C", text: "Il correspond à l'adénopathie hilaire droite." },
      { id: "D", text: "Il n'est jamais entouré d'un halo flou." },
      { id: "E", text: "C'est une petite opacité arrondie de 3 à 10 mm, siégeant au niveau de la base droite, 1 à 2 cm au-dessus du diaphragme, parfois entourée d'un halo flou." }
    ],
    answers: ["E"],
    explanation: "Le chancre d'inoculation se traduit par un nodule basale droit : petite opacité arrondie de 3 à 10 mm, siégeant au niveau de la base droite, 1 à 2 cm au-dessus du diaphragme, parfois entourée d'un halo flou. L'adénopathie satellite est une opacité arrondie ou ovalaire à projection hilaire droite, à contour externe arrondi ou polycyclique ; l'association des deux constitue le complexe primaire.",
    trap: "Chancre d'inoculation = nodule basale droit 3–10 mm, 1–2 cm au-dessus du diaphragme, parfois halo flou ; l'ADP satellite est l'opacité hilaire droite (contour arrondi ou polycyclique)."
  },

  /* ===== tin-20 : Radiographie thoracique de la PIT (choix multiples) ===== */
  {
    id: "tin-20",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant les manifestations radiologiques de la primo-infection tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La radiographie thoracique peut être normale." },
      { id: "B", text: "L'ADP satellite se présente comme une opacité arrondie ou ovalaire à projection hilaire droite, à contour externe arrondi ou polycyclique." },
      { id: "C", text: "L'atélectasie et la pleurésie ne font jamais partie du tableau radiologique de la PIT." },
      { id: "D", text: "Autres aspects possibles : trouble de ventilation (lié à une compression bronchique par une ADP), lésions pulmonaires associées, pleurésie." },
      { id: "E", text: "L'association d'une opacité basale droite et d'une ADP hilaire droite correspond au complexe primaire." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "La radiographie thoracique peut être normale ou montrer : un nodule basale droit (chancre d'inoculation), une ADP hilaire droite (ADP satellite), ou d'autres aspects : trouble de ventilation (lié à une compression bronchique par une ADP), lésions pulmonaires associées, atélectasie, pleurésie. L'association opacité basale droite + ADP hilaire droite correspond au complexe primaire.",
    trap: "La radio peut être normale ; complexe primaire = opacité basale droite (chancre) + ADP hilaire droite (satellite) ; penser aussi aux troubles de ventilation, atélectasie et pleurésie."
  },

  /* ===== tin-21 : Bilans au cours de la PIT patente (choix multiples) ===== */
  {
    id: "tin-21",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant les bilans réalisés au cours de la primo-infection tuberculeuse patente, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "IDRt et tests IGRA sont souvent positifs." },
      { id: "B", text: "NFS : lymphopénie ; CRP moyennement élevée." },
      { id: "C", text: "La recherche de BK (ED + culture) dans les sécrétions bronchiques est constamment positive, même en l'absence de complication locale." },
      { id: "D", text: "La recherche de BK (ED + culture) dans les sécrétions bronchiques (expectorations, tubage gastrique, aspiration bronchique) est généralement négative en dehors de complications locales (fistulisation ganglio-bronchique)." },
      { id: "E", text: "Devant une pleurésie (PBP) : étude chimique et cytobactériologique du liquide pleural, étude histologique et culture de biopsie des fragments pleuraux ; la sérologie VIH est systématique et le bilan recherche d'autres localisations (méningée, rachis)." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Au cours de la PIT patente : IDRt et tests IGRA sont souvent positifs ; NFS : lymphopénie ; CRP moyennement élevée. La recherche de BK (ED + culture) dans les sécrétions bronchiques (expectorations, tubage gastrique, aspiration bronchique) est généralement négative en dehors de complications locales (fistulisation ganglio-bronchique). Devant une pleurésie (PBP) : étude chimique et cytobactériologique (BK à l'ED + culture) du liquide pleural, étude histologique et culture de biopsie des fragments pleuraux. La sérologie VIH est systématique et le bilan recherche d'autres localisations : méningée, rachis.",
    trap: "PIT patente : IDRt/IGRA souvent positifs, lymphopénie, CRP moyennement élevée ; BK dans les sécrétions bronchiques généralement négatif (sauf fistulisation ganglio-bronchique) ; sérologie VIH systématique."
  },

  /* ===== tin-22 : Diagnostic différentiel clinique (choix multiples) ===== */
  {
    id: "tin-22",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant le diagnostic différentiel de la primo-infection tuberculeuse devant la clinique, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Fièvre typhoïde." },
      { id: "B", text: "Érythème noueux d'origine streptococcique, sarcoïdosique ou médicamenteux (sulfamide)." },
      { id: "C", text: "Devant une kérato-conjonctivite, seules les causes tuberculeuses sont possibles." },
      { id: "D", text: "Kérato-conjonctivite bactérienne ou virale." },
      { id: "E", text: "Autres : pneumonie bactérienne ou virale." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Devant la clinique, les principaux diagnostics différentiels de la PIT sont : la fièvre typhoïde ; l'érythème noueux d'origine streptococcique, sarcoïdosique ou médicamenteux (sulfamide) ; la kérato-conjonctivite bactérienne ou virale ; et autres : pneumonie bactérienne ou virale.",
    trap: "Érythème noueux : penser aux origines streptococcique, sarcoïdosique et médicamenteuse (sulfamide) ; kérato-conjonctivite : causes bactériennes ou virales possibles ; fièvre typhoïde = diagnostic différentiel clé."
  },

  /* ===== tin-23 : Diagnostic différentiel radiologique (choix multiples) ===== */
  {
    id: "tin-23",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant le diagnostic différentiel radiologique de la primo-infection tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "ADP satellite : ADP malignes (lymphome hodgkinien, sarcomes ganglionnaires du médiastin) ou ADP bénignes (sarcoïdose, viroses)." },
      { id: "B", text: "Chancre d'inoculation : kyste hydatique pulmonaire remanié." },
      { id: "C", text: "Trouble de ventilation : corps étranger (enfant++) ou cancer endobronchique." },
      { id: "D", text: "Pleurésie : la PIT est la seule cause de pleurésie exsudative ou transsudative." },
      { id: "E", text: "Pleurésie : autres causes de pleurésie exsudative et transsudative." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Devant la radiologie : ADP satellite → ADP malignes (lymphome hodgkinien, sarcomes ganglionnaires du médiastin) ou ADP bénignes (sarcoïdose, viroses) ; chancre d'inoculation → kyste hydatique pulmonaire remanié ; trouble de ventilation → corps étranger (enfant++) ou cancer endobronchique ; pleurésie → autres causes de pleurésie exsudative et transsudative.",
    trap: "ADP satellite : éliminer lymphome hodgkinien et sarcomes ganglionnaires du médiastin (malins), sarcoïdose et viroses (bénins) ; chancre = kyste hydatique remanié ; trouble de ventilation = corps étranger (enfant++) ou cancer endobronchique."
  },

  /* ===== tin-24 : Évolution de la PIT (choix multiples) ===== */
  {
    id: "tin-24",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant l'évolution de la primo-infection tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Sous traitement : évolution favorable avec guérison." },
      { id: "B", text: "Sans traitement, elle évolue systématiquement vers une tuberculose maladie chronique." },
      { id: "C", text: "Elle guérit toujours spontanément sans aucune calcification." },
      { id: "D", text: "Spontanément (sans traitement) : souvent bénigne, avec calcifications du chancre et des adénopathies." },
      { id: "E", text: "Elle peut évoluer vers des complications locorégionales ou générales, précoces ou tardives." }
    ],
    answers: ["A", "D", "E"],
    explanation: "Sous traitement : évolution favorable avec guérison. Spontanément (sans traitement) : souvent bénigne, avec calcifications du chancre et des adénopathies ; mais elle peut évoluer vers des complications locorégionales ou générales, précoces ou tardives.",
    trap: "Évolution spontanée souvent bénigne avec calcifications du chancre et des adénopathies ; mais des complications locorégionales ou générales, précoces ou tardives, restent possibles."
  },

  /* ===== tin-25 : Complications précoces de la PIT (choix multiples) ===== */
  {
    id: "tin-25",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant les complications précoces de la primo-infection tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Compression bronchique extrinsèque par les ADP hilaires." },
      { id: "B", text: "Fistulisation des ADP hilaires dans les bronches et excavation du chancre d'inoculation." },
      { id: "C", text: "Le syndrome de Brock est la complication précoce typique." },
      { id: "D", text: "Dissémination par voie hématogène : méningée, séreuse, articulaire, digestive." },
      { id: "E", text: "L'hémoptysie est la complication générale précoce typique." }
    ],
    answers: ["A", "B", "D"],
    explanation: "Complications précoces : locales — compression bronchique extrinsèque par les ADP hilaires, fistulisation des ADP hilaires dans les bronches, excavation du chancre d'inoculation ; générales — dissémination par voie hématogène : méningée, séreuse, articulaire, digestive. Le syndrome de Brock et l'hémoptysie sont des complications tardives.",
    trap: "Précoces locales = compression bronchique extrinsèque, fistulisation des ADP hilaires dans les bronches, excavation du chancre ; précoces générales = dissémination hématogène ; syndrome de Brock et hémoptysie = tardifs."
  },

  /* ===== tin-26 : Complications tardives de la PIT (choix multiples) ===== */
  {
    id: "tin-26",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant les complications tardives de la primo-infection tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Syndrome de Brock (syndrome du lobe moyen) : sténose bronchique de la lobaire moyenne avec atélectasie du lobe moyen due à la compression par les ADP hilaires d'origine tuberculeuse." },
      { id: "B", text: "Fistulisation des ADP hilaires dans les bronches." },
      { id: "C", text: "Hémoptysie." },
      { id: "D", text: "La tuberculinisation secondaire correspond à une réinfection exogène par un nouveau contact bacillifère." },
      { id: "E", text: "Tuberculinisation secondaire (réactivation endogène des BK quiescents)." }
    ],
    answers: ["A", "C", "E"],
    explanation: "Complications tardives : syndrome de Brock (syndrome du lobe moyen) — sténose bronchique de la lobaire moyenne avec atélectasie du lobe moyen due à la compression par les ADP hilaires d'origine tuberculeuse ; hémoptysie ; tuberculinisation secondaire (réactivation endogène des BK quiescents). La fistulisation des ADP hilaires dans les bronches est une complication précoce.",
    trap: "Tardives = syndrome de Brock (lobe moyen), hémoptysie, tuberculinisation secondaire (réactivation endogène des BK quiescents, et non réinfection exogène) ; la fistulisation ganglio-bronchique est précoce."
  },

  /* ===== tin-27 : Buts du traitement (choix multiples) ===== */
  {
    id: "tin-27",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant les buts du traitement de la primo-infection tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Stériliser les lésions." },
      { id: "B", text: "Diminuer la contagiosité." },
      { id: "C", text: "Arrêter l'évolution vers la tuberculose maladie." },
      { id: "D", text: "Raccourcir la période anté-allergique de 6 à 8 semaines à 48 heures." },
      { id: "E", text: "Éviter la dissémination secondaire et les complications." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Les buts du traitement sont : stériliser les lésions ; diminuer la contagiosité ; arrêter l'évolution vers la tuberculose maladie ; éviter la dissémination secondaire ; éviter les complications.",
    trap: "Buts = stériliser les lésions, diminuer la contagiosité, arrêter l'évolution vers la tuberculose maladie, éviter la dissémination secondaire et les complications."
  },

  /* ===== tin-28 : Traitement de l'ITL (choix unique) ===== */
  {
    id: "tin-28",
    courseId: "tuberculose-infection",
    type: "single",
    question: "Concernant le traitement de l'infection tuberculeuse latente (ITL) par le traitement préventif de la tuberculose (TPT), laquelle des propositions suivantes est exacte ?",
    options: [
      { id: "A", text: "Le TPT s'adresse uniquement aux sujets contacts symptomatiques, après confirmation bactériologique d'une tuberculose maladie." },
      { id: "B", text: "Le régime préféré est RH (rifampicine + isoniazide) pendant 3 mois ; le régime alternatif est H (isoniazide) pendant 6 mois." },
      { id: "C", text: "Le régime préféré associe rifampicine, isoniazide et pyrazinamide (RHZ) pendant 6 mois." },
      { id: "D", text: "Il n'est pas nécessaire d'éliminer une tuberculose maladie avant de débuter le TPT." },
      { id: "E", text: "Le TPT est indiqué chez tous les sujets infectés, quel que soit leur groupe à risque." }
    ],
    answers: ["B"],
    explanation: "Le traitement de l'ITL (= TPT) est indiqué chez les groupes à risque (voir partie dépistage de l'ITL). Il faut toujours éliminer une tuberculose maladie (+++). Régime préféré : RH (rifampicine + isoniazide) pendant 3 mois ; régime alternatif : H (isoniazide) pendant 6 mois.",
    trap: "TPT réservé aux groupes à risque, après avoir éliminé une tuberculose maladie ; régime préféré RH pendant 3 mois, régime alternatif H pendant 6 mois."
  },

  /* ===== tin-29 : Moyens et surveillance du traitement (choix multiples) ===== */
  {
    id: "tin-29",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant les moyens et la surveillance du traitement de la primo-infection tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le traitement curatif repose sur les antibacillaires, avec des posologies adaptées chez l'enfant et le jeune adolescent (0–14 ans) versus l'adolescent (15 ans et plus) et l'adulte." },
      { id: "B", text: "Le traitement symptomatique comprend l'apport hydrique et nutritionnel (dénutrition), le traitement hémostatique en cas d'hémoptysie et le support vitaminique." },
      { id: "C", text: "La surveillance vérifie l'observance, la survenue d'effets indésirables et recherche des signes évoquant une tuberculose maladie." },
      { id: "D", text: "Les consultations de surveillance sont programmées au 1er, 3e et 6e mois du traitement." },
      { id: "E", text: "En cas d'ITP (tuberculose maladie), le traitement se réduit à une chimioprophylaxie par RH pendant 3 mois." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "Moyens : traitement curatif par antibacillaires (isoniazide H, rifampicine R, pyrazinamide Z, éthambutol E), avec des doses adaptées à l'âge : enfant et jeune adolescent (0–14 ans) versus adolescent (15 ans et plus) et adulte ; traitement symptomatique : apport hydrique et nutritionnel (dénutrition), traitement hémostatique en cas d'hémoptysie, support vitaminique ; traitement préventif : vaccination BCG, chimioprophylaxie, information-éducation-communication (IEC). En cas d'ITP, le traitement est celui de la tuberculose maladie (+++). Surveillance : vérifier l'observance, vérifier la survenue d'effets indésirables, rechercher des signes évoquant une tuberculose maladie ; consultations au 1er, 3e et 6e mois du traitement.",
    trap: "Surveillance aux consultations du 1er, 3e et 6e mois ; en cas d'ITP, traiter la tuberculose maladie (pas une simple chimioprophylaxie)."
  },

  /* ===== tin-30 : Prévention et BCG (choix multiples) ===== */
  {
    id: "tin-30",
    courseId: "tuberculose-infection",
    type: "multiple",
    question: "Concernant la prévention de la tuberculose et le BCG, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Dépistage des cas de tuberculose et traitement des malades tuberculeux adultes, qui sont les contaminateurs." },
      { id: "B", text: "Chimioprophylaxie des cas d'ITL et vaccination BCG des enfants dès la naissance et avant l'âge scolaire." },
      { id: "C", text: "Information-Éducation-Communication (IEC)." },
      { id: "D", text: "Le BCG est un vaccin vivant atténué, dérivé de la souche du bacille de Calmette et Guérin, utilisé pour prévenir la tuberculose ; il se présente sous forme lyophilisée (poudre à reconstituer avec un diluant) en ampoules multidoses (10 et 20 doses)." },
      { id: "E", text: "Le BCG est un vaccin inactivé administré par voie intramusculaire à la dose de 1 mL chez le nourrisson." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "Prévention : dépistage des cas de tuberculose ; traitement des malades tuberculeux adultes, qui sont les contaminateurs ; chimioprophylaxie des cas d'ITL ; vaccination BCG des enfants dès la naissance et avant l'âge scolaire ; IEC. Le BCG est un vaccin vivant atténué d'origine bactérienne, dérivé de la souche du bacille de Calmette et Guérin, utilisé pour prévenir la tuberculose. Il se présente sous forme lyophilisée (poudre à reconstituer avec un diluant) en ampoules multidoses (10 et 20 doses) ; il est administré par voie intradermique : 0,05 mL chez l'enfant de moins de 12 mois et 0,1 mL chez l'adulte et l'enfant de 12 mois et plus, laissant une cicatrice de BCG.",
    trap: "BCG = vaccin vivant atténué (souche de Calmette et Guérin), lyophilisé, ampoules multidoses de 10 et 20 doses, injection intradermique (0,05 mL < 12 mois ; 0,1 mL ≥ 12 mois) ; prévention = dépistage/traitement des contaminateurs, chimioprophylaxie des ITL, BCG dès la naissance et avant l'âge scolaire, IEC."
  },

  /* ===== tpa-01 : Introduction — entités et caractères communs (choix unique) ===== */
  {
    id: "tpa-01",
    courseId: "tuberculoses-aigues",
    type: "single",
    question: "Parmi les propositions suivantes concernant les tuberculoses pulmonaires aiguës, laquelle est exacte ?",
    options: [
      { id: "A", text: "Elles regroupent trois entités : les miliaires tuberculeuses aiguës, la pneumonie tuberculeuse (pneumonie caséeuse) et la broncho-pneumonie (phtisie galopante)." },
      { id: "B", text: "Ce sont des formes fréquentes et bénignes de la tuberculose." },
      { id: "C", text: "Elles évoluent toujours sous la forme d'une tuberculose pulmonaire commune chronique." },
      { id: "D", text: "Leur pronostic est constamment favorable, même en l'absence de traitement précoce." },
      { id: "E", text: "Elles ne constituent jamais des urgences diagnostiques et thérapeutiques." }
    ],
    answers: ["A"],
    explanation: "Les tuberculoses pulmonaires aiguës regroupent 3 entités : 1) les miliaires tuberculeuses aiguës ; 2) la pneumonie tuberculeuse (pneumonie caséeuse) ; 3) la broncho-pneumonie (phtisie galopante). Ce sont des formes rares et graves de la tuberculose, véritables urgences diagnostiques et thérapeutiques. Leurs points communs : urgences médicales (+++), début brutal avec une symptomatologie bruyante réalisant un tableau d'insuffisance respiratoire aiguë (IRA), pronostic sévère en l'absence de traitement précoce.",
    trap: "Tuberculoses pulmonaires aiguës = 3 entités (miliaire aiguë, pneumonie caséeuse, phtisie galopante), formes rares et graves = urgences diagnostiques et thérapeutiques."
  },

  /* ===== tpa-02 : Étiopathogénie (choix multiples) ===== */
  {
    id: "tpa-02",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant l'étiopathogénie des tuberculoses pulmonaires aiguës, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Elles surviennent exclusivement chez le sujet âgé immunodéprimé." },
      { id: "B", text: "Elles peuvent faire suite immédiatement après une primo-infection tuberculeuse (PIT), surtout chez le nourrisson non vacciné, à la suite d'un contage massif." },
      { id: "C", text: "Elles peuvent résulter de la réactivation de BK quiescents lorsqu'il y a une défaillance des moyens de défense de l'organisme." },
      { id: "D", text: "La réactivation des BK quiescents peut survenir quel que soit l'âge." },
      { id: "E", text: "Un contage massif est en cause dans les formes survenant immédiatement après une PIT chez le nourrisson non vacciné." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "Les tuberculoses pulmonaires aiguës peuvent faire suite soit immédiatement après une PIT, surtout chez le nourrisson non vacciné à la suite d'un contage massif, soit à une réactivation des BK quiescents lorsqu'il y a une défaillance des moyens de défense de l'organisme, quel que soit l'âge.",
    trap: "TP aiguës = soit immédiatement après une PIT (nourrisson non vacciné, contage massif), soit réactivation de BK quiescents sur défaillance des moyens de défense, à tout âge."
  },

  /* ===== tpa-03 : Miliaire tuberculeuse — définition (choix unique) ===== */
  {
    id: "tpa-03",
    courseId: "tuberculoses-aigues",
    type: "single",
    question: "Parmi les propositions suivantes concernant la miliaire tuberculeuse, laquelle est exacte ?",
    options: [
      { id: "A", text: "Elle est définie par une atteinte bacillaire de plusieurs lobules pulmonaires par voie bronchogène." },
      { id: "B", text: "C'est une dissémination de petites granulations tuberculeuses classiquement de la taille d'un grain de mil, localisées aux seuls poumons ou disséminées à tout l'organisme ; elle prédomine chez l'enfant et l'adulte jeune." },
      { id: "C", text: "Elle prédomine chez le sujet âgé et la femme ménopausée." },
      { id: "D", text: "Les granulations tuberculeuses mesurent classiquement 1 à 2 cm de diamètre." },
      { id: "E", text: "Elle se limite toujours aux seuls poumons et n'atteint jamais les autres organes." }
    ],
    answers: ["B"],
    explanation: "La miliaire tuberculeuse est une dissémination de petites granulations tuberculeuses classiquement de la taille d'un grain de mil, localisées aux seuls poumons ou disséminées à tout l'organisme. Elle prédomine chez l'enfant et l'adulte jeune. La définition « atteinte bacillaire de plusieurs lobules pulmonaires par voie bronchogène évoluant spontanément vers le ramollissement et la caséification » correspond à la bronchopneumonie tuberculeuse (phtisie galopante).",
    trap: "Miliaire = granulations de la taille d'un grain de mil, poumons seuls ou tout l'organisme, prédominant chez l'enfant et l'adulte jeune ; l'atteinte de plusieurs lobules par voie bronchogène = phtisie galopante."
  },

  /* ===== tpa-04 : Anatomopathologie de la miliaire (choix unique) ===== */
  {
    id: "tpa-04",
    courseId: "tuberculoses-aigues",
    type: "single",
    question: "Concernant l'anatomopathologie de la miliaire tuberculeuse, laquelle des propositions suivantes est exacte ?",
    options: [
      { id: "A", text: "Elle comporte deux stades évolutifs : exsudation puis caséification." },
      { id: "B", text: "Elle comporte cinq stades évolutifs débutant par la cicatrisation fibreuse." },
      { id: "C", text: "Elle comporte quatre stades évolutifs : exsudation, caséification, remaniement folliculaire et cicatrisation fibreuse." },
      { id: "D", text: "L'évolution se fait d'abord par remaniement folliculaire, puis exsudation." },
      { id: "E", text: "La cicatrisation fibreuse précède la caséification." }
    ],
    answers: ["C"],
    explanation: "Les lésions anatomopathologiques de la tuberculose au cours de la miliaire comportent 4 stades évolutifs : exsudation, caséification, remaniement folliculaire, cicatrisation fibreuse.",
    trap: "4 stades dans l'ordre : exsudation → caséification → remaniement folliculaire → cicatrisation fibreuse."
  },

  /* ===== tpa-05 : Pathogénie de la miliaire (choix multiples) ===== */
  {
    id: "tpa-05",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant la pathogénie de la miliaire tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La miliaire généralisée aiguë se fait par voie hématogène, à partir d'un foyer ouvert dans la circulation sanguine, avec diffusion des lésions dans l'ensemble de l'organisme." },
      { id: "B", text: "La miliaire localisée aux seuls poumons se fait par voie bronchogène, à partir d'une fistule ganglio-bronchique." },
      { id: "C", text: "Toutes les miliaires tuberculeuses se font par voie hématogène." },
      { id: "D", text: "La voie lymphatique est possible, à l'origine des miliaires froides." },
      { id: "E", text: "La miliaire localisée aux seuls poumons se fait par voie hématogène à partir d'un foyer pleural." }
    ],
    answers: ["A", "B", "D"],
    explanation: "Pathogénie de la miliaire : la miliaire généralisée aiguë se fait par voie hématogène (+++) à partir d'un foyer ouvert dans la circulation sanguine, avec diffusion des lésions dans l'ensemble de l'organisme ; la miliaire localisée aux seuls poumons se fait par voie bronchogène à partir d'une fistule ganglio-bronchique ; la voie lymphatique est possible, à l'origine des miliaires froides.",
    trap: "Voies : hématogène (+++) = miliaire généralisée aiguë ; bronchogène (fistule ganglio-bronchique) = miliaire localisée aux poumons ; lymphatique possible = miliaires froides."
  },

  /* ===== tpa-06 : Miliaire d'Empis — forme à début progressif (choix multiples) ===== */
  {
    id: "tpa-06",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant la miliaire généralisée aiguë pseudo-typhique d'Empis, quelles propositions sont exactes à propos de la forme à début progressif ?",
    options: [
      { id: "A", text: "Le début est brutal d'emblée, dominé par un état septicémique avec fièvre à 40 °C." },
      { id: "B", text: "AEG : asthénie, anorexie, amaigrissement." },
      { id: "C", text: "Fièvre et sueurs." },
      { id: "D", text: "Parfois des signes méningés frustes." },
      { id: "E", text: "La radiographie thoracique est toujours normale à ce stade." }
    ],
    answers: ["B", "C", "D"],
    explanation: "La miliaire généralisée aiguë pseudo-typhique d'Empis se présente soit sous une forme à début progressif — AEG (asthénie, anorexie, amaigrissement), fièvre et sueurs, parfois signes méningés frustes — soit sous une forme à début brutal (phase d'état) réalisant un état septicémique pseudo-typhique : fièvre à 40 °C, AEG avec asthénie très importante, anorexie, céphalée, diarrhée, dyspnée d'intensité variable.",
    trap: "Miliaire d'Empis : forme progressive (AEG, fièvre, sueurs, signes méningés frustes) ou forme brutale pseudo-typhique (fièvre 40 °C, diarrhée, dyspnée)."
  },

  /* ===== tpa-07 : Miliaire d'Empis — forme à début brutal (choix multiples) ===== */
  {
    id: "tpa-07",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant la miliaire généralisée aiguë pseudo-typhique d'Empis, quelles propositions sont exactes à propos de la forme à début brutal (phase d'état) ?",
    options: [
      { id: "A", text: "Le tableau est celui d'une forme pseudo-typhique avec fièvre à 40 °C, mais sans aucun signe digestif ni respiratoire." },
      { id: "B", text: "État septicémique pseudo-typhique avec fièvre à 40 °C." },
      { id: "C", text: "AEG : asthénie très importante, anorexie." },
      { id: "D", text: "Céphalée et diarrhée." },
      { id: "E", text: "Dyspnée d'intensité variable." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "La forme à début brutal (phase d'état) de la miliaire d'Empis réalise un état septicémique pseudo-typhique : fièvre à 40 °C, AEG avec asthénie très importante et anorexie, céphalée, diarrhée, dyspnée d'intensité variable.",
    trap: "Forme brutale de la miliaire d'Empis = état septicémique pseudo-typhique : fièvre 40 °C, AEG majeure, céphalée, diarrhée, dyspnée."
  },

  /* ===== tpa-08 : Miliaire — signes physiques (choix multiples) ===== */
  {
    id: "tpa-08",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant les signes physiques de la miliaire tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Hépatomégalie et splénomégalie sont constantes." },
      { id: "B", text: "Signes physiques souvent muets." },
      { id: "C", text: "Pas de dissociation pouls-température." },
      { id: "D", text: "Langue propre et humide." },
      { id: "E", text: "Parfois cyanose des lèvres et des extrémités, et râles sous-crépitants diffus." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "Signes physiques de la miliaire : souvent muets ; pas de dissociation pouls-température ; langue propre et humide ; parfois cyanose des lèvres et des extrémités et râles sous-crépitants diffus ; hépatomégalie et splénomégalie inconstantes.",
    trap: "Signes physiques souvent muets, pas de dissociation pouls-température, langue propre et humide ; hépato/splénomégalie inconstantes ; cyanose et râles sous-crépitants diffus possibles."
  },

  /* ===== tpa-09 : Radio miliaire typique (choix unique) ===== */
  {
    id: "tpa-09",
    courseId: "tuberculoses-aigues",
    type: "single",
    question: "Concernant la radiographie thoracique d'une miliaire tuberculeuse typique, laquelle des propositions suivantes est exacte ?",
    options: [
      { id: "A", text: "Elle montre des opacités de taille inégale, à contours irréguliers et de répartition inhomogène." },
      { id: "B", text: "Elle montre des micronodules de 1,5 à 3 mm, confluents et mal limités." },
      { id: "C", text: "Elle montre des micronodules de 1,5 à 3 cm, uniformément répartis." },
      { id: "D", text: "Elle montre des micronodules de 1,5 à 3 mm de diamètre (même taille), nettement séparés les uns des autres, bien limités, uniformément répartis dans les 2 champs." },
      { id: "E", text: "Elle est toujours strictement normale au début." }
    ],
    answers: ["D"],
    explanation: "La miliaire typique se traduit par des micronodules : opacités arrondies de 1,5 à 3 mm de diamètre (même taille), nettement séparées les uns des autres, bien limitées, uniformément réparties dans les 2 champs. La miliaire atypique montre des granulations de taille inégale ou confluentes, à contours irréguliers, de répartition inhomogène, unilatérales ou péri-hilaires, associées à des images réticulo-nodulaires ou micro-cavitaires.",
    trap: "Miliaire typique = micronodules 1,5–3 mm, même taille, bien limités, séparés, uniformément répartis dans les 2 champs ; la miliaire atypique = granulations inégales ou confluentes, contours irréguliers, répartition inhomogène."
  },

  /* ===== tpa-10 : Radio miliaire atypique (choix multiples) ===== */
  {
    id: "tpa-10",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant la miliaire tuberculeuse atypique, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Elle est toujours bilatérale, symétrique et de taille identique." },
      { id: "B", text: "Granulations : opacités ± arrondies de taille inégale ou confluentes." },
      { id: "C", text: "Contours irréguliers et répartition inhomogène." },
      { id: "D", text: "Unilatérales ou péri-hilaires." },
      { id: "E", text: "Associées à des images réticulo-nodulaires ou micro-cavitaires." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "Miliaire atypique : granulations faites d'opacités ± arrondies de taille inégale ou confluentes, à contours irréguliers, de répartition inhomogène, unilatérales ou péri-hilaires, associées à des images réticulo-nodulaires ou micro-cavitaires.",
    trap: "Miliaire atypique = taille inégale ou confluente, contours irréguliers, répartition inhomogène, unilatérale ou péri-hilaire, images réticulo-nodulaires ou micro-cavitaires."
  },

  /* ===== tpa-11 : Miliaire — images associées (choix multiples) ===== */
  {
    id: "tpa-11",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant les images radiologiques associées à une miliaire tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Images parenchymateuses : excavations, nodules, infiltrats, atélectasies, condensations alvéolaires." },
      { id: "B", text: "Aucune image pleurale ni médiastinale n'est jamais associée." },
      { id: "C", text: "Images pleurales : pleurésie, pneumothorax." },
      { id: "D", text: "Les images associées se limitent aux condensations alvéolaires." },
      { id: "E", text: "Images médiastinales : adénopathies." }
    ],
    answers: ["A", "C", "E"],
    explanation: "Images associées à la miliaire : parenchymateuses (excavations, nodules, infiltrats, atélectasies, condensations alvéolaires) ; pleurales (pleurésie, pneumothorax) ; médiastinales (ADP).",
    trap: "Devant une miliaire, chercher les images associées : parenchymateuses (excavations, nodules, infiltrats, atélectasies, condensations), pleurales (pleurésie, pneumothorax), médiastinales (ADP)."
  },

  /* ===== tpa-12 : Miliaire — interrogatoire (choix multiples) ===== */
  {
    id: "tpa-12",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant l'interrogatoire dans le bilan d'une miliaire tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La recherche de facteurs favorisants est inutile car la miliaire survient toujours chez le sujet sain." },
      { id: "B", text: "Recherche de facteurs favorisants : surmenage, grossesse, immunodépression (VIH, traitement immunosuppresseur, diabète...), abord chirurgical d'un foyer tuberculeux." },
      { id: "C", text: "Recherche d'un contage tuberculeux récent et de l'absence de vaccination par le BCG." },
      { id: "D", text: "Recherche d'un antécédent de PIT ou de tuberculose pulmonaire mal traitée." },
      { id: "E", text: "Consultation des documents radiologiques antérieurs : radiographie thoracique, bilan biologique, carnet de suivi..." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "Interrogatoire dans le bilan d'une miliaire : recherche de facteurs favorisants — surmenage, grossesse, immunodépression (VIH, traitement immunosuppresseur, diabète...), abord chirurgical d'un foyer tuberculeux ; contage tuberculeux récent ; absence de vaccination par le BCG ; antécédent de PIT ou de tuberculose pulmonaire mal traitée ; documents radiologiques antérieurs (radiographie thoracique, bilan biologique, carnet de suivi...).",
    trap: "Facteurs favorisants de miliaire : surmenage, grossesse, immunodépression (VIH, immunosuppresseurs, diabète), abord chirurgical d'un foyer tuberculeux ; rechercher aussi contage récent, absence de BCG, antécédent de PIT/TP mal traitée."
  },

  /* ===== tpa-13 : Miliaire — IDR et examen physique complet (choix multiples) ===== */
  {
    id: "tpa-13",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant l'IDR à la tuberculine et l'examen physique dans le bilan d'une miliaire tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "L'IDR à la tuberculine est généralement positive, sauf si l'état général est très altéré." },
      { id: "B", text: "L'IDR est toujours négative, même lorsque l'état général est conservé." },
      { id: "C", text: "L'examen physique doit être complet, à la recherche d'adénopathies périphériques et d'une atteinte des séreuses (épanchement pleural liquidien ou aérien, syndrome méningé, frottement péricardique, ascite)." },
      { id: "D", text: "Il recherche une hépatomégalie, une splénomégalie, une atteinte ostéo-articulaire (arthrite, spondylodiscite), ORL (laryngite) et ophtalmologique." },
      { id: "E", text: "L'IDR à la tuberculine fait partie des examens complémentaires du bilan de la miliaire." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "IDR à la tuberculine : généralement positive, sauf si état général très altéré. L'examen physique doit être complet à la recherche d'autres localisations : adénopathies périphériques ; atteinte des séreuses (sd d'épanchement pleural liquidien ou aérien, syndrome méningé, frottement péricardique, ascite) ; hépatomégalie ; splénomégalie ; examen ostéo-articulaire (arthrite, spondylodiscite) ; examen ORL (laryngite) ; examen ophtalmologique.",
    trap: "Dans la miliaire, l'IDR est généralement positive (sauf AEG très altérée) ; ne pas oublier l'examen complet : séreuses (plèvre, méninges, péricarde, ascite), hépato/splénomégalie, ostéo-articulaire, ORL, ophtalmologique."
  },

  /* ===== tpa-14 : Miliaire — examens bactériologiques (choix multiples) ===== */
  {
    id: "tpa-14",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant les examens bactériologiques du bilan d'une miliaire tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Recherche de BK (ED + culture) ± GeneXpert dans les sécrétions bronchiques : expectorations, tubage gastrique, liquide bronchique en perbronchoscopie." },
      { id: "B", text: "La ponction lombaire n'est réalisée que si le patient présente des signes cliniques de méningite." },
      { id: "C", text: "Liquide pleural + fragments pleuraux : ponction/biopsie pleurale (PBP) ; liquide péricardique." },
      { id: "D", text: "LCR : ponction lombaire (PL) systématique, même en l'absence de signes cliniques de méningite." },
      { id: "E", text: "Pus : cytoponction d'ADP ; urines : ECBU, uroculture." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "Examens bactériologiques : recherche de BK (ED + culture) ± GeneXpert dans les sécrétions bronchiques (expectorations, tubage gastrique, liquide bronchique en perbronchoscopie) ; liquide pleural + fragments pleuraux (ponction/biopsie pleurale [PBP]) ; liquide péricardique ; LCR par ponction lombaire (PL) systématique, même en l'absence de signes cliniques de méningite ; pus par cytoponction d'ADP ; urines (ECBU, uroculture).",
    trap: "La PL est systématique dans le bilan d'une miliaire, même sans signe méningé ; ne pas oublier sécrétions bronchiques, plèvre, péricarde, pus d'ADP et urines."
  },

  /* ===== tpa-15 : Miliaire — histologie, biologie, fond d'œil (choix multiples) ===== */
  {
    id: "tpa-15",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant les examens histologiques, biologiques et le fond d'œil dans le bilan d'une miliaire tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Examens histologiques : biopsie bronchique (bronchoscopie), biopsie hépatique (PBH), biopsie ganglionnaire, biopsie ostéomédullaire (BOM)." },
      { id: "B", text: "La NFS montre une hyperleucocytose à polynucléaires neutrophiles constante et le bilan hépatique est normal." },
      { id: "C", text: "VS augmentée ; NFS : anémie inflammatoire, parfois pancytopénie ; myélogramme si atteinte médullaire (pancytopénie) ; bilan hépatique : cholestase quasi-constante ; sérologie VIH systématique ; gaz du sang : normaux ou effet shunt." },
      { id: "D", text: "Fond d'œil (FO) : tubercules choroïdiens de Bouchut, taches blanc-jaunâtres de 2 à 3 mm dans la région maculaire, témoin de la diffusion hématogène." },
      { id: "E", text: "La biopsie hépatique (PBH) et la biopsie ostéomédullaire (BOM) font partie des examens histologiques possibles." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "Examens histologiques : biopsie bronchique (bronchoscopie), biopsie hépatique (PBH), biopsie ganglionnaire, biopsie ostéomédullaire (BOM). Biologie : VS augmentée ; NFS : anémie inflammatoire, parfois pancytopénie ; myélogramme si atteinte médullaire (pancytopénie) ; bilan hépatique : cholestase quasi-constante ; sérologie VIH systématique ; gaz du sang : normaux ou effet shunt. Fond d'œil : tubercules choroïdiens de Bouchut (taches blanc-jaunâtres de 2 à 3 mm dans la région maculaire, témoin de la diffusion hématogène).",
    trap: "Biologie de la miliaire : VS ↑, anémie inflammatoire (parfois pancytopénie), cholestase quasi-constante, sérologie VIH systématique ; FO : tubercules choroïdiens de Bouchut (témoin de la diffusion hématogène)."
  },

  /* ===== tpa-16 : Miliaire — évolution et complications (choix multiples) ===== */
  {
    id: "tpa-16",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant l'évolution de la miliaire tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Spontanée (sans traitement) : mort rapide par complications." },
      { id: "B", text: "Sous traitement précoce et bien conduit, l'évolution radiologique est immédiate et constante, sans aucune séquelle possible." },
      { id: "C", text: "Sous traitement précoce et bien conduit : cliniquement rapidement favorable, radiologiquement évolution plus lente mais souvent sans séquelles." },
      { id: "D", text: "Tardivement, sous traitement, la mort peut survenir dans 20 à 40 % des cas par complications." },
      { id: "E", text: "Complications : hémoptysie ; méningite ou méningo-encéphalite ; pneumothorax et pyopneumothorax ; polysérite (pleuro-péricardite, péritonite)." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "Évolution : spontanée → mort rapide par complications. Sous traitement précoce et bien conduit : cliniquement rapidement favorable ; radiologiquement évolution plus lente mais souvent sans séquelles. Tardif : mort dans 20 à 40 % des cas par complications : hémoptysie, méningite ou méningo-encéphalite, pneumothorax et pyopneumothorax, polysérite (pleuro-péricardite, péritonite).",
    trap: "Sous traitement : amélioration clinique rapide mais évolution radiologique plus lente ; mortalité tardive de 20–40 % par complications (hémoptysie, méningite/méningo-encéphalite, pneumothorax/pyopneumothorax, polysérite)."
  },

  /* ===== tpa-17 : Miliaire — pronostic (choix multiples) ===== */
  {
    id: "tpa-17",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant le pronostic de la miliaire tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Importance de l'AEG." },
      { id: "B", text: "Importance de la défaillance respiratoire." },
      { id: "C", text: "L'absence d'atteinte extra-pulmonaire méningée ou encéphalique est un facteur de mauvais pronostic." },
      { id: "D", text: "Atteinte extra-pulmonaire méningée et encéphalique ; retard diagnostique et thérapeutique." },
      { id: "E", text: "Présence de comorbidité ou de complication ; résistance aux traitements." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Facteurs de mauvais pronostic : importance de l'AEG ; importance de la défaillance respiratoire ; atteinte extra-pulmonaire méningée et encéphalique ; retard diagnostique et thérapeutique ; présence de comorbidité ou de complication ; résistance aux traitements.",
    trap: "Mauvais pronostic = AEG majeure, défaillance respiratoire, atteinte méningée/encéphalique, retard diagnostique et thérapeutique, comorbidité/complication, résistance aux traitements."
  },

  /* ===== tpa-18 : Miliaire — diagnostic différentiel (choix multiples) ===== */
  {
    id: "tpa-18",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant le diagnostic différentiel de la miliaire tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Devant une miliaire fébrile : pathologie infectieuse non tuberculeuse — bactérienne, virale (grippe, herpès...), parasitaire (Pneumocystis carinii), mycosique (Aspergillus)." },
      { id: "B", text: "Devant une miliaire fébrile : pathologie immuno-allergique (alvéolite allergique extrinsèque [AAE]), pathologie maligne (hémopathie maligne, lymphangite carcinomateuse), œdème pulmonaire (OAP)." },
      { id: "C", text: "Devant une miliaire froide : la sarcoïdose est la seule étiologie possible." },
      { id: "D", text: "Devant une miliaire froide : PID (pneumopathies interstitielles diffuses), pneumoconioses, lymphangite carcinomateuse." },
      { id: "E", text: "La miliaire tuberculeuse peut être fébrile ou froide, ce qui oriente le diagnostic différentiel." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Diagnostic différentiel : miliaire fébrile — pathologie infectieuse non tuberculeuse (bactérienne, virale : grippe/herpès, parasitaire : Pneumocystis carinii, mycosique : Aspergillus), pathologie immuno-allergique (AAE), pathologie maligne (hémopathie maligne, lymphangite carcinomateuse), œdème pulmonaire (OAP) ; miliaire froide — PID, pneumoconioses, lymphangite carcinomateuse.",
    trap: "Miliaire fébrile : infections non tuberculeuses (dont Pneumocystis, Aspergillus), AAE, hémopathie maligne, lymphangite carcinomateuse, OAP ; miliaire froide : PID, pneumoconioses, lymphangite carcinomateuse."
  },

  /* ===== tpa-19 : Miliaire — formes cliniques (choix multiples) ===== */
  {
    id: "tpa-19",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant les formes cliniques de la miliaire tuberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Formes à manifestations pleuro-pulmonaires prédominantes : forme suffocante ou asphyxiante, forme pleurale." },
      { id: "B", text: "Formes à manifestations extra-pulmonaires : méningite tuberculeuse, atteinte des autres séreuses, formes laryngo-pharyngées, formes hématologiques, autres localisations." },
      { id: "C", text: "La miliaire subaiguë ou froide est toujours fébrile et symptomatique." },
      { id: "D", text: "Formes évolutives : miliaire subaiguë ou froide, de découverte fortuite à l'occasion d'une radiographie thoracique systématique." },
      { id: "E", text: "Dans la miliaire froide, le diagnostic repose sur la découverte d'autres localisations tuberculeuses et/ou la biopsie pulmonaire." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Formes cliniques : à manifestations pleuro-pulmonaires prédominantes (forme suffocante ou asphyxiante, forme pleurale) ; à manifestations extra-pulmonaires (méningite tuberculeuse, atteinte des autres séreuses, formes laryngo-pharyngées, formes hématologiques, autres localisations) ; formes évolutives : miliaire subaiguë ou froide, de découverte fortuite à l'occasion d'une radiographie thoracique systématique, dont le diagnostic repose sur la découverte d'autres localisations tuberculeuses et/ou la biopsie pulmonaire.",
    trap: "Miliaire froide = forme subaiguë de découverte fortuite (radio systématique), diagnostiquée par d'autres localisations et/ou biopsie pulmonaire ; formes suffocante/asphyxiante et pleurale = formes pleuro-pulmonaires."
  },

  /* ===== tpa-20 : Pneumonie caséeuse — définition (choix unique) ===== */
  {
    id: "tpa-20",
    courseId: "tuberculoses-aigues",
    type: "single",
    question: "Parmi les propositions suivantes concernant la pneumonie caséeuse, laquelle est exacte ?",
    options: [
      { id: "A", text: "C'est une atteinte bacillaire de plusieurs lobules pulmonaires par voie bronchogène évoluant vers le ramollissement et la caséification." },
      { id: "B", text: "C'est une alvéolite exsudative tuberculeuse massive, limitée à un seul segment et toujours non rétractile." },
      { id: "C", text: "C'est une alvéolite fibreuse chronique, systématisée, qui ne se caséifie jamais." },
      { id: "D", text: "Elle survient préférentiellement chez l'adulte âgé immunodéprimé." },
      { id: "E", text: "C'est une alvéolite exsudative tuberculeuse massive, systématisée et homogène, pouvant intéresser un ou plusieurs segments ou lobes et pouvant se caséifier et se ramollir spontanément." }
    ],
    answers: ["E"],
    explanation: "La pneumonie caséeuse est une alvéolite exsudative tuberculeuse massive, systématisée et homogène ; elle peut intéresser un ou plusieurs segments ou lobes et peut se caséifier et se ramollir spontanément. Le TDD est la pneumonie caséeuse de l'adulte jeune non VIH. La définition par une atteinte bacillaire de plusieurs lobules pulmonaires par voie bronchogène correspond à la bronchopneumonie tuberculeuse (phtisie galopante).",
    trap: "Pneumonie caséeuse = alvéolite exsudative tuberculeuse massive, systématisée, homogène, un ou plusieurs segments/lobes, pouvant se caséifier et se ramollir spontanément ; l'atteinte de plusieurs lobules par voie bronchogène = phtisie galopante."
  },

  /* ===== tpa-21 : Pneumonie caséeuse — clinique (choix multiples) ===== */
  {
    id: "tpa-21",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant la clinique de la pneumonie caséeuse de l'adulte jeune non VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Phase de début : tableau brutal rappelant une pneumonie aiguë bactérienne — fièvre à 39–40 °C, frissons, AEG profonde." },
      { id: "B", text: "Phase d'état (après 2–3 jours) : dyspnée intense angoissante." },
      { id: "C", text: "Phase d'état : toux sèche isolée, sans expectoration ni hémoptysie, et apyrexie." },
      { id: "D", text: "Phase d'état : toux ± expectorations muco-purulentes parfois striées de sang." },
      { id: "E", text: "Phase d'état : asthénie et amaigrissement rapides, sueurs nocturnes, fièvre à 39–40 °C." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Pneumonie caséeuse de l'adulte jeune non VIH : phase de début — tableau brutal rappelant une pneumonie aiguë bactérienne (fièvre à 39–40 °C, frissons, AEG profonde) ; phase d'état après 2–3 jours — dyspnée intense angoissante, toux ± expectorations muco-purulentes parfois striées de sang, asthénie et amaigrissement rapides, sueurs nocturnes, fièvre à 39–40 °C.",
    trap: "Pneumonie caséeuse : début pseudo-pneumonique brutal (fièvre 39–40 °C, frissons, AEG) puis après 2–3 jours dyspnée intense angoissante, toux ± expectorations muco-purulentes parfois striées de sang, amaigrissement rapide et sueurs nocturnes."
  },

  /* ===== tpa-22 : Pneumonie caséeuse — examen physique (choix multiples) ===== */
  {
    id: "tpa-22",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant l'examen physique et la présentation clinique de la pneumonie caséeuse de l'adulte jeune non VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Température à 39–40 °C ; pâleur et cyanose des extrémités ; signes d'IRA." },
      { id: "B", text: "Pas d'herpès labial ; syndrome de condensation selon l'étendue des lésions." },
      { id: "C", text: "Atteinte extra-thoracique possible : ganglionnaire, cutanée, ostéo-articulaire." },
      { id: "D", text: "La présence d'un herpès labial est typique et plaide pour une pneumonie caséeuse." },
      { id: "E", text: "Le tableau est celui d'une pneumonie aiguë bactérienne non améliorée sous traitement antibiotique." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Examen physique : température à 39–40 °C, pâleur et cyanose des extrémités, signes d'IRA, pas d'herpès labial, syndrome de condensation selon l'étendue des lésions, atteinte extra-thoracique possible (ganglionnaire, cutanée, ostéo-articulaire). NB : tableau de pneumonie aiguë bactérienne non améliorée sous traitement antibiotique.",
    trap: "Pneumonie caséeuse : pas d'herpès labial (contrairement à la pneumonie aiguë bactérienne) ; penser devant une pneumonie aiguë qui ne s'améliore pas sous antibiotiques."
  },

  /* ===== tpa-23 : Pneumonie caséeuse — radiographie thoracique (choix unique) ===== */
  {
    id: "tpa-23",
    courseId: "tuberculoses-aigues",
    type: "single",
    question: "Concernant la radiographie thoracique de la pneumonie caséeuse, laquelle des propositions suivantes est exacte ?",
    options: [
      { id: "A", text: "Elle montre une opacité alvéolaire systématisée à contours flous, parsemée de zones moins denses, parfois creusées de cavités, rétractiles, parfois associée à des nodules de voisinage ou controlatéraux." },
      { id: "B", text: "Elle montre une opacité alvéolaire systématisée à contours nets, non rétractile, sans cavité ni nodule." },
      { id: "C", text: "Elle montre des micronodules de 1,5 à 3 mm uniformément répartis dans les deux champs." },
      { id: "D", text: "Elle est strictement normale dans tous les cas." },
      { id: "E", text: "Elle montre uniquement des nodules isolés de voisinage, sans opacité alvéolaire." }
    ],
    answers: ["A"],
    explanation: "Radiographie thoracique de la pneumonie caséeuse : opacité alvéolaire systématisée à contours flous, parsemée de zones moins denses, parfois creusées de cavités, rétractiles, parfois nodules de voisinage ou controlatéraux. À l'inverse, la pneumonie aiguë bactérienne donne une opacité alvéolaire systématisée non rétractile.",
    trap: "Pneumonie caséeuse = opacité alvéolaire systématisée, contours flous, zones moins denses, cavités possibles, rétractile, nodules de voisinage/controlatéraux ; la pneumonie bactérienne est non rétractile."
  },

  /* ===== tpa-24 : Pneumonie caséeuse — bilan (choix multiples) ===== */
  {
    id: "tpa-24",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant le bilan d'une pneumonie caséeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "IDR à la tuberculine souvent positive ; une IDRt négative n'élimine pas le diagnostic." },
      { id: "B", text: "Bacilloscopie : recherche de BK dans les sécrétions bronchiques (expectorations, tubage gastrique ou aspiration bronchique), souvent positive." },
      { id: "C", text: "Interrogatoire : contage récent avec un tuberculeux dans l'entourage, antécédent de tuberculose, vaccination BCG ancienne ou absente ; examen physique : recherche d'autres localisations et d'un terrain favorisant." },
      { id: "D", text: "Une IDRt négative élimine formellement le diagnostic de pneumonie caséeuse." },
      { id: "E", text: "Autres examens : NFS, VS, glycémie, ASAT, ALAT, sérologie VIH." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Bilan : IDR à la tuberculine souvent positive ; IDRt négative n'élimine pas le diagnostic. Bacilloscopie : recherche de BK dans les sécrétions bronchiques (expectorations, tubage gastrique ou aspiration bronchique), souvent positive. Interrogatoire : contage récent (tuberculeux dans l'entourage), antécédent de tuberculose, vaccination BCG ancienne ou absente. Examen physique : recherche d'autres localisations, recherche de terrain favorisant. Autres : NFS, VS, glycémie, ASAT, ALAT, sérologie VIH.",
    trap: "IDRt négative n'élimine pas la pneumonie caséeuse ; la bacilloscopie dans les sécrétions bronchiques est souvent positive ; ne pas oublier NFS, VS, glycémie, ASAT/ALAT et sérologie VIH."
  },

  /* ===== tpa-25 : Pneumonie caséeuse — évolution (choix multiples) ===== */
  {
    id: "tpa-25",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant l'évolution de la pneumonie caséeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Elle dépend de la précocité du traitement." },
      { id: "B", text: "Favorable si traitement précoce : régression progressive des signes cliniques ; évolution radiologique plus tardive avec tendance à l'excavation et à la rétraction du foyer pneumonique." },
      { id: "C", text: "Favorable si traitement précoce : possibilité de séquelle avec risque de complications tardives (surinfection, hémoptysie)." },
      { id: "D", text: "En l'absence de traitement ou en cas de traitement tardif, l'évolution est toujours favorable et sans complication." },
      { id: "E", text: "Défavorable (traitement tardif ou absent) : mort en 3–4 semaines, pyopneumothorax traînant, dissémination hématogène avec localisation méningée." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Évolution dépendant de la précocité du traitement. Favorable si traitement précoce : régression progressive des signes cliniques ; évolution radiologique plus tardive avec tendance à l'excavation et à la rétraction du foyer pneumonique ; possibilité de séquelle avec risque de complications tardives (surinfection, hémoptysie). Défavorable (complications) si traitement tardif ou absent : mort dans 3–4 semaines, pyopneumothorax traînant, dissémination hématogène avec localisation méningée.",
    trap: "Pneumonie caséeuse traitée précocement : régression clinique puis radio plus tardive (excavation, rétraction) ; risque de séquelles (surinfection, hémoptysie) ; sans traitement : mort en 3–4 semaines, pyopneumothorax, dissémination méningée."
  },

  /* ===== tpa-26 : Pneumonie caséeuse — formes cliniques et diagnostic différentiel (choix multiples) ===== */
  {
    id: "tpa-26",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant les formes cliniques de la pneumonie caséeuse et son diagnostic différentiel, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Forme du nourrisson non vacciné : suite à un contage massif, détresse respiratoire aiguë ± signes abdominaux, neurologiques, AEG ; pronostic réservé." },
      { id: "B", text: "Autres formes : manifestations extra-pulmonaires (méningite, péricardite, atteinte ganglionnaire), formes atypiques (début subaigu, progressif voire latent), forme associée à l'infection VIH." },
      { id: "C", text: "Diagnostic différentiel : pneumonie aiguë bactérienne (herpès labial, hyperleucocytose ; radio : opacité alvéolaire systématisée non rétractile ; bonne évolution sous antibiotique)." },
      { id: "D", text: "Devant un trouble de ventilation (atélectasie), seules les causes tuberculeuses sont évoquées." },
      { id: "E", text: "Diagnostic différentiel d'un trouble de ventilation (atélectasie) : corps étranger intrabronchique, tumeur endobronchique, infarctus pulmonaire surinfecté, hémopathie maligne." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Formes cliniques : forme du nourrisson non vacciné (contage massif, détresse respiratoire aiguë ± signes abdominaux, neurologiques, AEG ; pronostic réservé) ; formes à manifestations extra-pulmonaires (méningite, péricardite, atteinte ganglionnaire...) ; formes atypiques (début subaigu, progressif voire latent) ; forme associée à l'infection VIH. Diagnostic différentiel : pneumonie aiguë bactérienne (clinique : herpès labial, hyperleucocytose ; radiologie : opacité alvéolaire systématisée non rétractile ; bonne évolution sous antibiotique) ; trouble de ventilation (atélectasie) : corps étranger intrabronchique, tumeur endobronchique, infarctus pulmonaire surinfecté, hémopathie maligne.",
    trap: "Nourrisson non vacciné : forme grave (détresse respiratoire aiguë, signes abdominaux/neurologiques) ; DD de la pneumonie caséeuse : pneumonie bactérienne (herpès labial, hyperleucocytose, non rétractile) et atélectasie (corps étranger, tumeur, infarctus surinfecté, hémopathie)."
  },

  /* ===== tpa-27 : Bronchopneumonie tuberculeuse — phtisie galopante (choix multiples) ===== */
  {
    id: "tpa-27",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant la bronchopneumonie tuberculeuse (phtisie galopante), quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "C'est une atteinte bacillaire de plusieurs lobules pulmonaires par voie bronchogène évoluant spontanément vers le ramollissement et la caséification." },
      { id: "B", text: "Clinique : début brusque ; fièvre avec sueurs nocturnes et AEG ; dyspnée avec signes d'IRA ; toux productive avec expectorations purulentes ; hémoptysie parfois." },
      { id: "C", text: "Examen physique : cyanose ; râles ronflants, crépitants ou sous-crépitants sans signes en foyer ; examen complet à la recherche d'autres localisations." },
      { id: "D", text: "Radiographie : nodules disséminés ± denses, de taille variable, confluents et parfois excavés ; IDRt souvent positive ; VS accélérée ; NFS sans hyperleucocytose à PNN ; bacilloscopie (BK à l'ED + culture dans les sécrétions bronchiques) confirmant le diagnostic." },
      { id: "E", text: "La NFS montre constamment une hyperleucocytose à polynucléaires neutrophiles et la radiographie ne comporte jamais de nodules excavés." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "La bronchopneumonie tuberculeuse (phtisie galopante) est une atteinte bacillaire de plusieurs lobules pulmonaires par voie bronchogène, évoluant spontanément vers le ramollissement et la caséification. Clinique : début brusque ; signes généraux — fièvre avec sueurs nocturnes et AEG ; signes fonctionnels — dyspnée avec signes d'IRA, toux productive avec expectorations purulentes, hémoptysie parfois. Examen physique : cyanose, râles ronflants, crépitants ou sous-crépitants sans signes en foyer ; examen complet à la recherche d'autres localisations. Paraclinique : radiographie — nodules disséminés ± denses, de taille variable, confluents et parfois excavés ; IDRt souvent positive ; VS accélérée, NFS sans hyperleucocytose à PNN ; bacilloscopie — mise en évidence de BK (ED + culture) dans les sécrétions bronchiques confirmant le diagnostic (+++).",
    trap: "Phtisie galopante = atteinte de plusieurs lobules par voie bronchogène, nodules disséminés ± denses, taille variable, confluents/parfois excavés ; VS accélérée mais PAS d'hyperleucocytose à PNN ; BK dans les sécrétions bronchiques confirme le diagnostic."
  },

  /* ===== tpa-28 : Phtisie galopante — évolution et diagnostic différentiel (choix multiples) ===== */
  {
    id: "tpa-28",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant l'évolution et le diagnostic différentiel de la bronchopneumonie tuberculeuse (phtisie galopante), quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Évolution favorable si traitement précoce : régression des signes cliniques et radiologiques." },
      { id: "B", text: "En l'absence de traitement précoce : évolution défavorable, mort par hémoptysie, asphyxie ou dissémination." },
      { id: "C", text: "Diagnostic différentiel : bronchopneumonie aiguë non tuberculeuse d'origine bactérienne (staphylocoque, Klebsiella) ou virale (grippe maligne)." },
      { id: "D", text: "Diagnostic différentiel : origine mycosique (aspergillose pulmonaire invasive [API]) ou toxique." },
      { id: "E", text: "La phtisie galopante guérit spontanément en quelques jours, sans traitement." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "Évolution de la phtisie galopante : elle dépend de la précocité du traitement. Favorable si traitement précoce : régression des signes cliniques et radiologiques. Défavorable en l'absence de traitement précoce : mort par hémoptysie, asphyxie ou dissémination. Diagnostic différentiel : bronchopneumonie aiguë non tuberculeuse d'origine bactérienne (staphylocoque, Klebsiella), virale (grippe maligne), mycosique (aspergillose pulmonaire invasive [API]) ou toxique.",
    trap: "Phtisie galopante : pronostic lié à la précocité du traitement ; sans traitement précoce → mort par hémoptysie, asphyxie ou dissémination ; DD : bactéries (staphylocoque, Klebsiella), virus (grippe maligne), aspergillose invasive, toxique."
  },

  /* ===== tpa-29 : Traitement — buts, schémas, traitement adjuvant (choix multiples) ===== */
  {
    id: "tpa-29",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant le traitement des tuberculoses pulmonaires aiguës, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Buts : guérir le patient, éviter les séquelles, rompre le cycle de transmission du BK, réduire la mortalité." },
      { id: "B", text: "Régime : TB pulmonaire quelle que soit la sévérité 2 RHZE / 4 RH ; autres TB extra-pulmonaires (ostéo-articulaire, neuro-méningée, miliaire) 2 RHZE / 7 RH." },
      { id: "C", text: "En cas d'atteinte tuberculeuse multifocale, il faut traiter avec le régime adapté à la forme la plus sévère." },
      { id: "D", text: "Traitement adjuvant : oxygénothérapie (hypoxémie) ; supplémentation en vitamine B6 (dénutris, alcooliques, diabétiques, insuffisants rénaux, femmes enceintes) ; corticothérapie (miliaire dyspnéisante, forme neuro-méningée, péricardite) ; traitement local (pleurésie, pneumothorax...)." },
      { id: "E", text: "Le régime de la TB pulmonaire quelle que soit la sévérité comporte une phase intensive de 2 mois par RHZE et une phase de continuation de 7 mois par RH." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "Buts : guérir le patient, éviter les séquelles, rompre le cycle de transmission du BK, réduire la mortalité. Antibacillaires : TB pulmonaire quelle que soit la sévérité → phase intensive 2 RHZE, phase de continuation 4 RH ; autres TB extra-pulmonaires (TB ostéo-articulaire, TB neuro-méningée, TB miliaire) → 2 RHZE / 7 RH. NB : en cas d'atteinte tuberculeuse multifocale, il faut traiter avec le régime adapté à la forme la plus sévère. Traitement adjuvant : oxygénothérapie (hypoxémie) ; supplémentation en vitamine B6 (dénutris, alcooliques, diabétiques, insuffisants rénaux, femmes enceintes) ; corticothérapie (miliaire dyspnéisante et forme neuro-méningée, péricardite) ; traitement local (pleurésie, pneumothorax...).",
    trap: "TB pulmonaire quelle que soit la sévérité = 2 RHZE / 4 RH (6 mois) ; TB extra-pulmonaires (ostéo-articulaire, neuro-méningée, miliaire) = 2 RHZE / 7 RH (9 mois) ; atteinte multifocale → régime de la forme la plus sévère."
  },

  /* ===== tpa-30 : Indications, prévention et conclusion (choix multiples) ===== */
  {
    id: "tpa-30",
    courseId: "tuberculoses-aigues",
    type: "multiple",
    question: "Concernant les indications thérapeutiques, la prévention et la conclusion des tuberculoses pulmonaires aiguës, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Miliaire tuberculeuse : régime de 9 mois (2 RHZE / 7 RH) ± corticothérapie orale (dyspnée) et oxygénothérapie (hypoxémie)." },
      { id: "B", text: "Pneumonie et bronchopneumonie tuberculeuses : régime de 6 mois (2 RHZE / 4 RH)." },
      { id: "C", text: "Prévention : dépistage systématique, information-éducation-communication (IEC), vaccination BCG, chimioprophylaxie des sujets à risque, amélioration des conditions de vie." },
      { id: "D", text: "Conclusion : urgences diagnostiques et thérapeutiques ; non-amélioration sous traitement antibiotique banal ; traitement à instaurer en urgence sans attendre la confirmation si le tableau est évocateur ; complications fréquentes pouvant mettre en jeu le pronostic vital en cas de retard ou d'absence de traitement adéquat." },
      { id: "E", text: "La corticothérapie est systématique dans la pneumonie caséeuse et formellement contre-indiquée dans la miliaire dyspnéisante." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "Indications : miliaire tuberculeuse — régime de 9 mois (2 RHZE / 7 RH) ± corticothérapie orale (dyspnée) et oxygénothérapie (hypoxémie) ; pneumonie et bronchopneumonie tuberculeuses — régime de 6 mois (2 RHZE / 4 RH). Prévention : dépistage systématique, IEC, vaccination BCG, chimioprophylaxie des sujets à risque, amélioration des conditions de vie. Conclusion : les tuberculoses pulmonaires aiguës sont des urgences diagnostiques et thérapeutiques ; caractères communs — non-amélioration sous traitement antibiotique banal, traitement à instaurer en urgence sans attendre la confirmation si le tableau est évocateur, complications fréquentes pouvant mettre en jeu le pronostic vital en cas de retard ou d'absence de traitement adéquat (+++).",
    trap: "Miliaire = 9 mois (2 RHZE / 7 RH) ± corticothérapie orale (dyspnée) et oxygénothérapie ; pneumonie et bronchopneumonie = 6 mois (2 RHZE / 4 RH) ; ne pas retarder le traitement devant une suspicion de TP aiguë."
  },

  /* ===== tpc-01 : Définition de la TPC (choix unique) ===== */
  {
    id: "tpc-01",
    courseId: "tuberculose-commune",
    type: "single",
    question: "Parmi les propositions suivantes concernant la tuberculose pulmonaire commune (TPC), laquelle est exacte ?",
    options: [
      { id: "A", text: "C'est l'ensemble des manifestations liées à une atteinte parenchymateuse pulmonaire d'origine tuberculeuse, en dehors de la primo-infection tuberculeuse et des formes aiguës de tuberculose." },
      { id: "B", text: "Elle correspond par définition à la primo-infection tuberculeuse (PIT) elle-même." },
      { id: "C", text: "Elle regroupe exclusivement les formes aiguës de la tuberculose pulmonaire." },
      { id: "D", text: "Elle est définie par une atteinte pleurale isolée d'origine tuberculeuse." },
      { id: "E", text: "Elle survient uniquement chez le sujet immunodéprimé." }
    ],
    answers: ["A"],
    explanation: "La tuberculose pulmonaire commune (TPC) est l'ensemble des manifestations liées à une atteinte parenchymateuse pulmonaire d'origine tuberculeuse, en dehors de la primo-infection tuberculeuse et des formes aiguës de tuberculose. Elle est encore appelée tuberculose post-primaire, représente la forme la plus « classique » de tuberculose maladie et apparaît habituellement des années, parfois des décennies après la PIT.",
    trap: "TPC = atteinte parenchymateuse pulmonaire tuberculeuse en dehors de la PIT et des formes aiguës ; encore appelée tuberculose post-primaire."
  },

  /* ===== tpc-02 : Place de la TPC (choix multiples) ===== */
  {
    id: "tpc-02",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant la place de la TPC parmi les tuberculoses, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Elle survient habituellement dans les jours ou les semaines qui suivent immédiatement la PIT." },
      { id: "B", text: "Elle est encore appelée tuberculose post-primaire." },
      { id: "C", text: "Elle représente la forme la plus « classique » de tuberculose maladie." },
      { id: "D", text: "Elle apparaît habituellement des années, parfois des décennies après la PIT." },
      { id: "E", text: "Elle se définit en dehors de la primo-infection tuberculeuse et des formes aiguës de tuberculose." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "La TPC, encore appelée tuberculose post-primaire, est la forme la plus « classique » de tuberculose maladie. Elle apparaît habituellement des années, parfois des décennies après la PIT, et se définit en dehors de la primo-infection tuberculeuse et des formes aiguës de tuberculose. Elle ne survient donc pas dans les jours ou les semaines suivant immédiatement la PIT.",
    trap: "TPC = tuberculose post-primaire, forme la plus classique de tuberculose maladie, se déclarant des années parfois des décennies après la PIT."
  },

  /* ===== tpc-03 : Physiopathologie — formation de la caverne (choix unique) ===== */
  {
    id: "tpc-03",
    courseId: "tuberculose-commune",
    type: "single",
    question: "Concernant la physiopathologie de la TPC, laquelle des propositions suivantes est exacte ?",
    options: [
      { id: "A", text: "Les lésions de la TPC se forment exclusivement à partir d'un foyer primaire, à l'exclusion de tout foyer secondaire." },
      { id: "B", text: "Au niveau des lésions initiales, les bacilles se multiplient, le caséum se liquéfie et il se forme une cavité ou caverne contenant une grande quantité de BK+++." },
      { id: "C", text: "Le caséum se fibrose d'emblée et la caverne reste fermée, sans communication avec les bronches." },
      { id: "D", text: "La caverne s'ouvre dans une bronche de drainage et permet une dissémination exclusivement lymphatique des bacilles." },
      { id: "E", text: "La caverne contient une faible quantité de BK, ce qui explique la pauvreté bacillaire de la TPC." }
    ],
    answers: ["B"],
    explanation: "Les lésions observées au cours de la TPC sont formées à partir de foyer(s) secondaire(s) et/ou primaire(s). Au niveau de ces lésions initiales, les bacilles se multiplient, le caséum se liquéfie et il se forme une cavité ou caverne contenant une grande quantité de BK+++. Cette caverne s'ouvre dans une bronche de drainage et permet la dissémination des bacilles par voie bronchogène.",
    trap: "Physiopathologie : foyers secondaires et/ou primaires → multiplication des bacilles → liquéfaction du caséum → caverne riche en BK+++ → bronche de drainage → dissémination bronchogène."
  },

  /* ===== tpc-04 : Physiopathologie — foyers et dissémination (choix multiples) ===== */
  {
    id: "tpc-04",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant la physiopathologie de la tuberculose pulmonaire commune, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Les lésions observées au cours de la TPC sont formées à partir de foyer(s) secondaire(s) et/ou primaire(s)." },
      { id: "B", text: "La caverne permet la dissémination des bacilles par voie hématogène exclusive." },
      { id: "C", text: "Au niveau des lésions initiales, les bacilles se multiplient et le caséum se liquéfie." },
      { id: "D", text: "Il se forme une cavité ou caverne contenant une grande quantité de BK+++." },
      { id: "E", text: "La caverne s'ouvre dans une bronche de drainage, permettant la dissémination bronchogène des bacilles." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "Les lésions de la TPC se forment à partir de foyer(s) secondaire(s) et/ou primaire(s). Les bacilles se multiplient, le caséum se liquéfie et il se forme une cavité ou caverne contenant une grande quantité de BK+++. Cette caverne s'ouvre dans une bronche de drainage et permet la dissémination des bacilles par voie bronchogène.",
    trap: "Dans la TPC, la caverne s'ouvre dans une bronche de drainage : la dissémination est bronchogène, pas hématogène exclusive."
  },

  /* ===== tpc-05 : Interrogatoire et terrain (choix multiples) ===== */
  {
    id: "tpc-05",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant l'interrogatoire au cours de la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Il recherche le statut vaccinal par le BCG." },
      { id: "B", text: "Il recherche des antécédents personnels de tuberculose, quelle que soit leur localisation (PIT, pleurésie, TPC...)." },
      { id: "C", text: "Une aménorrhée secondaire chez une femme en âge de procréation n'a aucune valeur évocatrice." },
      { id: "D", text: "Il recherche un contage tuberculeux dans le milieu familial ou professionnel." },
      { id: "E", text: "Il recherche un terrain favorisant : éthylisme, diabète, corticothérapie au long cours, IRCT..." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "L'interrogatoire recherche un contexte évocateur : statut vaccinal par le BCG ; antécédents personnels de tuberculose quelle que soit sa localisation (PIT, pleurésie, TPC...) ; contage tuberculeux dans le milieu familial ou professionnel ; existence d'un FDR (terrain favorisant : éthylisme, diabète, corticothérapie au long cours, IRCT...). NB : une aménorrhée secondaire chez une femme en âge de procréation est un élément évocateur de l'affection tuberculeuse.",
    trap: "Aménorrhée secondaire chez une femme en âge de procréer = élément évocateur de tuberculose ; ne pas oublier BCG, antécédents, contage et FDR."
  },

  /* ===== tpc-06 : Début et signes généraux (choix multiples) ===== */
  {
    id: "tpc-06",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant le début et les signes généraux de la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le début est insidieux." },
      { id: "B", text: "L'évolution est progressive sur plusieurs semaines à plusieurs mois (maladie tuberculeuse chronique)." },
      { id: "C", text: "Il n'existe pas de symptôme spécifique." },
      { id: "D", text: "La TPC débute brutalement par une fièvre à 40 °C avec frissons, réalisant un tableau pseudo-pneumonique aigu." },
      { id: "E", text: "On peut observer une AEG avec asthénie physique et psychique, anorexie et amaigrissement rapide et important, une fébricule à prédominance nocturne et des sueurs nocturnes." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "La TPC débute de façon insidieuse et évolue progressivement sur plusieurs semaines à plusieurs mois (maladie tuberculeuse chronique). Il n'existe pas de symptôme spécifique. Les signes généraux sont : AEG avec asthénie (physique et psychique), anorexie, amaigrissement (rapide et important) ; fébricule à prédominance nocturne ; sueurs nocturnes.",
    trap: "TPC = début insidieux, évolution chronique progressive, pas de symptôme spécifique ; un tableau brutal pseudo-pneumonique fébrile correspond aux formes aiguës."
  },

  /* ===== tpc-07 : Signes fonctionnels (choix multiples) ===== */
  {
    id: "tpc-07",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant les signes fonctionnels de la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Toux chronique ± expectorations muco-purulentes." },
      { id: "B", text: "Hémoptysie pouvant aller de la simple expectoration hémoptoïque à l'hémoptysie grave." },
      { id: "C", text: "Dyspnée généralement tardive." },
      { id: "D", text: "La dyspnée est habituellement constante et inaugurale." },
      { id: "E", text: "Une hémoptysie, même minime, exclut le diagnostic de TPC." }
    ],
    answers: ["A", "B", "C"],
    explanation: "Les signes fonctionnels de la TPC sont : une toux chronique ± expectorations muco-purulentes ; une hémoptysie pouvant aller du simple expectoration hémoptoïque à l'hémoptysie grave ; une dyspnée généralement tardive.",
    trap: "Signes fonctionnels = toux chronique, hémoptysie d'expression variable (du simple expectoration hémoptoïque à l'hémoptysie grave), dyspnée tardive ; l'hémoptysie n'exclut pas la TPC."
  },

  /* ===== tpc-08 : Examen pleuro-pulmonaire (choix unique) ===== */
  {
    id: "tpc-08",
    courseId: "tuberculose-commune",
    type: "single",
    question: "Concernant l'examen pleuro-pulmonaire au cours de la TPC, laquelle des propositions suivantes est exacte ?",
    options: [
      { id: "A", text: "Il est constamment anormal, avec un syndrome cavitaire dans tous les cas." },
      { id: "B", text: "Un examen pleuro-pulmonaire normal élimine le diagnostic de TPC." },
      { id: "C", text: "Il est le plus souvent normal ; un examen normal contrastant avec la richesse de la symptomatologie fonctionnelle et l'étendue des lésions radiologiques est très évocateur de la TPC." },
      { id: "D", text: "Il ne retrouve jamais de syndrome pleural liquidien ou gazeux." },
      { id: "E", text: "L'examen complet ne doit pas rechercher de signes de dissémination." }
    ],
    answers: ["C"],
    explanation: "L'examen apprécie l'état général : le poids, la température, le degré d'asthénie et de dénutrition. L'examen pleuro-pulmonaire est le plus souvent normal ; un examen normal contrastant avec la richesse de la symptomatologie fonctionnelle et l'étendue des lésions radiologiques est très évocateur de la TPC. Dans les formes étendues avec dégâts parenchymateux majeurs, on peut retrouver un syndrome de condensation ou un syndrome cavitaire. Un syndrome pleural liquidien ou gazeux est possible en cas de pleurésie ou de pneumothorax associés. L'examen complet doit rechercher des signes de dissémination : méningite, adénopathies périphériques, atteinte uro-génitale.",
    trap: "Examen pleuro-pulmonaire souvent normal dans la TPC : le contraste avec une symptomatologie fonctionnelle riche et des lésions radiologiques étendues est très évocateur."
  },

  /* ===== tpc-09 : Examen physique — formes étendues et dissémination (choix multiples) ===== */
  {
    id: "tpc-09",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant l'examen physique de la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "L'examen apprécie l'état général : le poids, la température, le degré d'asthénie et de dénutrition." },
      { id: "B", text: "Dans les formes étendues avec dégâts parenchymateux majeurs, on peut retrouver un syndrome de condensation ou un syndrome cavitaire." },
      { id: "C", text: "Un syndrome pleural liquidien ou gazeux est possible en cas de pleurésie ou de pneumothorax associés." },
      { id: "D", text: "L'examen complet doit rechercher des signes de dissémination : méningite, adénopathies périphériques, atteinte uro-génitale." },
      { id: "E", text: "Toute symptomatologie respiratoire persistante doit d'abord être traitée par antibiotiques plusieurs mois avant de réaliser une radiographie thoracique." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "L'examen apprécie l'état général (poids, température, degré d'asthénie et de dénutrition). L'examen pleuro-pulmonaire est le plus souvent normal ; dans les formes étendues avec dégâts parenchymateux majeurs, syndrome de condensation ou syndrome cavitaire possible ; syndrome pleural liquidien ou gazeux possible en cas de pleurésie ou de pneumothorax associés. L'examen complet recherche des signes de dissémination : méningite, adénopathies périphériques, atteinte uro-génitale. Toute symptomatologie respiratoire persistante doit faire pratiquer une radiographie du thoracique.",
    trap: "Devant toute symptomatologie respiratoire persistante → radiographie thoracique ; l'examen complet recherche une dissémination méningée, ganglionnaire périphérique ou uro-génitale."
  },

  /* ===== tpc-10 : Radiographie thoracique — caractères généraux (choix multiples) ===== */
  {
    id: "tpc-10",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant la radiographie thoracique au cours de la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Les anomalies radiologiques sont spécifiques de la TPC et permettent à elles seules d'affirmer le diagnostic." },
      { id: "B", text: "Les anomalies sont polymorphes, souvent évocatrices mais non spécifiques." },
      { id: "C", text: "On décrit schématiquement 3 types de lésions : nodules, infiltrats et caverne (lésion excavée)." },
      { id: "D", text: "Ces lésions peuvent être isolées, mais elles sont le plus souvent associées." },
      { id: "E", text: "Elles sont généralement situées dans les segments supérieurs et postérieurs." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "Les anomalies rencontrées au cours de la TPC sont polymorphes, souvent évocatrices mais non spécifiques. On décrit schématiquement 3 types de lésions : nodules, infiltrats et caverne (lésion excavée). Ces lésions peuvent être isolées mais le plus souvent associées. Elles sont généralement situées dans les segments supérieurs et postérieurs.",
    trap: "Radio TPC : anomalies polymorphes, évocatrices mais non spécifiques ; nodules, infiltrats, caverne ; souvent associées ; segments supérieurs et postérieurs."
  },

  /* ===== tpc-11 : Lésions élémentaires radiologiques (choix unique) ===== */
  {
    id: "tpc-11",
    courseId: "tuberculose-commune",
    type: "single",
    question: "Parmi les propositions suivantes concernant les lésions élémentaires radiologiques de la TPC, laquelle est exacte ?",
    options: [
      { id: "A", text: "La caverne est une lésion condensante non excavée." },
      { id: "B", text: "Nodules, infiltrats et caverne ne sont jamais associés au cours de la TPC." },
      { id: "C", text: "Les lésions siègent habituellement dans les bases pulmonaires." },
      { id: "D", text: "La caverne est une lésion excavée ; nodules, infiltrats et caverne peuvent être associés et siègent généralement dans les segments supérieurs et postérieurs." },
      { id: "E", text: "La radiographie thoracique ne montre jamais d'infiltrats au cours de la TPC." }
    ],
    answers: ["D"],
    explanation: "Les lésions élémentaires radiologiques de la TPC sont les nodules, les infiltrats et la caverne (lésion excavée). Ces lésions peuvent être isolées mais le plus souvent associées, et siègent généralement dans les segments supérieurs et postérieurs.",
    trap: "Caverne = lésion excavée ; nodules, infiltrats et caverne sont souvent associés dans les segments supérieurs et postérieurs."
  },

  /* ===== tpc-12 : TDM thoracique — indications et apport (choix multiples) ===== */
  {
    id: "tpc-12",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant la TDM thoracique dans la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Elle n'est pas systématique ; elle est indiquée dans certaines situations posant des problèmes de diagnostic." },
      { id: "B", text: "Elle est systématique chez tout patient ayant une TPC et remplace la radiographie thoracique." },
      { id: "C", text: "Elle permet de mieux caractériser les images." },
      { id: "D", text: "Elle peut objectiver des lésions invisibles sur la radiographie thoracique : verre dépoli, images d'arbre en bourgeon, nodules centro-lobulaires, condensations alvéolaires et/ou cavernes." },
      { id: "E", text: "Les images d'arbre en bourgeon sont un signe de bronchiolite cellulaire." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "La TDM thoracique n'est pas systématique. Elle est indiquée dans certaines situations posant des problèmes de diagnostic. Elle permet de mieux caractériser les images et d'objectiver des lésions invisibles sur la radiographie thoracique : verre dépoli ; images d'arbre en bourgeon (signe de bronchiolite cellulaire) ; nodules centro-lobulaires ; condensations alvéolaires et/ou cavernes.",
    trap: "TDM thoracique non systématique ; arbre en bourgeon = signe de bronchiolite cellulaire ; verre dépoli, nodules centro-lobulaires, condensations alvéolaires et/ou cavernes."
  },

  /* ===== tpc-13 : TDM thoracique — aspects lésionnels (choix multiples) ===== */
  {
    id: "tpc-13",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant les lésions observées à la TDM thoracique dans la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "L'association d'infiltrats lobaires supérieurs, d'une caverne lobaire supérieure et de micronodules bronchogènes est évocatrice d'une TPC." },
      { id: "B", text: "Les micronodules bronchogènes peuvent être objectivés à la TDM." },
      { id: "C", text: "La TDM thoracique est systématique et doit être réalisée chez tous les patients suspects de TPC." },
      { id: "D", text: "La TDM peut montrer des condensations alvéolaires et/ou des cavernes." },
      { id: "E", text: "Les images d'arbre en bourgeon sont un signe de bronchiolite cellulaire." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "La TDM thoracique n'est pas systématique ; elle est indiquée dans certaines situations posant des problèmes de diagnostic. Elle permet de mieux caractériser les images et d'objectiver des lésions invisibles sur la radiographie thoracique : verre dépoli, images d'arbre en bourgeon (signe de bronchiolite cellulaire), nodules centro-lobulaires, condensations alvéolaires et/ou cavernes. L'association d'infiltrats lobaires supérieurs, d'une caverne lobaire supérieure et de micronodules bronchogènes est évocatrice de la TPC.",
    trap: "TDM non systématique ; elle précise les images (verre dépoli, arbre en bourgeon = bronchiolite cellulaire, nodules centro-lobulaires, condensations alvéolaires et/ou cavernes)."
  },

  /* ===== tpc-14 : Bactériologie — confirmation et prélèvements (choix multiples) ===== */
  {
    id: "tpc-14",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant la bactériologie de la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Seul l'isolement et l'identification du Mycobacterium tuberculosis confirment le diagnostic (+++)." },
      { id: "B", text: "Les prélèvements des sécrétions bronchiques sont à privilégier (+++) : expectorations, tubage gastrique, aspiration trachéale ou trachéo-bronchique (patients intubés), aspiration bronchique guidée par bronchoscope vers le territoire le plus atteint." },
      { id: "C", text: "Les expectorations post-bronchoscopie ont un taux de positivité élevé." },
      { id: "D", text: "Les prélèvements respiratoires doivent être uniques et réservés aux patients fébriles." },
      { id: "E", text: "Les techniques d'identification du BK comprennent l'examen direct sur frottis (bacilloscopies), la culture sur milieux spécifiques (solide et liquide) et GeneXpert." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Seul l'isolement et l'identification du Mycobacterium tuberculosis confirme le diagnostic +++. Le prélèvement des sécrétions bronchiques est capital +++ : expectorations (3 BK dans les expectorations), tubage gastrique, aspiration trachéale ou trachéo-bronchique (chez les patients intubés), aspiration bronchique guidée par un bronchoscope vers le territoire le plus atteint (NB : intérêt des expectorations post-bronchoscopie, taux de positivité élevé). Techniques d'identification du BK : examen direct sur frottis (bacilloscopies) ; culture sur milieux spécifiques (solide et liquide) ; GeneXpert — souvent positifs.",
    trap: "Bactériologie TPC : isolement et identification de Mycobacterium tuberculosis = certitude ; sécrétions bronchiques privilégiées +++ ; 3 BK dans les expectorations ; ED, culture et GeneXpert souvent positifs."
  },

  /* ===== tpc-15 : Prélèvements — règles et sites extra-pulmonaires (choix multiples) ===== */
  {
    id: "tpc-15",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant les prélèvements dans la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Les prélèvements respiratoires doivent être systématiques, multiples et répétés (+++)." },
      { id: "B", text: "En cas de localisations extra-pulmonaires associées, réaliser des prélèvements en fonction de l'organe atteint (liquide pleural, ascite, LCR...) pour augmenter les chances d'isoler le BK, surtout si les prélèvements respiratoires ne sont pas contributifs." },
      { id: "C", text: "Les prélèvements sont adressés au laboratoire de mycobactériologie." },
      { id: "D", text: "Les expectorations font partie des prélèvements des sécrétions bronchiques, avec 3 BK dans les expectorations." },
      { id: "E", text: "En cas de prélèvements respiratoires non contributifs, aucun prélèvement d'un autre site n'est utile." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "Les prélèvements respiratoires doivent être systématiques, multiples et répétés +++. En cas de localisations extra-pulmonaires associées, il faut réaliser des prélèvements en fonction de l'organe atteint (liquide pleural, ascite, LCR...) pour augmenter les chances d'isoler le BK, surtout si les prélèvements respiratoires ne sont pas contributifs. Les prélèvements sont adressés au laboratoire de mycobactériologie. Les expectorations font partie des prélèvements des sécrétions bronchiques (3 BK dans les expectorations).",
    trap: "Prélèvements systématiques, multiples et répétés +++ ; si localisations extra-pulmonaires, prélever le site atteint (plèvre, ascite, LCR...) ; adresser au laboratoire de mycobactériologie."
  },

  /* ===== tpc-16 : Histologie (choix multiples) ===== */
  {
    id: "tpc-16",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant l'histologie de la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La biopsie bronchique n'a aucun intérêt endoscopique ou histologique." },
      { id: "B", text: "La biopsie bronchique par bronchoscopie peut montrer des aspects endoscopiques évocateurs : granulations blanchâtres avec muqueuse inflammatoire, sécrétions muco-purulentes." },
      { id: "C", text: "Des biopsies d'autres sites atteints associés sont possibles : plèvre, ganglion, peau..." },
      { id: "D", text: "L'étude histologique recherche un GEGC avec nécrose caséeuse (+++)." },
      { id: "E", text: "La culture sur fragments de biopsie permet la mise en évidence du BK." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "Histologie : prélèvements biopsiques — biopsie bronchique par bronchoscopie (NB : aspects endoscopiques évocateurs de la tuberculose : granulations blanchâtres avec muqueuse inflammatoire, sécrétions muco-purulentes) ; biopsies d'autres sites atteints associés : plèvre, ganglion, peau... Les prélèvements sont adressés pour étude histologique au laboratoire d'Anapath : GEGC avec nécrose caséeuse +++. NB : culture sur fragments de biopsie : MEV du BK.",
    trap: "Histologie TPC = GEGC avec nécrose caséeuse +++ ; culture sur fragments de biopsie = MEV du BK ; aspects endoscopiques évocateurs possibles (granulations blanchâtres, muqueuse inflammatoire, sécrétions muco-purulentes)."
  },

  /* ===== tpc-17 : Autres bilans (choix multiples) ===== */
  {
    id: "tpc-17",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant les autres bilans (non bactériologiques) de la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "IDRt et IGRA sont indiqués si TPM-." },
      { id: "B", text: "Un test IDRt ou IGRA négatif exclut formellement le diagnostic de tuberculose." },
      { id: "C", text: "La NFS est en général normale, mais peut montrer une leuco-neutropénie, une lymphopénie ou une anémie inflammatoire." },
      { id: "D", text: "La VS et la CRP sont souvent modérément élevées." },
      { id: "E", text: "La sérologie VIH est systématique en cas de tuberculose confirmée." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "Autres bilans : IDRt et IGRA indiqués si TPM- (NB : un test négatif n'exclut pas le diagnostic de tuberculose) ; NFS en général normale, mais peut montrer une leuco-neutropénie, une lymphopénie ou une anémie inflammatoire ; VS et CRP souvent modérément élevées ; sérologie VIH systématique en cas de tuberculose confirmée.",
    trap: "Un test IDRt/IGRA négatif n'exclut pas la tuberculose ; NFS souvent normale mais leuco-neutropénie, lymphopénie ou anémie inflammatoire possibles ; sérologie VIH systématique si tuberculose confirmée."
  },

  /* ===== tpc-18 : Autres bilans — sérologie VIH (choix unique) ===== */
  {
    id: "tpc-18",
    courseId: "tuberculose-commune",
    type: "single",
    question: "Concernant les examens biologiques au cours de la TPC, laquelle des propositions suivantes est exacte ?",
    options: [
      { id: "A", text: "La NFS est constamment anormale avec une hyperleucocytose à polynucléaires neutrophiles." },
      { id: "B", text: "La NFS ne peut jamais montrer de lymphopénie." },
      { id: "C", text: "La VS et la CRP sont toujours normales." },
      { id: "D", text: "Un test IDRt négatif élimine formellement le diagnostic de tuberculose." },
      { id: "E", text: "La sérologie VIH est systématique en cas de tuberculose confirmée." }
    ],
    answers: ["E"],
    explanation: "La NFS est en général normale, mais peut montrer une leuco-neutropénie, une lymphopénie ou une anémie inflammatoire. La VS et la CRP sont souvent modérément élevées. IDRt et IGRA sont indiqués si TPM-, mais un test négatif n'exclut pas le diagnostic de tuberculose. La sérologie VIH est systématique en cas de tuberculose confirmée.",
    trap: "Sérologie VIH systématique dès que la tuberculose est confirmée ; NFS souvent normale et IDRt négatif n'élimine pas le diagnostic."
  },

  /* ===== tpc-19 : Diagnostic différentiel — clinique et opacités excavées (choix multiples) ===== */
  {
    id: "tpc-19",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant le diagnostic différentiel de la TPC devant la présentation clinique et devant des opacités excavées, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Devant la présentation clinique, il faut discuter une infection bactérienne à germes banals." },
      { id: "B", text: "Une infection à germes nécrosants (Klébsielle, mycose) peut être discutée." },
      { id: "C", text: "Devant une image cavitaire, l'examen direct des frottis est habituellement négatif et les expectorations sont pauvres en BK." },
      { id: "D", text: "Devant des opacités excavées, on discute un abcès du poumon, un cancer du poumon nécrosé, un KHP compliqué et un infarctus pulmonaire nécrosé." },
      { id: "E", text: "En cas d'image cavitaire, le diagnostic est relativement facile car les expectorations sont riches en BK et l'ED des frottis est fortement positif." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Devant la présentation clinique : infection bactérienne à germes banals ; infection à germes nécrosants (Klébsielle, mycose). Devant les images radiologiques d'opacités excavées : abcès du poumon, cancer du poumon nécrosé, KHP compliqué, infarctus pulmonaire nécrosé. NB : en cas d'image cavitaire, le diagnostic est relativement facile car les expectorations sont riches en BK et l'ED des frottis est fortement positif.",
    trap: "Image cavitaire : expectorations riches en BK, ED des frottis fortement positif ; DD : abcès du poumon, cancer du poumon nécrosé, KHP compliqué, infarctus pulmonaire nécrosé."
  },

  /* ===== tpc-20 : Diagnostic différentiel — opacités non excavées (choix multiples) ===== */
  {
    id: "tpc-20",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant le diagnostic différentiel des opacités parenchymateuses non excavées de la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le cancer du poumon peut se présenter sous la forme d'une opacité parenchymateuse non excavée ; la TDM et la bronchoscopie contribuent au diagnostic." },
      { id: "B", text: "Une pneumonie à germes pyogènes peut être discutée ; elle s'améliore sous antibiothérapie non spécifique." },
      { id: "C", text: "Des séquelles de tuberculose peuvent être évoquées ; le diagnostic est retenu après négativation des cultures." },
      { id: "D", text: "Les séquelles de tuberculose sont retenues avant toute négativation des cultures." },
      { id: "E", text: "Le cancer du poumon fait partie du diagnostic différentiel des opacités parenchymateuses non excavées." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Devant les opacités parenchymateuses non excavées : cancer du poumon (TDM et bronchoscopie) ; pneumonie à germes pyogènes (amélioration sous antibiothérapie non spécifique) ; séquelles de tuberculose (diagnostic retenu après négativation des cultures).",
    trap: "Opacités non excavées : cancer du poumon (TDM + bronchoscopie), pneumonie à germes pyogènes (amélioration sous antibiothérapie non spécifique), séquelles de tuberculose (diagnostic retenu après négativation des cultures)."
  },

  /* ===== tpc-21 : Diagnostic différentiel histologique (choix multiples) ===== */
  {
    id: "tpc-21",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant le diagnostic différentiel histologique de la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La nécrose caséeuse est spécifique de la tuberculose." },
      { id: "B", text: "Le diagnostic différentiel histologique ne se pose que devant un GEGC sans nécrose caséeuse." },
      { id: "C", text: "Devant un GEGC sans nécrose caséeuse, il faut discuter la sarcoïdose, les pneumopathies d'hypersensibilité (AAE) et les pneumoconioses." },
      { id: "D", text: "Un GEGC avec nécrose caséeuse impose de discuter en priorité une sarcoïdose." },
      { id: "E", text: "Les pneumoconioses ne font pas partie des autres granulomatoses à discuter devant un GEGC sans nécrose caséeuse." }
    ],
    answers: ["A", "B", "C"],
    explanation: "Étant donné que la nécrose caséeuse est spécifique de la tuberculose, le diagnostic différentiel ne se pose que devant le GEGC sans nécrose caséeuse. Les autres granulomatoses sont : sarcoïdose ; pneumopathies d'hypersensibilité (AAE) ; pneumoconioses.",
    trap: "Nécrose caséeuse = spécifique de la tuberculose ; le DD histologique ne se discute que devant un GEGC sans nécrose caséeuse : sarcoïdose, AAE, pneumoconioses."
  },

  /* ===== tpc-22 : Diagnostic différentiel bactériologique (choix multiples) ===== */
  {
    id: "tpc-22",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant le diagnostic différentiel bactériologique de la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La présence de BAAR à l'examen direct ne signifie pas qu'il s'agit forcément de Mycobacterium tuberculosis." },
      { id: "B", text: "Il peut s'agir d'autres mycobactéries (mycobactériose : M. atypiques +++)." },
      { id: "C", text: "Le contexte clinique, les données de l'examen histologique et surtout les résultats de la culture tranchent." },
      { id: "D", text: "La culture est l'élément déterminant pour distinguer Mycobacterium tuberculosis des autres mycobactéries." },
      { id: "E", text: "Tout BAAR à l'examen direct affirme une tuberculose à Mycobacterium tuberculosis." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "La présence de BAAR à l'examen direct ne signifie pas qu'il s'agit de Mycobacterium tuberculosis : il peut s'agir d'autres mycobactéries (mycobactériose : M. atypiques +++). C'est le contexte clinique, les données de l'examen histologique et surtout les résultats de la culture qui trancheront.",
    trap: "BAAR à l'examen direct ne signifie pas obligatoirement Mycobacterium tuberculosis : penser aux mycobactéries atypiques ; la culture tranche."
  },

  /* ===== tpc-23 : Évolution spontanée (choix multiples) ===== */
  {
    id: "tpc-23",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant l'évolution spontanée de la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "En l'absence de traitement, l'évolution se fait toujours vers une guérison définitive." },
      { id: "B", text: "La guérison spontanée est possible dans 10–20 % des cas si les lésions sont limitées, mais une reprise évolutive est toujours possible." },
      { id: "C", text: "La stabilisation se caractérise par des images radiologiques stationnaires et des BKD toujours négatifs." },
      { id: "D", text: "L'aggravation est plus fréquente que la guérison spontanée." },
      { id: "E", text: "L'aggravation peut se traduire par une accentuation de l'AEG avec cachexie, une hémoptysie, un pyopneumothorax, une extension radiologique, une dissémination hématogène, une insuffisance respiratoire, une amylose ou un décès." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "Évolution spontanée : guérison possible (10–20 %) si lésions limitées, mais reprise évolutive toujours possible ; stabilisation : images radiologiques stationnaires, BKD toujours négatifs ; aggravation (plus fréquente) : accentuation d'AEG avec cachexie, hémoptysie, pyopneumothorax, extension radiologique, dissémination hématogène, insuffisance respiratoire, amylose, décès (si toujours pas de traitement).",
    trap: "Spontanément : guérison seulement 10–20 % si lésions limitées avec reprise possible ; stabilisation possible ; aggravation plus fréquente (cachexie, hémoptysie, pyopneumothorax, dissémination, insuffisance respiratoire, amylose, décès)."
  },

  /* ===== tpc-24 : Évolution sous traitement — guérison (choix unique) ===== */
  {
    id: "tpc-24",
    courseId: "tuberculose-commune",
    type: "single",
    question: "Parmi les propositions suivantes concernant l'évolution sous traitement de la TPC, laquelle est exacte ?",
    options: [
      { id: "A", text: "La guérison est observée dans moins de 50 % des cas." },
      { id: "B", text: "La négativation des BKD survient habituellement après 6 mois de traitement." },
      { id: "C", text: "La diminution du contage survient à partir de 2–3 mois de traitement." },
      { id: "D", text: "L'échec est défini par 2 BKD toujours positifs au 2e mois du traitement." },
      { id: "E", text: "La guérison (>90 %) est retenue lorsque le traitement est terminé et que 2 BKD sont négatifs (l'un au cours du dernier mois du traitement, l'autre au cours du traitement)." }
    ],
    answers: ["E"],
    explanation: "Sous traitement : guérison (>90 %) = traitement terminé + 2 BKD négatifs (au cours du dernier mois du traitement, une autre au cours du traitement). Clinique : diminution des signes cliniques (1 semaine), reprise d'appétit et prise de poids. Bactériologie : négativation des BKD à 4–6 semaines, diminution du contage à partir de 2–3 semaines de traitement. Radiologie : diminution lente ± séquelles (surinfection bactérienne ou greffe aspergillaire → hémoptysie). Échec : 2 BKD toujours positifs au 5e mois du traitement ou positivité après négativation → traitement inadéquat ou BK résistant. Rechute : reprise bactérienne confirmée bactériologiquement.",
    trap: "Guérison sous traitement >90 % : traitement terminé + 2 BKD négatifs ; négativation des BKD à 4–6 semaines ; contage diminué dès 2–3 semaines ; échec = 2 BKD positifs au 5e mois ou positivité après négativation."
  },

  /* ===== tpc-25 : Évolution sous traitement — délais (choix multiples) ===== */
  {
    id: "tpc-25",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant les délais d'évolution sous traitement de la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La diminution des signes cliniques est attendue dès la 1re semaine, avec reprise d'appétit et prise de poids." },
      { id: "B", text: "La radiographie thoracique se normalise habituellement en une semaine." },
      { id: "C", text: "La négativation des BKD est attendue à 4–6 semaines." },
      { id: "D", text: "La diminution du contage survient à partir de 2–3 semaines de traitement." },
      { id: "E", text: "Radiologiquement, la diminution est lente, avec possibilité de séquelles (surinfection bactérienne ou greffe aspergillaire → hémoptysie)." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "Sous traitement : cliniquement, diminution des signes cliniques (1 semaine), reprise d'appétit et prise de poids ; bactériologiquement, négativation des BKD à 4–6 semaines et diminution du contage à partir de 2–3 semaines de traitement ; radiologiquement, diminution lente ± séquelles (surinfection bactérienne ou greffe aspergillaire → hémoptysie).",
    trap: "Sous traitement : clinique 1 semaine ; contage 2–3 semaines ; BKD 4–6 semaines ; radiologie lente ± séquelles (surinfection bactérienne, greffe aspergillaire → hémoptysie)."
  },

  /* ===== tpc-26 : Échec et rechute (choix multiples) ===== */
  {
    id: "tpc-26",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant l'échec et la rechute de la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "L'échec est défini par 2 BKD toujours positifs au 5e mois du traitement." },
      { id: "B", text: "L'échec peut aussi être retenu devant une positivité des BKD après négativation." },
      { id: "C", text: "L'échec est en rapport avec un traitement toujours adéquat et un BK sensible." },
      { id: "D", text: "L'échec est en rapport avec un traitement inadéquat ou un BK résistant." },
      { id: "E", text: "La rechute est une reprise bactérienne confirmée bactériologiquement." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Échec : 2 BKD toujours positifs au 5e mois du traitement ou positivité après négativation → traitement inadéquat ou BK résistant. Rechute : reprise bactérienne confirmée bactériologiquement.",
    trap: "Échec = 2 BKD positifs au 5e mois ou positivité après négativation (traitement inadéquat ou BK résistant) ; rechute = reprise bactérienne confirmée bactériologiquement."
  },

  /* ===== tpc-27 : Traitement et pronostic (choix multiples) ===== */
  {
    id: "tpc-27",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant le traitement et le pronostic de la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le régime thérapeutique de la TPC est de 6 mois : 2 RHZE / 4 RH." },
      { id: "B", text: "Le traitement est basé sur les antituberculeux et sa réussite nécessite la compliance au traitement." },
      { id: "C", text: "Le pronostic est habituellement favorable sous traitement précoce et bien conduit, avec guérison sans ou avec un minimum de séquelles." },
      { id: "D", text: "La TPC est une pathologie assez fréquente au Maroc." },
      { id: "E", text: "Le diagnostic positif de la TPC repose sur la clinique seule." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "Le régime thérapeutique de la TPC est de 6 mois : 2 RHZE / 4 RH. Le traitement est basé sur les antituberculeux, dont la réussite nécessite la compliance au traitement. La TPC est une pathologie assez fréquente au Maroc ; le diagnostic positif est bactériologique ; le pronostic est habituellement favorable sous traitement précoce et bien conduit, avec guérison sans ou avec un minimum de séquelles.",
    trap: "TPC : régime 6 mois (2 RHZE / 4 RH) ; diagnostic positif bactériologique ; pronostic favorable si traitement précoce et bien conduit ; compliance indispensable."
  },

  /* ===== tpc-28 : Conclusion — messages clés (choix multiples) ===== */
  {
    id: "tpc-28",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant les messages clés de la conclusion de la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Une amélioration sous antibiotiques non spécifiques permet d'écarter formellement le diagnostic de TPC." },
      { id: "B", text: "Il faut penser à la tuberculose devant des symptômes respiratoires traînants ne s'améliorant pas sous antibiothérapie non spécifique, surtout chez l'adulte jeune issu d'un milieu défavorisé." },
      { id: "C", text: "Le diagnostic positif est bactériologique." },
      { id: "D", text: "La TPC est une pathologie assez fréquente au Maroc." },
      { id: "E", text: "Le pronostic est habituellement favorable sous traitement précoce et bien conduit, avec guérison sans ou avec un minimum de séquelles." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "Conclusion : la TPC est une pathologie assez fréquente au Maroc ; le diagnostic positif est bactériologique ; il faut penser à la tuberculose devant des symptômes respiratoires traînants ne s'améliorant pas sous antibiothérapie non spécifique, surtout chez l'adulte jeune issu d'un milieu défavorisé (+++) ; le pronostic est habituellement favorable sous traitement précoce et bien conduit → guérison sans ou avec un minimum de séquelles ; le traitement est basé sur les antituberculeux et sa réussite nécessite la compliance au traitement ; le régime thérapeutique de la TPC est de 6 mois : 2 RHZE / 4 RH.",
    trap: "Devant des symptômes respiratoires traînants ne s'améliorant pas sous antibiotiques non spécifiques, surtout chez l'adulte jeune issu d'un milieu défavorisé : penser à la TPC ; diagnostic bactériologique ; régime 6 mois (2 RHZE / 4 RH)."
  },

  /* ===== tpc-29 : Régime thérapeutique et observance (choix multiples) ===== */
  {
    id: "tpc-29",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Concernant le régime thérapeutique et les conditions de réussite du traitement de la TPC, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le régime thérapeutique de la TPC est un régime de 6 mois : 2 RHZE / 4 RH." },
      { id: "B", text: "Le régime thérapeutique de la TPC est un régime de 9 mois : 2 RHZE / 7 RH." },
      { id: "C", text: "Le traitement est basé sur les antituberculeux." },
      { id: "D", text: "La réussite du traitement nécessite la compliance du patient au traitement." },
      { id: "E", text: "Sous traitement précoce et bien conduit, l'évolution est habituellement favorable, avec guérison sans ou avec un minimum de séquelles." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "Le traitement de la TPC se réfère au cours « traitement de la tuberculose ». Le régime thérapeutique est de 6 mois : 2 RHZE / 4 RH. Le traitement est basé sur les antituberculeux, dont la réussite nécessite la compliance au traitement. Le pronostic est habituellement favorable sous traitement précoce et bien conduit, avec guérison sans ou avec un minimum de séquelles.",
    trap: "TPC = 6 mois (2 RHZE / 4 RH) et non 9 mois ; compliance indispensable ; pronostic favorable si traitement précoce et bien conduit."
  },

  /* ===== tpc-30 : Cas clinique de synthèse (choix multiples) ===== */
  {
    id: "tpc-30",
    courseId: "tuberculose-commune",
    type: "multiple",
    question: "Un homme de 27 ans, issu d'un milieu défavorisé, consulte pour une toux chronique avec expectorations muco-purulentes, une hémoptysie minime, une altération de l'état général et des sueurs nocturnes. La radiographie thoracique montre des infiltrats des lobes supérieurs et une caverne. Quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Ce tableau est évocateur d'une tuberculose pulmonaire commune, forme la plus « classique » de tuberculose maladie." },
      { id: "B", text: "La caverne, contenant une grande quantité de BK, s'ouvre dans une bronche de drainage et permet une dissémination bronchogène." },
      { id: "C", text: "L'examen pleuro-pulmonaire est nécessairement anormal avec un syndrome cavitaire, ce qui rend le diagnostic facile." },
      { id: "D", text: "Les prélèvements respiratoires doivent être systématiques, multiples et répétés ; l'isolement et l'identification de Mycobacterium tuberculosis confirment le diagnostic." },
      { id: "E", text: "L'image radiologique est évocatrice mais non spécifique ; la TDM thoracique n'est pas systématique et est réservée à certaines situations posant des problèmes de diagnostic." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Devant une toux chronique avec expectorations, hémoptysie, AEG et sueurs nocturnes, avec infiltrats lobaires supérieurs et caverne, il faut évoquer une TPC, forme la plus « classique » de tuberculose maladie. La caverne, riche en BK, s'ouvre dans une bronche de drainage et dissémine les bacilles par voie bronchogène. Les anomalies radiologiques sont polymorphes, évocatrices mais non spécifiques ; la TDM thoracique n'est pas systématique et est indiquée dans certaines situations posant des problèmes de diagnostic. L'examen pleuro-pulmonaire est le plus souvent normal, même en présence de lésions radiologiques étendues. Les prélèvements respiratoires sont systématiques, multiples et répétés ; seul l'isolement et l'identification de Mycobacterium tuberculosis confirme le diagnostic.",
    trap: "Cas typique de TPC : contraste entre un examen pleuro-pulmonaire souvent normal et une radiographie évocatrice ; caverne → bronche de drainage → dissémination bronchogène ; confirmation bactériologique."
  },

  /* ===== ttt-01 : Définition de la tuberculose (choix unique) ===== */
  {
    id: "ttt-01",
    courseId: "traitement-tuberculose",
    type: "single",
    question: "Parmi les propositions suivantes concernant la tuberculose, laquelle est exacte ?",
    options: [
      { id: "A", text: "C'est une maladie infectieuse contagieuse à transmission interhumaine, évolutive, à tropisme respiratoire prédominant, souvent due aux mycobactéries du complexe tuberculosis." },
      { id: "B", text: "Elle est due à un virus et se transmet par voie digestive exclusive." },
      { id: "C", text: "Elle évolue toujours vers la guérison spontanée." },
      { id: "D", text: "Elle est exclusivement localisée aux poumons." },
      { id: "E", text: "Elle n'est pas contagieuse." }
    ],
    answers: ["A"],
    explanation: "La tuberculose est une maladie infectieuse contagieuse à transmission interhumaine, évolutive, à tropisme respiratoire prédominant, souvent due aux mycobactéries du complexe tuberculosis. Elle n'est pas limitée aux poumons (des atteintes extra-pulmonaires sont possibles) et elle est curable par les moyens thérapeutiques actuels : antibacillaires ou antituberculeux +++.",
    trap: "Tuberculose = maladie infectieuse contagieuse, transmission interhumaine, tropisme respiratoire prédominant, due aux mycobactéries du complexe tuberculosis ; elle est curable."
  },

  /* ===== ttt-02 : Principes thérapeutiques et contexte de la LAT (choix multiples) ===== */
  {
    id: "ttt-02",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant les principes thérapeutiques et le contexte de la lutte antituberculeuse, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La tuberculose n'est pas curable par les moyens thérapeutiques actuels ; le traitement ne vise qu'à réduire les symptômes." },
      { id: "B", text: "La co-infection par le VIH accroît le risque de développer une tuberculose." },
      { id: "C", text: "L'OMS a déclaré en 1993 que la lutte antituberculeuse (LAT) est une urgence mondiale." },
      { id: "D", text: "Un traitement correct permet de guérir le malade, d'interrompre la transmission du BK et d'éviter l'émergence de résistance." },
      { id: "E", text: "Au Maroc, les principes thérapeutiques reposent sur les directives du PNLAT dans la prise en charge de la tuberculose et de l'ITL (version 2023)." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "La tuberculose est curable par les moyens thérapeutiques actuels disponibles : antibacillaires ou antituberculeux +++. La co-infection par le VIH accroît le risque de développer une tuberculose. L'OMS a déclaré en 1993 que la lutte antituberculeuse (LAT) est une urgence mondiale. Un traitement correct permet de guérir le malade, d'interrompre la transmission du BK et d'éviter l'émergence de résistance. Les principes thérapeutiques suivent la stratégie de prise en charge de la tuberculose selon l'OMS et, au Maroc, les directives du PNLAT (prise en charge de la tuberculose et de l'ITL, version 2023).",
    trap: "Tuberculose curable (antibacillaires +++), co-infection VIH = risque accru, OMS 1993 = urgence mondiale, Maroc = directives du PNLAT 2023."
  },

  /* ===== ttt-03 : Historique des antibacillaires (choix unique) ===== */
  {
    id: "ttt-03",
    courseId: "traitement-tuberculose",
    type: "single",
    question: "Parmi les propositions suivantes concernant l'historique des antibacillaires, laquelle est exacte ?",
    options: [
      { id: "A", text: "La streptomycine a été introduite en 1966." },
      { id: "B", text: "L'isoniazide, en 1952, a permis une réduction de l'ampleur de la maladie et du nombre de décès." },
      { id: "C", text: "La rifampicine a été découverte en 1944." },
      { id: "D", text: "Les traitements de courte durée et les stratégies thérapeutiques standardisées (OMS) datent des années 1940." },
      { id: "E", text: "Les années 2000 ont été marquées par la disparition de la tuberculose résistante." }
    ],
    answers: ["B"],
    explanation: "Historique : 1944 — streptomycine seule (Waksman) → résistances ; 1952 — isoniazide (réduction de l'ampleur de la maladie et du nombre de décès) ; 1966 — rifampicine. À partir des années 1980 : traitement de courte durée et stratégies thérapeutiques standardisées (OMS). Années 2000 : augmentation de la tuberculose résistante. Dernières années : nouveaux médicaments (antituberculeux de 2ème ligne).",
    trap: "1944 streptomycine (Waksman) → résistances ; 1952 isoniazide ; 1966 rifampicine ; années 1980 = traitement de courte durée et stratégies OMS ; années 2000 = augmentation de la TB résistante."
  },

  /* ===== ttt-04 : Caractères biologiques du BK (choix multiples) ===== */
  {
    id: "ttt-04",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant les caractères biologiques du BK, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le BK est un BAAR (bacille acido-alcoolo-résistant)." },
      { id: "B", text: "Le BK est un germe aérobie facultatif à multiplication rapide." },
      { id: "C", text: "Le BK est aérobie strict, à multiplication lente (20 h), à 37 °C." },
      { id: "D", text: "Le complexe « tuberculosis » comprend notamment Mycobacterium hominis (+++), Mycobacterium bovis et Mycobacterium africanum." },
      { id: "E", text: "Il existe des mutants résistants « BK sauvages », correspondant à une résistance naturelle par mutation chromosomique lorsque la population bacillaire est importante (cavernes++)." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "Le BK est un BAAR, aérobie strict, à multiplication lente (20 h), à 37 °C. Le complexe « tuberculosis » comprend 3 types de mycobactéries : Mycobacterium hominis +++, Mycobacterium bovis et Mycobacterium africanum. Il existe des mutants résistants « BK sauvages » responsables d'une résistance naturelle : par phénomène de mutation chromosomique si la population bacillaire est importante (cavernes++) ; c'est une résistance spontanée (sans traitement antituberculeux antérieur), rare, spécifique et héréditaire.",
    trap: "BK = BAAR, aérobie strict, multiplication lente (20 h) à 37 °C ; complexe tuberculosis = M. hominis +++, M. bovis, M. africanum ; mutants résistants sauvages = résistance naturelle par mutation chromosomique (cavernes++)."
  },

  /* ===== ttt-05 : Populations bacillaires au sein des lésions (choix multiples) ===== */
  {
    id: "ttt-05",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant les populations de BK au sein des lésions tuberculeuses, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "On distingue 3 populations bacillaires : BK extracellulaire (film liquidien à la surface des cavernes), BK extracellulaires (au sein du caséum) et BK intracellulaires quiescents (au sein des macrophages)." },
      { id: "B", text: "Dans les macrophages, le BK est intracellulaire, à multiplication très lente, en pH acide ; il correspond aux BK quiescents et à la réactivation endogène." },
      { id: "C", text: "Dans le caséum, le BK est intracellulaire, à multiplication rapide, en pH acide, à l'origine de la contagion et de la diffusion." },
      { id: "D", text: "Dans le caséum, le BK est extracellulaire, à multiplication lente/intermittente, en pH neutre, associé aux rechutes." },
      { id: "E", text: "À la surface des cavernes, on trouve environ 10^8 bacilles par foyer, à multiplication active (aération des cavernes par les bronchioles terminales), en pH neutre, à l'origine de la contagion et de la diffusion." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "3 populations bacillaires : BK extracellulaire (film liquidien à la surface des cavernes) ; BK extracellulaires (au sein du caséum) ; BK intracellulaires quiescents (au sein des macrophages). Dans les macrophages : 10^4 à 10^5 bacilles/foyer, multiplication très lente, pH acide → BK quiescents + réactivation endogène. Dans le caséum : 10^4 à 10^5 bacilles/foyer, multiplication lente/intermittente, pH neutre → rechutes. À la surface des cavernes : 10^8 bacilles/foyer, multiplication active (aération des cavernes par les bronchioles terminales), pH neutre → contagion + diffusion.",
    trap: "Macrophages = intracellulaire, multiplication très lente, pH acide (réactivation endogène) ; caséum = extracellulaire, lent/intermittent, pH neutre (rechutes) ; surface des cavernes = 10^8/foyer, multiplication active (contagion + diffusion)."
  },

  /* ===== ttt-06 : Résistance naturelle du BK (choix unique) ===== */
  {
    id: "ttt-06",
    courseId: "traitement-tuberculose",
    type: "single",
    question: "Parmi les propositions suivantes concernant la résistance naturelle du BK, laquelle est exacte ?",
    options: [
      { id: "A", text: "Elle est acquise après un traitement antituberculeux antérieur." },
      { id: "B", text: "Elle est fréquente et non spécifique." },
      { id: "C", text: "C'est une résistance spontanée (sans traitement antituberculeux antérieur), rare, spécifique et héréditaire." },
      { id: "D", text: "Elle résulte d'une mutation plasmidique favorisée par un traitement antibiotique antérieur." },
      { id: "E", text: "Elle n'est jamais observée en cas de population bacillaire importante." }
    ],
    answers: ["C"],
    explanation: "En dehors de toute exposition aux antibacillaires, il existe des mutants résistants « BK sauvages ». Cette résistance naturelle est spontanée (sans traitement antituberculeux antérieur), rare, spécifique et héréditaire ; elle résulte d'un phénomène de mutation chromosomique lorsque la population bacillaire est importante (cavernes++).",
    trap: "Résistance naturelle = spontanée (sans traitement antérieur), rare, spécifique, héréditaire, par mutation chromosomique, favorisée par une population bacillaire importante (cavernes++)."
  },

  /* ===== ttt-07 : Buts du traitement (choix multiples) ===== */
  {
    id: "ttt-07",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant les buts du traitement de la tuberculose, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Guérir la maladie quelle que soit la localisation." },
      { id: "B", text: "Supprimer le contage (rompre le cycle de transmission)." },
      { id: "C", text: "Éviter et/ou traiter les complications et les séquelles." },
      { id: "D", text: "Le traitement vise uniquement à améliorer la symptomatologie, sans chercher à rompre la transmission." },
      { id: "E", text: "Éviter les rechutes et la sélection de mutants résistants." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Le traitement de la tuberculose a pour buts : guérir la maladie quelle que soit la localisation ; supprimer le contage (rompre le cycle de transmission) ; éviter et/ou traiter les complications et les séquelles ; éviter les rechutes ; éviter la sélection de mutants résistants.",
    trap: "5 buts : guérir, supprimer le contage (rompre le cycle de transmission), éviter/traiter complications et séquelles, éviter les rechutes, éviter la sélection de mutants résistants."
  },

  /* ===== ttt-08 : Antibacillaires de 1ère et 2ème ligne (choix multiples) ===== */
  {
    id: "ttt-08",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant les antibacillaires utilisés dans le traitement de la tuberculose, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Les antituberculeux de 1ère ligne sont essentiels : isoniazide (H), rifampicine (R), pyrazinamide (Z) et éthambutol (E)." },
      { id: "B", text: "L'isoniazide (H), la rifampicine (R) et le pyrazinamide (Z) sont majeurs ou bactéricides ; l'éthambutol (E) est mineur ou bactériostatique." },
      { id: "C", text: "Les antituberculeux de 2ème ligne comprennent les fluoroquinolones (groupe A), les molécules injectables de 2ème ligne = aminosides (groupe B), ainsi que d'autres molécules (groupes B et D)." },
      { id: "D", text: "Les antibacillaires de 2ème ligne sont utilisés dans la tuberculose pharmaco-résistante." },
      { id: "E", text: "L'éthambutol est classé parmi les antibacillaires majeurs ou bactéricides." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "Antituberculeux de 1ère ligne = essentiels : isoniazide (H)++, rifampicine (R)++, pyrazinamide (Z) sont majeurs ou bactéricides ; éthambutol (E) est mineur ou bactériostatique. Antituberculeux de 2ème ligne : fluoroquinolones (groupe A) ; molécules injectables de 2ème ligne = aminosides (groupe B) ; autres (groupes B et D) — utilisés dans la tuberculose pharmaco-résistante.",
    trap: "1ère ligne = H, R, Z, E ; H/R/Z majeurs ou bactéricides, E mineur ou bactériostatique ; 2ème ligne (fluoroquinolones groupe A, aminosides groupe B, autres groupes B et D) = tuberculose pharmaco-résistante."
  },

  /* ===== ttt-09 : Pharmacologie des antibacillaires de 1ère ligne (choix multiples) ===== */
  {
    id: "ttt-09",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant la pharmacologie des antibacillaires de 1ère ligne, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "L'isoniazide est éliminé exclusivement par voie biliaire, sans élimination urinaire." },
      { id: "B", text: "L'isoniazide (H) est bactéricide, agit sur les BK intra- et extracellulaires (cavernes), subit un métabolisme hépatique et est éliminé par voie urinaire (80 %) et biliaire." },
      { id: "C", text: "La rifampicine (R) est bactéricide++, agit sur les BK intra- et extracellulaires (caséum et cavernes), subit un métabolisme hépatique et est éliminée par voie biliaire (80 %) et urinaire." },
      { id: "D", text: "Le pyrazinamide (Z) est bactéricide, agit sur les BK intracellulaires (quiescents), subit un métabolisme hépatique et est éliminé par voie urinaire (70 %)." },
      { id: "E", text: "L'éthambutol (E) est bactériostatique, agit sur les BK intra- et extracellulaires (cavernes), est peu métabolisé par le foie et est éliminé par voie urinaire (80 %)." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "Pharmacologie des antibacillaires de 1ère ligne : isoniazide (H) — bactéricide, BK intra- et extracellulaires (cavernes), métabolisme hépatique, élimination urinaire++ (80 %) et biliaire ; rifampicine (R) — bactéricide++, BK intra- et extracellulaires (caséum et cavernes), métabolisme hépatique, élimination biliaire++ (80 %) et urinaire ; pyrazinamide (Z) — bactéricide, BK intracellulaires (quiescents), métabolisme hépatique, élimination urinaire++ (70 %) ; éthambutol (E) — bactériostatique, BK intra- et extracellulaires (cavernes), peu métabolisé par le foie, élimination urinaire++ (80 %).",
    trap: "H : urine++ (80 %) + bile ; R : bile++ (80 %) + urine ; Z : intracellulaires quiescents, urine++ (70 %) ; E : bactériostatique, peu métabolisé, urine++ (80 %)."
  },

  /* ===== ttt-10 : Pharmacologie — bactéricidie et spectre (choix unique) ===== */
  {
    id: "ttt-10",
    courseId: "traitement-tuberculose",
    type: "single",
    question: "Parmi les propositions suivantes concernant la pharmacologie des antibacillaires de 1ère ligne, laquelle est exacte ?",
    options: [
      { id: "A", text: "L'éthambutol est bactéricide et métabolisé par le foie." },
      { id: "B", text: "Le pyrazinamide est bactériostatique et agit sur les BK extracellulaires." },
      { id: "C", text: "L'isoniazide est éliminé exclusivement par voie biliaire." },
      { id: "D", text: "La rifampicine est bactéricide++ et agit sur les BK intra- et extracellulaires (caséum et cavernes)." },
      { id: "E", text: "L'isoniazide et la rifampicine ne subissent aucun métabolisme hépatique." }
    ],
    answers: ["D"],
    explanation: "L'éthambutol est bactériostatique, peu métabolisé par le foie et éliminé par voie urinaire (80 %) ; le pyrazinamide est bactéricide et agit sur les BK intracellulaires quiescents ; l'isoniazide est bactéricide, à métabolisme hépatique, éliminé par voie urinaire (80 %) et biliaire ; la rifampicine est bactéricide++ et agit sur les BK intra- et extracellulaires (caséum et cavernes), avec métabolisme hépatique et élimination biliaire (80 %) et urinaire.",
    trap: "R = bactéricide++, caséum et cavernes ; E = bactériostatique ; Z = intracellulaires quiescents ; H et R = métabolisme hépatique."
  },

  /* ===== ttt-11 : Présentations et dosages — adulte et ≥ 25 kg (choix multiples) ===== */
  {
    id: "ttt-11",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant les présentations et dosages des antibacillaires chez l'adulte, l'adolescent et l'enfant ≥ 25 kg, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Les associations à dose fixe (ADF) comprennent notamment RH 300 mg + 150 mg, RH 150 mg + 75 mg, RHZ 150 mg + 75 mg + 400 mg et RHZE 150 mg + 75 mg + 400 mg + 275 mg." },
      { id: "B", text: "L'association RHZE 150/75/400/275 mg n'existe pas ; seules les formes dissociées sont disponibles en 1ère ligne." },
      { id: "C", text: "L'isoniazide en forme dissociée existe en comprimés de 300 mg et de 150 mg." },
      { id: "D", text: "La rifampicine en forme dissociée existe en comprimés ou gélules de 150 mg et de 300 mg ; le pyrazinamide et l'éthambutol en comprimés de 400 mg." },
      { id: "E", text: "Les ADF disponibles chez l'adulte comprennent notamment l'association RHZE et les associations RH 300/150 et RH 150/75." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "Chez l'adulte, l'adolescent et l'enfant ≥ 25 kg : ADF — RH 300 mg + 150 mg ; RH 150 mg + 75 mg ; RHZ 150 mg + 75 mg + 400 mg ; RHZE 150 mg + 75 mg + 400 mg + 275 mg. Formes dissociées — isoniazide (H) 300 mg et 150 mg ; rifampicine (R) 150 mg et 300 mg (comprimé ou gélule) ; pyrazinamide (Z) 400 mg ; éthambutol (E) 400 mg.",
    trap: "ADF adulte : RH 300/150, RH 150/75, RHZ 150/75/400, RHZE 150/75/400/275 ; dissociés : H 300/150, R 150/300, Z 400, E 400."
  },

  /* ===== ttt-12 : Présentations pédiatriques (enfant < 25 kg) (choix multiples) ===== */
  {
    id: "ttt-12",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant les présentations des antibacillaires chez l'enfant de moins de 25 kg, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "L'ADF RH se présente en comprimé dispersible 75 mg + 50 mg et l'ADF RHZ en comprimé dispersible 75 mg + 50 mg + 150 mg." },
      { id: "B", text: "Chez l'enfant < 25 kg, la rifampicine n'est disponible que sous forme de comprimés à 300 mg." },
      { id: "C", text: "L'isoniazide en forme dissociée se présente en comprimé de 50 mg et en comprimé dispersible de 100 mg." },
      { id: "D", text: "La rifampicine pédiatrique se présente en sirop 2 % : 5 ml = 100 mg." },
      { id: "E", text: "L'éthambutol n'a pas de présentation pédiatrique ; il est réservé à l'adulte." }
    ],
    answers: ["A", "C", "D"],
    explanation: "Chez l'enfant < 25 kg : ADF — RH 75 mg + 50 mg (comprimé dispersible) ; RHZ 75 mg + 50 mg + 150 mg (comprimé dispersible). Formes dissociées — isoniazide (H) 50 mg (comprimé) et 100 mg (comprimé dispersible) ; rifampicine (R) sirop 2 %, 5 ml = 100 mg ; éthambutol (E) 100 mg (comprimé).",
    trap: "Enfant < 25 kg : ADF RH 75/50 et RHZ 75/50/150 (comprimés dispersibles) ; H 50 mg et 100 mg dispersible ; R sirop 2 % (5 ml = 100 mg) ; E 100 mg."
  },

  /* ===== ttt-13 : Doses journalières recommandées (choix unique) ===== */
  {
    id: "ttt-13",
    courseId: "traitement-tuberculose",
    type: "single",
    question: "Parmi les propositions suivantes concernant les doses journalières recommandées pour le traitement curatif de la tuberculose, laquelle est exacte ?",
    options: [
      { id: "A", text: "Chez l'adulte, l'isoniazide est recommandé à 10 mg/kg/j (7–15)." },
      { id: "B", text: "Chez l'adulte, la rifampicine est recommandée à 15 mg/kg/j (10–20)." },
      { id: "C", text: "Chez l'adolescent (≥ 15 ans) et l'adulte, l'éthambutol est recommandé à 15 mg/kg/j (15–25) et le pyrazinamide à 25 mg/kg/j (20–30)." },
      { id: "D", text: "Chez l'enfant et le jeune adolescent (0–14 ans), le pyrazinamide est recommandé à 25 mg/kg/j (20–30)." },
      { id: "E", text: "Chez l'enfant et le jeune adolescent (0–14 ans), l'isoniazide est recommandé à 5 mg/kg/j (4–6)." }
    ],
    answers: ["C"],
    explanation: "Doses journalières recommandées : enfant et jeune adolescent (0–14 ans) — H 10 (7–15) mg/kg ; R 15 (10–20) ; Z 35 (30–40) ; E 20 (15–25). Adolescent (15 ans et plus) et adulte — H 5 (4–6) mg/kg ; R 10 (8–12) ; Z 25 (20–30) ; E 15 (15–25).",
    trap: "Enfant : H 10, R 15, Z 35, E 20 mg/kg/j ; adulte : H 5, R 10, Z 25, E 15 mg/kg/j."
  },

  /* ===== ttt-14 : Posologies en comprimés chez les personnes ≥ 25 kg (choix multiples) ===== */
  {
    id: "ttt-14",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant les posologies journalières en nombre de comprimés par tranche de poids, en ADF chez les personnes ≥ 25 kg, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Pour un poids de 25–29 kg, la phase intensive comporte 2 comprimés de RHZE 150/75/400/275 mg par jour." },
      { id: "B", text: "Pour un poids de 35–49 kg, la phase intensive comporte 4 comprimés de RHZE 150/75/400/275 mg par jour." },
      { id: "C", text: "Pour un poids de 50–64 kg, la phase intensive comporte 3 comprimés de RHZE 150/75/400/275 mg par jour." },
      { id: "D", text: "Pour un poids de 65 kg et plus, la phase intensive comporte 5 comprimés par jour." },
      { id: "E", text: "En phase de continuation, pour un poids de 30–34 kg, on peut utiliser soit 1 comprimé de RH 300/150 mg + 1 comprimé de RH 150/75 mg, soit 3 comprimés de RH 150/75 mg." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Posologies en ADF chez les personnes ≥ 25 kg : phase intensive (RHZE 150/75/400/275 mg ou RHZ 150/75/400 mg) — 25–29 kg : 2 comprimés ; 30–34 kg : 3 ; 35–49 kg : 4 ; 50–64 kg : 4 ; 65 kg et plus : 5. Phase de continuation — combinaison de 2 ADF (RH 300/150 + RH 150/75) : 25–29 kg 1 + 0 ; 30–34 kg 1 + 1 ; 35–49 kg 2 + 0 ; 50–64 kg 2 + 0 ; 65 kg et plus 2 + 1. Soit 1 ADF (si RH 300/150 non disponible) en RH 150/75 : 25–29 kg 2 ; 30–34 kg 3 ; 35–49 kg 4 ; 50–64 kg 4 ; 65 kg et plus 5. NB : si poids ≥ 65 kg et âge ≥ 65 ans, utiliser les posologies de la tranche 50–64 kg.",
    trap: "Phase intensive : 25–29 kg = 2 ; 30–34 = 3 ; 35–49 = 4 ; 50–64 = 4 ; ≥ 65 kg = 5 comprimés de RHZE ; attention au sujet ≥ 65 ans et ≥ 65 kg (utiliser la tranche 50–64 kg)."
  },

  /* ===== ttt-15 : Posologies en comprimés chez l'enfant < 25 kg (choix multiples) ===== */
  {
    id: "ttt-15",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant les posologies journalières en ADF chez l'enfant de moins de 25 kg, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Pour un poids de 4–7 kg, la phase intensive comporte 1 comprimé de RHZ 75/50/150 mg et 1 comprimé d'éthambutol 100 mg." },
      { id: "B", text: "Pour un poids de 8–11 kg, la phase intensive comporte 2 comprimés de RHZ 75/50/150 mg et 2 comprimés d'éthambutol 100 mg." },
      { id: "C", text: "Pour un poids de 16–24 kg, la phase intensive comporte 4 comprimés de RHZ 75/50/150 mg et 4 comprimés d'éthambutol 100 mg (donner de préférence un comprimé d'éthambutol 400 mg)." },
      { id: "D", text: "Pour un poids de 12–15 kg, la phase de continuation comporte 4 comprimés de RH 75/50 mg par jour." },
      { id: "E", text: "À partir de 25 kg, il est recommandé d'utiliser les formulations adultes." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Posologies en ADF chez l'enfant < 25 kg : phase intensive — RHZ 75/50/150 mg (nombre de comprimés : 4–7 kg = 1 ; 8–11 kg = 2 ; 12–15 kg = 3 ; 16–24 kg = 4) et éthambutol 100 mg (1 ; 2 ; 3 ; 4 — donner de préférence un comprimé E 400 mg à partir de 16–24 kg). Phase de continuation — RH 75/50 mg : 4–7 kg = 1 ; 8–11 kg = 2 ; 12–15 kg = 3 ; 16–24 kg = 4. À partir de 25 kg : formulations adultes recommandées.",
    trap: "Enfant < 25 kg : 4–7 kg = 1 comprimé ; 8–11 = 2 ; 12–15 = 3 ; 16–24 = 4 (RHZ et E 100 mg, de préférence E 400 mg) ; continuation RH 75/50 au même nombre de comprimés ; ≥ 25 kg = formulations adultes."
  },

  /* ===== ttt-16 : Effets secondaires — classification selon la sévérité (choix multiples) ===== */
  {
    id: "ttt-16",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant la classification des effets secondaires des antibacillaires selon leur sévérité, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Les effets secondaires mineurs n'imposent pas l'arrêt du traitement ou du médicament incriminé." },
      { id: "B", text: "Les troubles mineurs sont transitoires et régressent soit spontanément, soit avec un traitement symptomatique, soit après une adaptation des posologies." },
      { id: "C", text: "Les effets secondaires majeurs peuvent mettre en jeu le pronostic fonctionnel ou vital." },
      { id: "D", text: "Les effets secondaires majeurs nécessitent l'hospitalisation et l'arrêt du médicament incriminé, parfois de façon définitive." },
      { id: "E", text: "Tout effet secondaire, même mineur, impose l'arrêt immédiat et définitif de tous les antibacillaires." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "Effets secondaires mineurs : n'imposent pas l'arrêt du traitement ou du médicament incriminé ; les troubles sont transitoires et régressent soit spontanément, soit avec un traitement symptomatique, soit après une adaptation des posologies. Effets secondaires majeurs : peuvent mettre en jeu le pronostic fonctionnel ou vital ; nécessitent l'hospitalisation et l'arrêt du médicament incriminé, parfois de façon définitive.",
    trap: "Mineurs = pas d'arrêt, troubles transitoires (spontané, symptomatique ou adaptation des posologies) ; majeurs = pronostic fonctionnel/vital, hospitalisation + arrêt du médicament incriminé, parfois définitif."
  },

  /* ===== ttt-17 : Effets secondaires par antibacillaire (choix multiples) ===== */
  {
    id: "ttt-17",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant les effets secondaires des antibacillaires de 1ère ligne, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La coloration rouge-orange des urines, des larmes et du sperme est un effet secondaire de l'éthambutol." },
      { id: "B", text: "L'isoniazide (H) peut entraîner une toxicité hépatique, des troubles neurologiques (neuropathie périphérique, névrite optique), des troubles psychologiques et des réactions d'hypersensibilité cutanée." },
      { id: "C", text: "La rifampicine (R) peut entraîner une toxicité hépatique (cholestase), des phénomènes immuno-allergiques (anémie hémolytique, thrombopénie, purpura, IRA), une coloration rouge-orange des urines (larmes, sperme) et des réactions d'hypersensibilité cutanée grave." },
      { id: "D", text: "Le pyrazinamide (Z) peut entraîner une toxicité hépatique, une hyperuricémie (arthralgie, goutte) et des réactions d'hypersensibilité cutanée." },
      { id: "E", text: "L'éthambutol (E) peut entraîner une névrite optique rétro-bulbaire et une neuropathie périphérique." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "Effets secondaires : isoniazide (H) — toxicité hépatique ; troubles neurologiques (neuropathie périphérique, névrite optique) ; troubles psychologiques ; réactions d'hypersensibilité cutanée. Rifampicine (R) — toxicité hépatique (cholestase) ; phénomènes immuno-allergiques (anémie hémolytique, thrombopénie, purpura, IRA) ; coloration rouge-orange des urines (larmes, sperme) ; réactions d'hypersensibilité cutanée grave. Pyrazinamide (Z) — toxicité hépatique ; hyperuricémie (arthralgie, goutte) ; réactions d'hypersensibilité cutanée. Éthambutol (E) — névrite optique rétro-bulbaire ; neuropathie périphérique.",
    trap: "H = hépatique + neuro/psychique ; R = hépatique (cholestase), immuno-allergique, coloration rouge-orange des urines/larmes/sperme ; Z = hépatique + hyperuricémie ; E = névrite optique rétro-bulbaire + neuropathie périphérique."
  },

  /* ===== ttt-18 : Effets secondaires — spécificités (choix unique) ===== */
  {
    id: "ttt-18",
    courseId: "traitement-tuberculose",
    type: "single",
    question: "Parmi les propositions suivantes concernant les effets secondaires des antibacillaires, laquelle est exacte ?",
    options: [
      { id: "A", text: "L'hyperuricémie avec arthralgies ou goutte est liée à l'isoniazide." },
      { id: "B", text: "La névrite optique rétro-bulbaire est liée au pyrazinamide." },
      { id: "C", text: "La toxicité hépatique n'est jamais observée avec l'isoniazide." },
      { id: "D", text: "Les troubles psychologiques sont liés à la rifampicine." },
      { id: "E", text: "La coloration rouge-orange des urines, des larmes et du sperme est liée à la rifampicine." }
    ],
    answers: ["E"],
    explanation: "La coloration rouge-orange des urines, larmes et sperme est un effet secondaire de la rifampicine (R), qui peut aussi donner une toxicité hépatique (cholestase), des phénomènes immuno-allergiques (anémie hémolytique, thrombopénie, purpura, IRA) et des réactions d'hypersensibilité cutanée grave. L'hyperuricémie (arthralgie, goutte) est liée au pyrazinamide ; la névrite optique rétro-bulbaire est liée à l'éthambutol ; la toxicité hépatique et les troubles psychologiques sont notamment liés à l'isoniazide.",
    trap: "Coloration rouge-orange des urines/larmes/sperme = rifampicine ; hyperuricémie = pyrazinamide ; névrite optique rétro-bulbaire = éthambutol ; troubles psychologiques = isoniazide."
  },

  /* ===== ttt-19 : Contre-indications des antibacillaires (choix multiples) ===== */
  {
    id: "ttt-19",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant les contre-indications des antibacillaires, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Isoniazide (H) : insuffisance hépatique sévère, hypersensibilité connue à l'isoniazide, trouble bipolaire." },
      { id: "B", text: "Rifampicine (R) : la porphyrie et l'obstruction des voies biliaires ne sont pas des contre-indications." },
      { id: "C", text: "Rifampicine (R) : insuffisance hépatique sévère, hypersensibilité connue à la rifampicine, obstruction des voies biliaires, porphyrie." },
      { id: "D", text: "Pyrazinamide (Z) : insuffisance hépatique sévère, hypersensibilité préexistante, goutte." },
      { id: "E", text: "Éthambutol (E) : hypersensibilité à l'éthambutol, névrite optique préexistante (quelle que soit l'étiologie)." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "Contre-indications : isoniazide (H) — insuffisance hépatique sévère, hypersensibilité connue à l'isoniazide, trouble bipolaire. Rifampicine (R) — insuffisance hépatique sévère, hypersensibilité connue à la rifampicine, obstruction des voies biliaires, porphyrie. Pyrazinamide (Z) — insuffisance hépatique sévère, hypersensibilité préexistante, goutte. Éthambutol (E) — hypersensibilité à l'éthambutol, névrite optique préexistante (quelle que soit l'étiologie).",
    trap: "H : insuffisance hépatique sévère, hypersensibilité, trouble bipolaire ; R : insuffisance hépatique sévère, hypersensibilité, obstruction des voies biliaires, porphyrie ; Z : insuffisance hépatique sévère, hypersensibilité, goutte ; E : hypersensibilité, névrite optique préexistante."
  },

  /* ===== ttt-20 : Interactions médicamenteuses (choix multiples) ===== */
  {
    id: "ttt-20",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant les interactions médicamenteuses des antibacillaires, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La vitamine B6 diminue l'absorption de l'isoniazide ; il ne faut pas les prendre de façon concomitante." },
      { id: "B", text: "La rifampicine est un puissant inducteur enzymatique entraînant une diminution de l'efficacité de plusieurs médicaments." },
      { id: "C", text: "Avec les contraceptifs oraux, il suffit de doubler la posologie de l'antibacillaire." },
      { id: "D", text: "Avec les AVK, il faut adapter la posologie selon l'INR ; avec les corticoïdes, augmenter la posologie de 30 % à 50 %." },
      { id: "E", text: "Avec les inhibiteurs de la protéase, on utilise l'éfavirenz ou la névirapine, et la rifabutine doit remplacer la rifampicine." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Isoniazide : la vitamine B6 diminue l'absorption de l'isoniazide — CAT : pas de prise concomitante. Rifampicine : puissant inducteur enzymatique entraînant une diminution de l'efficacité de plusieurs médicaments. CAT : AVK → adapter la posologie selon l'INR ; sulfamides antidiabétiques → changer de famille ; corticoïdes → augmenter la posologie de 30 % à 50 % ; contraceptifs oraux → changer le mode contraceptif ; digitaliques → surveillance clinique et ECG, adaptation posologique ; inhibiteurs de la protéase → utiliser éfavirenz, névirapine, et rifabutine doit remplacer la rifampicine.",
    trap: "B6 diminue l'absorption de l'isoniazide (pas de prise concomitante) ; rifampicine = puissant inducteur enzymatique (AVK : INR ; corticoïdes : +30 à 50 % ; contraceptifs : changer de mode ; IP : éfavirenz/névirapine + rifabutine)."
  },

  /* ===== ttt-21 : Corticothérapie et vitaminothérapie B6 (choix multiples) ===== */
  {
    id: "ttt-21",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant la corticothérapie et la vitaminothérapie B6 adjuvantes du traitement de la tuberculose, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La corticothérapie est administrée à la posologie de 0,5 à 1 mg/kg/j pendant 6 à 12 semaines, avec début de la dégression à la 4e semaine." },
      { id: "B", text: "La corticothérapie est indiquée dans la méningite, la péricardite et la miliaire dyspnéisante." },
      { id: "C", text: "En vitaminothérapie B6, une dose < 50 mg/j de pyridoxine suffit ; des doses plus fortes peuvent diminuer l'efficacité de l'isoniazide." },
      { id: "D", text: "La vitaminothérapie B6 doit être administrée à des doses élevées (> 100 mg/j) pour augmenter l'efficacité de l'isoniazide." },
      { id: "E", text: "La vitamine B6 est indiquée notamment en cas de diabète, insuffisance rénale, malnutrition, toxicomanie, éthylisme, troubles convulsifs, infection VIH, chez la femme enceinte ou allaitante." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Corticothérapie : posologie 0,5 à 1 mg/kg/j pendant 6–12 semaines avec début de la dégression à la 4e semaine ; indications : méningite, péricardite et miliaire dyspnéisante. Vitaminothérapie B6 : < 50 mg/j de pyridoxine suffit (des doses plus fortes peuvent diminuer l'efficacité de l'isoniazide) ; chez l'enfant, 1 mg/kg (max : 25 mg). Indications : diabète, insuffisance rénale, malnutrition, toxicomanie, éthylisme, troubles convulsifs, infection VIH, femmes enceintes ou allaitantes.",
    trap: "Corticothérapie : 0,5–1 mg/kg/j, 6–12 semaines, dégression dès la 4e semaine ; indications = méningite, péricardite, miliaire dyspnéisante. B6 : < 50 mg/j (enfant 1 mg/kg, max 25 mg) ; les fortes doses diminuent l'efficacité de l'isoniazide."
  },

  /* ===== ttt-22 : Chirurgie, traitements locaux et mesures adjuvantes (choix multiples) ===== */
  {
    id: "ttt-22",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant la chirurgie, les traitements locaux et les mesures adjuvantes, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Parmi les traitements locaux : ponction et/ou drainage d'une pleurésie, d'un pyopneumothorax, d'une ascite, d'un abcès froid..." },
      { id: "B", text: "La chirurgie peut concerner un tuberculome cérébral, une tuberculose ostéo-articulaire (mal de Pott), une péricardite constrictive, une hydrocéphalie, ou une TB pulmonaire multirésistante peu étendue." },
      { id: "C", text: "La chirurgie des complications/séquelles invalidantes concerne notamment les DDB, l'aspergillome et la pachypleurite engainante." },
      { id: "D", text: "Mesures adjuvantes : alimentation suffisante et équilibrée hypercalorique et hyperprotidique ; prise en charge des tares associées ; traitement symptomatique (hémoptysie, toux) ; oxygénothérapie si hypoxémie ; kinésithérapie respiratoire ; arrêt de l'intoxication alcoolo-tabagique ; arrêt temporaire du travail (tuberculeux contagieux)." },
      { id: "E", text: "Le traitement symptomatique, la prise en charge des tares associées et le contrôle de l'infection ne font pas partie des mesures adjuvantes." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "Chirurgie et traitements locaux : ponction et/ou drainage d'une pleurésie, d'un pyopneumothorax, d'une ascite, d'un abcès froid... ; chirurgie d'un tuberculome cérébral, d'une tuberculose ostéoarticulaire (mal de Pott), d'une péricardite constrictive, d'une hydrocéphalie... ; TB pulmonaire multirésistante peu étendue ; chirurgie des complications/séquelles invalidantes : DDB, aspergillome, pachypleurite engainante... Mesures adjuvantes : alimentation suffisante et équilibrée hypercalorique et hyperprotidique ; prise en charge des tares associées (diabète, IR, IH...) ; traitement symptomatique (hémoptysie, toux) ; oxygénothérapie si hypoxémie ; kinésithérapie respiratoire ; arrêt de l'intoxication alcoolo-tabagique ; arrêt du travail temporaire (tuberculeux contagieux+++) ; contrôle de l'infection en milieu de soins et à domicile.",
    trap: "Ponction/drainage (pleurésie, pyopneumothorax, ascite, abcès froid) ; chirurgie (tuberculome cérébral, mal de Pott, péricardite constrictive, hydrocéphalie, TB multirésistante peu étendue, DDB, aspergillome, pachypleurite engainante) ; mesures adjuvantes = nutrition hypercalorique/hyperprotidique, tares, symptômes, O2, kiné, sevrage alcoolo-tabagique, arrêt temporaire du travail, contrôle de l'infection."
  },

  /* ===== ttt-23 : Contrôle de l'infection en milieu de soins et à domicile (choix multiples) ===== */
  {
    id: "ttt-23",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant les mesures de contrôle de l'infection en milieu de soins et à domicile, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "En milieu de soins, la chambre d'isolation à pression négative augmente le nombre de particules infectieuses en suspension dans l'air." },
      { id: "B", text: "En milieu de soins : chambre d'isolation à pression négative ou, à défaut, chambre avec « porte maintenue fermée », avec surtout une ventilation fréquente ; isolement du patient pendant la période de contagiosité." },
      { id: "C", text: "Toute personne entrant dans la chambre d'un patient contagieux porte un masque respiratoire ; le patient porte un masque chirurgical couvrant la bouche et le nez lors des consultations et déplacements." },
      { id: "D", text: "À domicile, il est recommandé de ne pas aérer la maison et de maintenir une promiscuité étroite avec les enfants et le conjoint." },
      { id: "E", text: "À domicile : aération maximale de la maison, se couvrir la bouche en cas de toux et porter un masque chirurgical au contact des autres membres de la famille, réduire la promiscuité des enfants, du conjoint et des proches, et si possible dormir seul dans une pièce séparée et bien ventilée." }
    ],
    answers: ["B", "C", "E"],
    explanation: "En milieu de soins : chambre d'isolation à pression négative ou, à défaut, chambre avec « porte maintenue fermée » avec surtout ventilation fréquente ; isolement du patient pendant la période de contagiosité ; port de masque respiratoire pour toute personne entrant dans la chambre d'un patient contagieux ; port de masque chirurgical couvrant la bouche et le nez par le patient lors des consultations et déplacements. La chambre à pression négative offre un système de ventilation et de traitement de l'air contaminé efficace et limite le nombre de particules infectieuses en suspension dans l'air. À domicile : aération maximale de la maison ; se couvrir la bouche en cas de toux et port d'un masque chirurgical au contact avec les autres membres de la famille ; réduire la promiscuité des enfants, du conjoint et des proches ; si possible dormir seul dans une pièce séparée et suffisamment bien ventilée.",
    trap: "Milieu de soins : pression négative (ou porte fermée + ventilation fréquente), isolement pendant la contagiosité, masque respiratoire pour l'entourage, masque chirurgical pour le patient ; domicile : aération maximale, masque, réduire la promiscuité, chambre séparée si possible."
  },

  /* ===== ttt-24 : Principes du traitement — ADF et phases (choix multiples) ===== */
  {
    id: "ttt-24",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant les principes du traitement antituberculeux, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le traitement utilise en priorité les formes dissociées ; les associations à dose fixe (ADF) sont réservées aux cas d'intolérance." },
      { id: "B", text: "Le traitement utilise des médicaments antituberculeux en association à dose fixe (ADF) ; l'utilisation des formes dissociées est réservée aux cas d'intolérance à l'un des médicaments de 1ère ligne." },
      { id: "C", text: "La phase intensive vise à éliminer rapidement la majorité des bacilles et à prévenir l'émergence de la résistance ; elle associe au moins trois antituberculeux." },
      { id: "D", text: "La phase de continuation vise à éradiquer les bacilles dormants ; on y utilise en général moins de médicaments." },
      { id: "E", text: "La posologie est adaptée au terrain et au poids ; la prise est quotidienne, 7 j/7, régulière, unique, matinale, à jeun (1 heure avant le repas ou au moins 3 heures après le dernier repas)." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "Principes : utilisation des antituberculeux en ADF ; les formes dissociées sont réservées aux cas d'intolérance à l'un des médicaments de 1ère ligne. Le traitement est divisé en deux phases (schémas standardisés préconisés par le PNLAT) : phase intensive — éliminer rapidement la majorité des bacilles et prévenir l'émergence de la résistance, en associant au moins trois antituberculeux ; phase de continuation — éradiquer les bacilles dormants, en utilisant en général moins de médicaments. Posologie adéquate tenant compte du terrain et du poids ; prise quotidienne 7 j/7, régulière, unique, matinale, à jeun (1 heure avant le repas ou au moins 3 heures après le dernier repas) de tous les antibacillaires.",
    trap: "ADF en priorité (formes dissociées seulement si intolérance à un 1ère ligne) ; phase intensive ≥ 3 antituberculeux (éliminer les bacilles + prévenir la résistance) ; phase de continuation = moins de médicaments (bacilles dormants) ; prise unique matinale à jeun (1 h avant ou ≥ 3 h après le repas)."
  },

  /* ===== ttt-25 : TDO, observance et surveillance (choix multiples) ===== */
  {
    id: "ttt-25",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant le traitement directement observé (TDO), l'observance et la surveillance, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le TDO peut être administré au niveau du centre de santé de rattachement du patient (personnels de santé) ou à son domicile (identification d'un parent ou d'un proche responsable de l'administration du TDO pour les enfants), avec une dotation hebdomadaire." },
      { id: "B", text: "Le TDO se limite à la phase intensive et n'est pas recommandé chez l'enfant." },
      { id: "C", text: "L'observance du traitement antituberculeux doit être maintenue pendant toute la durée requise fixée par le médecin." },
      { id: "D", text: "La surveillance de l'efficacité du traitement est clinique et bactériologique ± radiologique, systématique par le personnel de santé traitant, selon le rythme prédéfini par le PNLAT." },
      { id: "E", text: "La surveillance des effets indésirables des médicaments antituberculeux est systématique et active par le personnel de santé, durant toute la durée du traitement." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "Administration du traitement antituberculeux directement observé (TDO) : soit au niveau du centre de santé de rattachement du patient (personnels de santé), soit à son domicile (identification d'un parent ou d'un proche responsable de l'administration du TDO pour les enfants), avec une dotation hebdomadaire. Observance du traitement pendant toute la durée requise fixée par le médecin. Surveillance de l'efficacité (clinique et bactériologique ± radiologique) de manière systématique par le personnel de santé traitant, selon le rythme prédéfini par le PNLAT. Surveillance systématique et active des effets indésirables des médicaments antituberculeux durant toute la durée du traitement.",
    trap: "TDO = centre de santé (personnels de santé) ou domicile (parent/proche pour l'enfant) + dotation hebdomadaire ; observance sur toute la durée ; surveillance de l'efficacité clinique + bactério ± radio et des effets indésirables, systématique et active."
  },

  /* ===== ttt-26 : Lieu du traitement et bilan pré-thérapeutique (choix multiples) ===== */
  {
    id: "ttt-26",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant le lieu du traitement et le bilan pré-thérapeutique, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le traitement ambulatoire est privilégié (+++) : centre de diagnostic de la tuberculose et des maladies respiratoires (CDTMR), centres de santé, dispensaires, cabinets privés ±." },
      { id: "B", text: "L'hospitalisation est indiquée notamment devant les formes graves de TB, une toxicité médicamenteuse sévère, une forme associée à une maladie chronique décompensée ou un problème d'accessibilité entravant la supervision du traitement." },
      { id: "C", text: "La sérologie VIH n'est réalisée que chez les patients présentant des signes cliniques évoquant une immunodépression." },
      { id: "D", text: "Le bilan pré-thérapeutique comprend un bilan clinique ++ et, systématiquement, une sérologie VIH ; un bilan hépatique est réalisé en cas d'ATCD hépatiques, sujets âgés, alcooliques, femmes enceintes, PVVIH, malades sous traitement hépatotoxique." },
      { id: "E", text: "Une glycémie est demandée en cas de suspicion de diabète." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Lieu du traitement : ambulatoire +++ — CDTMR, centres de santé, dispensaires, cabinets privés ±. Hospitalisation — formes graves de TB ; toxicité médicamenteuse sévère ; forme associée à une maladie chronique décompensée ; problème d'accessibilité entravant la supervision du traitement. Bilan pré-thérapeutique : bilan clinique ++ ; examen complémentaire systématique : sérologie VIH ; si terrain particulier ou signes cliniques évocateurs : bilan hépatique (ATCD hépatiques, sujets âgés, alcooliques, femmes enceintes, PVVIH, malades sous traitement hépatotoxique) et glycémie si suspicion de diabète.",
    trap: "Ambulatoire +++ (CDTMR, centres de santé, dispensaires, cabinets privés ±) ; hospitalisation = formes graves, toxicité sévère, maladie chronique décompensée, problème d'accessibilité ; sérologie VIH systématique ; bilan hépatique selon terrain ; glycémie si suspicion de diabète."
  },

  /* ===== ttt-27 : Définitions des cas (choix multiples) ===== */
  {
    id: "ttt-27",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant les définitions des cas de tuberculose, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "TB confirmée bactériologiquement (TBCB) : positivité d'un échantillon biologique (examen direct, culture, tests génotypiques ou test urinaire LF-LAM)." },
      { id: "B", text: "TB diagnostiquée cliniquement (TBDC) : tuberculose maladie diagnostiquée par un clinicien (clinique, anomalies radiographiques ou histologie évocatrice), qui a décidé de mettre en place un traitement antituberculeux." },
      { id: "C", text: "Un patient traité pendant 3 semaines dans le passé est classé comme patient déjà traité (cas antérieurement traité)." },
      { id: "D", text: "Nouveau cas : patient n'ayant jamais reçu de traitement antituberculeux ou l'ayant reçu < 1 mois ; patient déjà traité : patient traité dans le passé ≥ 1 mois (en rechute, après un échec thérapeutique ou après avoir été perdu de vue)." },
      { id: "E", text: "La tuberculose extra-pulmonaire (TEP) touche d'autres organes que les poumons : plèvre, ganglions lymphatiques, abdomen, voies génito-urinaires, peau, articulations, os, méninges." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Selon le statut bactériologique : TBCB — positivité de l'échantillon biologique (examen direct, culture ou tests génotypiques, test urinaire LF-LAM) ; TBDC — tuberculose maladie diagnostiquée par un clinicien (clinique, anomalies radiographiques ou histologie évocatrice), qui a décidé de mettre en place un traitement antituberculeux. Selon le siège anatomique : tuberculose pulmonaire (TP) ; tuberculose extra-pulmonaire (TEP) — autres organes que les poumons : plèvre, ganglions lymphatiques, abdomen, voies génito-urinaires, peau, articulations, os, méninges. Selon l'ATCD de traitement antibacillaire : nouveau cas = jamais reçu ou reçu < 1 mois ; patient déjà traité = traité dans le passé ≥ 1 mois (rechute, échec thérapeutique, perdu de vue).",
    trap: "TBCB = positivité bactériologique (ED, culture, tests génotypiques, LF-LAM) ; TBDC = diagnostic clinicien + décision de traitement ; nouveau cas = jamais traité ou < 1 mois ; déjà traité = ≥ 1 mois (rechute, échec, perdu de vue)."
  },

  /* ===== ttt-28 : Régimes thérapeutiques chez l'adulte (choix multiples) ===== */
  {
    id: "ttt-28",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant les régimes thérapeutiques chez l'adulte, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Nouveau cas : TB pulmonaire quel que soit la sévérité et autres TB extra-pulmonaires → 2 RHZE / 4 RH." },
      { id: "B", text: "TB ostéo-articulaire, TB neuro-méningée et TB miliaire → 2 RHZE / 7 RH." },
      { id: "C", text: "Chez les patients antérieurement traités pour TB, il ne faut jamais réaliser d'Xpert." },
      { id: "D", text: "Chez les patients antérieurement traités pour TB : faire Xpert ; s'il ne montre pas de résistance à la rifampicine, faire des TDS phénotypiques et prescrire 2 RHZE / 4 RH ou 2 RH2E / 7 RH en cas de rechute précoce (< 2 ans)." },
      { id: "E", text: "Si l'Xpert montre une résistance à la rifampicine, le traitement de la tuberculose résistante doit être mis en place." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Régimes thérapeutiques chez l'adulte (nouveaux cas) : TB pulmonaire quel que soit la sévérité et autres TB extra-pulmonaires → 2 RHZE / 4 RH ; TB ostéo-articulaire, TB neuro-méningée et TB miliaire → 2 RHZE / 7 RH. Patients antérieurement traités pour TB → faire Xpert : si l'Xpert ne montre pas de résistance à la rifampicine, faire des TDS phénotypiques et prescrire 2 RHZE / 4 RH ou 2 RH2E / 7 RH en cas de rechute précoce (< 2 ans) ; si résistance à la rifampicine : traitement de la tuberculose résistante +++.",
    trap: "Nouveaux cas : TB pulmonaire/extra-pulmonaire = 2 RHZE / 4 RH ; ostéo-articulaire, neuro-méningée, miliaire = 2 RHZE / 7 RH ; patient déjà traité → Xpert, TDS phénotypiques, 2 RH2E / 7 RH si rechute précoce (< 2 ans), traitement de la TB résistante si résistance à R."
  },

  /* ===== ttt-29 : Surveillance et résultats du traitement (choix multiples) ===== */
  {
    id: "ttt-29",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant la surveillance et les résultats du traitement antituberculeux, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Buts de la surveillance : évaluer l'efficacité du traitement, réajuster la posologie selon le poids, dépister et prendre en charge les effets secondaires des médicaments." },
      { id: "B", text: "Rythme clinique : début de la phase initiale (J0), fin de la phase initiale (M2), au cours de la phase d'entretien, fin du traitement (M6 ou M9), et si problème ; pour le régime de 6 mois (2 RHZE / 4 RH) : J0, M2, M4 et M6." },
      { id: "C", text: "Surveillance bactériologique : examen direct (2 BKD) selon le même rythme clinique ; surveillance radiologique : Rx thorax au début et en fin du traitement." },
      { id: "D", text: "L'abandon se définit par une reprise de la tuberculose active après déclaration de guérison, et la rechute par une interruption du traitement de plus de 2 mois." },
      { id: "E", text: "Guérison (pour TPCB) : traitement correct, prise régulière, durée suffisante, BKD négatifs en fin de traitement ; échec : 2 BKD toujours positifs au 5e mois du traitement ou positivité après négativation transitoire ; rechute : patient antérieurement traité, déclaré « guéri » ou « traitement achevé », présentant de nouveau une tuberculose active ; abandon : interruption de traitement > 2 mois." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Surveillance du traitement : buts — évaluer l'efficacité, réajuster la posologie selon le poids, dépister et prendre en charge les effets secondaires. Rythme clinique : début de la phase initiale (J0), fin de la phase initiale (M2), au cours de la phase d'entretien, fin du traitement (M6 ou M9), si problème ; pour le régime de 6 mois 2 RHZE / 4 RH : J0, M2, M4 et M6. Bactériologique : examen direct (2 BKD) selon le même rythme clinique ; radiologique : Rx thorax au début et en fin du traitement. Résultats : guérison (pour TPCB) — traitement correct, prise régulière, durée suffisante, BKD (-) en fin de traitement ; traitement achevé ou terminé (TPDC et TEP) ; échec — 2 BKD toujours positifs au 5e mois du traitement ou positivité après négativation transitoire ; rechute — patient antérieurement traité de tuberculose et déclaré « guéri » ou « traitement achevé » après une durée suffisante de traitement, qui présente de nouveau une tuberculose active ; abandon — interruption de traitement > 2 mois ; perdu de vue.",
    trap: "Surveillance : J0, M2, M4, M6 pour le régime 6 mois ; 2 BKD au même rythme ; Rx thorax début et fin ; guérison TPCB = traitement correct + prise régulière + durée suffisante + BKD négatifs en fin de traitement ; échec = 2 BKD positifs au 5e mois ou positivité après négativation ; abandon > 2 mois ; rechute = nouvelle TB active après guérison/traitement achevé."
  },

  /* ===== ttt-30 : Prévention, BCG et IEC (choix multiples) ===== */
  {
    id: "ttt-30",
    courseId: "traitement-tuberculose",
    type: "multiple",
    question: "Concernant la prévention de la tuberculose, le BCG et l'information-éducation-communication (IEC), quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La prévention comprend : dépistage précoce (enquête autour des cas de TB contagieuse) et traitement correct des cas de tuberculose maladie ; dépistage et traitement de l'ITL (chimioprophylaxie) ; vaccination BCG +++ ; déclaration obligatoire de la maladie." },
      { id: "B", text: "Le BCG (bacille de Calmette et Guérin) est un vaccin vivant atténué, dérivé de la souche de bacille bovin avirulente, présenté sous forme lyophilisée en flacons multidoses (15–20 doses) et administré par voie intradermique dès la naissance." },
      { id: "C", text: "Le BCG a peu d'effets sur la diminution de la TB dans la collectivité, mais diminue le risque des formes de TB disséminées et graves ; la durée de protection est de 10 à 15 ans." },
      { id: "D", text: "IEC : la tuberculose est une maladie grave mais qui guérit parfaitement lorsque le traitement est bien pris ; la contamination se fait par voie aérienne et le risque est très élevé chez les sujets vivant au contact d'un patient contagieux (particulièrement les enfants, le conjoint et les proches) ; la TP est souvent contagieuse avant d'être traitée mais ne l'est plus dès le 2e mois du traitement si les médicaments sont pris régulièrement." },
      { id: "E", text: "Le BCG est un vaccin inactivé, administré par voie sous-cutanée à l'âge adulte." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "Prévention : dépistage précoce (enquête autour des cas de TB contagieuse) et traitement correct des cas de tuberculose maladie ; dépistage et traitement de l'ITL (chimioprophylaxie) ; vaccination BCG +++ ; déclaration obligatoire de la maladie ; IEC (information du patient et de sa famille sur la nature de la maladie, la nature et la durée du traitement et des contrôles, l'organisation de l'enquête sur l'entourage, les risques pour les autres membres de la famille et de l'entourage). BCG : vaccin vivant atténué dérivé de la souche de bacille bovin avirulente ; forme lyophilisée (flacons multidoses, ampoule de 15–20 doses) ; voie intradermique ; dès la naissance ; peu d'effets sur la diminution de la TB dans la collectivité ; diminue le risque des formes de TB disséminées et graves ; durée de protection 10 à 15 ans. IEC traitement : traitement en ambulatoire +++ ; prise régulière (l'irrégularité est source de complications, de résistance aux médicaments et de contamination de l'entourage) ; se présenter régulièrement aux consultations et lors d'événements particuliers (effets indésirables, déplacements, allaitement et grossesse, intervention chirurgicale) ; veiller à ce que les proches déclarent le moindre symptôme, surtout chez l'enfant, et à impliquer la famille ; MHD : bonne nutrition, sevrage tabagique. Take home message : la guérison est la règle si le traitement est précoce et bien conduit ; traitement gratuit, disponible dans des structures désignées par le ministère de la santé (CDTMR+++) ; maladie à déclaration obligatoire.",
    trap: "Prévention = dépistage précoce, traitement des cas, chimioprophylaxie de l'ITL, BCG, déclaration obligatoire, IEC ; BCG = vivant atténué (bacille bovin avirulent), lyophilisé, intradermique, dès la naissance, protection 10–15 ans, protège surtout des formes disséminées/graves ; contagiosité levée dès le 2e mois si prise régulière."
  },

  /* ===== vih-01 : Introduction — complications respiratoires au cours du VIH (choix unique) ===== */
  {
    id: "vih-01",
    courseId: "vih",
    type: "single",
    question: "Parmi les propositions suivantes concernant l’infection par le VIH et ses complications respiratoires, laquelle est exacte ?",
    options: [
      { id: "A", text: "L’évolution spontanée de l’infection VIH est fréquemment marquée par des complications respiratoires infectieuses ou non infectieuses, tumorales ou non tumorales." },
      { id: "B", text: "Les infections respiratoires au cours du VIH sont toujours bénignes et leur fréquence diminue avec l’aggravation du déficit immunitaire." },
      { id: "C", text: "Au stade SIDA, les infections respiratoires opportunistes sont rares et ne sont jamais inaugurales." },
      { id: "D", text: "La trithérapie antirétrovirale aggrave la dégradation immunitaire et augmente la fréquence des infections opportunistes." },
      { id: "E", text: "La multiplicité des infections respiratoires et la variété des présentations radio-cliniques rendent le diagnostic facile et univoque." }
    ],
    answers: ["A"],
    explanation: "L’infection par le VIH est une pandémie humaine contemporaine. Son évolution spontanée est fréquemment marquée par des complications respiratoires infectieuses ou non infectieuses (tumorales et non tumorales). Les infections respiratoires peuvent être bénignes ou sévères : leur fréquence et leur sévérité augmentent au fur et à mesure de l’aggravation du déficit immunitaire (taux de CD4). Au stade SIDA, 80 % des malades présentent des infections respiratoires opportunistes (IO), souvent inaugurales du SIDA et principalement responsables des décès liés au SIDA. La trithérapie antirétrovirale augmente la survie, diminue la dégradation immunitaire et réduit la fréquence des IO. La multiplicité des infections respiratoires et la variété des présentations radio-cliniques rendent le diagnostic difficile+++.",
    trap: "Complications respiratoires infectieuses mais aussi non infectieuses (tumorales/non tumorales) ; fréquence et sévérité augmentent quand les CD4 baissent ; IO fréquentes et souvent inaugurales au stade SIDA ; multiplicité et variété des tableaux = diagnostic difficile."
  },

  /* ===== vih-02 : Épidémiologie et poids des IO respiratoires (choix multiples) ===== */
  {
    id: "vih-02",
    courseId: "vih",
    type: "multiple",
    question: "Concernant l’épidémiologie de l’infection VIH et la fréquence des infections respiratoires opportunistes, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La majorité des PVVIH se situe dans la Région européenne de l’OMS (environ 65 %)." },
      { id: "B", text: "Au stade du SIDA, environ 80 % des malades présentent des infections respiratoires opportunistes, souvent inaugurales du SIDA et principalement responsables des décès liés au SIDA." },
      { id: "C", text: "En 2024, l’OMS estimait 40,8 millions de PVVIH dans le monde, 1,3 million de nouvelles infections à VIH et environ 630 000 décès liés au sida." },
      { id: "D", text: "Grâce à l’élargissement des thérapies antirétrovirales, environ 77 % des personnes séropositives recevaient un traitement en 2024 (OMS)." },
      { id: "E", text: "La tuberculose reste la principale infection opportuniste respiratoire chez les PVVIH ; le Maroc comptait environ 23 500 PVVIH en 2025, avec une prévalence plus élevée dans certaines populations clés (travailleurs de sexe, homosexuels, toxicomanes, migrants)." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "En 2024 (OMS), on estimait 40,8 millions de PVVIH dans le monde, 1,3 million de nouvelles infections à VIH et environ 630 000 décès liés au sida. La majorité des PVVIH se trouve dans la Région africaine de l’OMS (≈ 65 %). Environ 77 % des personnes séropositives recevaient un traitement en 2024 grâce à l’élargissement des thérapies antirétrovirales. La tuberculose reste la principale infection opportuniste respiratoire chez les PVVIH, particulièrement en zones à forte prévalence du VIH et de la TB. Le Maroc comptait environ 23 500 PVVIH en 2025, avec une prévalence faible en population générale mais plus élevée dans certaines populations clés (travailleurs de sexe, homosexuels, toxicomanes, migrants). Au stade SIDA, 80 % des malades présentent des IO respiratoires, souvent inaugurales et principalement responsables des décès.",
    trap: "Région africaine ≈ 65 % (et non européenne) ; 2024 : 40,8 millions de PVVIH, 1,3 million de nouvelles infections, 630 000 décès, ≈ 77 % sous traitement ; tuberculose = 1ère IO respiratoire ; Maroc ≈ 23 500 PVVIH en 2025."
  },

  /* ===== vih-03 : Historique et types de VIH (choix unique) ===== */
  {
    id: "vih-03",
    courseId: "vih",
    type: "single",
    question: "Parmi les propositions suivantes concernant l’historique et les types de VIH, laquelle est exacte ?",
    options: [
      { id: "A", text: "Le VIH a été découvert pour la première fois aux États-Unis en 1920." },
      { id: "B", text: "Le VIH-2 est plus rare, localisé essentiellement en Afrique de l’Ouest, moins virulent et naturellement résistant aux INN." },
      { id: "C", text: "Le VIH-1 est le virus le moins répandu, le moins virulent et il résiste naturellement aux INN." },
      { id: "D", text: "Le virus de l’immunodéficience simienne (VIS) est le virus responsable du SIDA chez l’homme." },
      { id: "E", text: "Le VIH-1 et le VIH-2 ont la même répartition géographique et la même virulence." }
    ],
    answers: ["B"],
    explanation: "Depuis 1920, l’infection par le VIH était considérée au départ comme une maladie animale transmise à l’homme de certains types de singes ou de chimpanzés : le virus de l’immunodéficience simienne (VIS) aurait pu se transformer en VIH et, en chassant et en mangeant des chimpanzés, les humains auraient pu le contracter. La découverte du VIH pour la 1ère fois aux États-Unis date de 1981. Il existe 2 types distincts par leur répartition géographique, leur virulence et leur sensibilité aux ARV : le VIH-1, le plus répandu dans le monde entier, le plus virulent, évoluant plus vite vers le SIDA et naturellement sensible aux INN ; le VIH-2, plus rare, localisé essentiellement en Afrique de l’Ouest, moins virulent et ayant une résistance naturelle aux INN.",
    trap: "Origine animale depuis 1920 (VIS/chimpanzés), découverte du VIH en 1981 aux États-Unis ; VIH-1 = mondial, plus virulent, sensible aux INN ; VIH-2 = Afrique de l’Ouest, moins virulent, résistant naturellement aux INN."
  },

  /* ===== vih-04 : Structure du VIH (choix multiples) ===== */
  {
    id: "vih-04",
    courseId: "vih",
    type: "multiple",
    question: "Concernant la structure du VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le VIH est un rétrovirus constitué de protéines d’enveloppe (gp41, gp120), d’une bicouche phospholipidique, de protéines de structure (capside, nucléocapside, matrice protéique p17) et de 3 enzymes virales." },
      { id: "B", text: "La gp120 est une enzyme virale indispensable à la réplication et une cible des traitements." },
      { id: "C", text: "Les 3 enzymes virales sont la transcriptase inverse, l’intégrase et la protéase ; elles sont indispensables à la réplication et constituent des cibles thérapeutiques." },
      { id: "D", text: "Le patrimoine génétique du VIH est constitué de 2 ARN." },
      { id: "E", text: "La structure du VIH comprend une matrice protéique p17 et une enveloppe lipidique." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "Le VIH est un rétrovirus constitué de : 1) protéines de l’enveloppe : gp41, gp120, bicouche phospholipidique ; 2) protéines de structure : capside, nucléocapside, matrice protéique (p17) ; 3) 3 enzymes virales : transcriptase inverse, intégrase, protéase — indispensables à sa réplication et cibles des traitements ; 4) 2 ARN, patrimoine génétique du virus. La gp120 est la glycoprotéine de fixation de l’enveloppe (fixation au marqueur CD4), et non une enzyme virale ; la gp41 est la glycoprotéine transmembranaire impliquée dans la fusion.",
    trap: "Rétrovirus : gp41/gp120 + enveloppe lipidique ; capside, nucléocapside, p17 ; 3 enzymes = transcriptase inverse, intégrase, protéase (indispensables et cibles) ; 2 ARN. La gp120 n’est pas une enzyme : elle sert à la fixation sur CD4."
  },

  /* ===== vih-05 : Réplication du VIH (choix multiples) ===== */
  {
    id: "vih-05",
    courseId: "vih",
    type: "multiple",
    question: "Concernant la réplication du VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Les principales cellules cibles du VIH sont les lymphocytes T possédant à leur surface le marqueur CD4 (LTCD4)." },
      { id: "B", text: "Le VIH est incapable d’assurer par lui-même sa réplication ; il se fixe sur le marqueur CD4 grâce à la gp120." },
      { id: "C", text: "Le VIH se fixe sur le marqueur CD4 grâce à la gp41, puis fusionne avec la membrane cellulaire grâce à la gp120." },
      { id: "D", text: "Après reconnaissance et fusion, les 2 ARN viraux et quelques protéines enzymatiques entrent dans la cellule ; l’ARN viral est transcrit en ADN viral par la transcriptase inverse, puis intégré, transcrit et traduit." },
      { id: "E", text: "La réplication aboutit à l’assemblage et à la sortie de VIH nouvellement produits." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Les principales cellules cibles du VIH sont les lymphocytes T du système immunitaire possédant à leur surface le marqueur CD4 (LTCD4). Le VIH est incapable d’assurer par lui-même sa réplication. Pour se répliquer : 1) reconnaissance entre le VIH et le LTCD4 — le VIH s’attaque au LTCD4 en se fixant sur le marqueur CD4 grâce à la gp120 ; 2) fusion de l’enveloppe virale et de la membrane cellulaire du LTCD4 (gp41) ; 3) entrée des 2 molécules d’ARN viral et de quelques protéines enzymatiques dans la cellule attaquée pour l’infecter et utiliser sa machinerie pour sa réplication. Puis : transcription inverse (ARN viral → ADN viral), intégration (ADN viral intégré), transcription, traduction (protéines virales), assemblage et sortie de VIH nouvellement produits.",
    trap: "Cible = LTCD4 ; fixation sur CD4 par gp120, fusion par gp41 (ne pas inverser) ; entrée de 2 ARN + enzymes ; transcription inverse ARN→ADN, intégration, transcription, traduction, assemblage, sortie."
  },

  /* ===== vih-06 : Histoire naturelle — phase chronique (choix unique) ===== */
  {
    id: "vih-06",
    courseId: "vih",
    type: "single",
    question: "Parmi les propositions suivantes concernant l’histoire naturelle de l’infection VIH, laquelle est exacte ?",
    options: [
      { id: "A", text: "La phase chronique dure 2 à 6 semaines et est asymptomatique." },
      { id: "B", text: "La phase aiguë (primo-infection) est asymptomatique, avec une sérologie positive et une charge virale faible." },
      { id: "C", text: "La phase chronique est une latence clinique durant 2 à plus de 10 ans, avec une sérologie positive, une charge virale faible se stabilisant en plateau et une chute lente et progressive des CD4." },
      { id: "D", text: "La phase de SIDA dure environ 2 à 4 ans, avec une sérologie négative et des CD4 élevés." },
      { id: "E", text: "La phase aiguë associe une sérologie positive d’emblée et une chute lente des CD4." }
    ],
    answers: ["C"],
    explanation: "L’histoire naturelle est l’évolution spontanée, habituelle et prévisible de l’infection VIH en l’absence de traitement ; elle comporte 3 phases : primo-infection, phase chronique et phase de SIDA. La phase aiguë (primo-infection) fait suite au 1er contact avec le virus, dure 2 à 6 semaines et associe des symptômes pseudo-grippaux (fièvre, asthénie, rash, adénopathies), une charge virale élevée (1 à 10 milliards/j de virus), une chute brutale et rapide des CD4 et une sérologie négative. La phase chronique est une latence clinique de 2 à plus de 10 ans, asymptomatique, avec une charge virale faible se stabilisant en plateau, une chute lente et progressive des CD4 et une sérologie positive. La phase de SIDA dure environ 2 à 4 ans, est symptomatique (IO), avec une charge virale élevée, une chute des CD4 à des niveaux très bas (< 200/mm3) et une sérologie positive.",
    trap: "Aiguë : 2–6 semaines, charge virale élevée (1–10 milliards/j), chute brutale des CD4, sérologie négative ; chronique : 2 à > 10 ans, asymptomatique, charge virale faible en plateau, sérologie positive, chute lente des CD4 ; SIDA : ≈ 2–4 ans, IO, CD4 < 200/mm3, sérologie positive."
  },

  /* ===== vih-07 : Histoire naturelle — caractéristiques des phases (choix multiples) ===== */
  {
    id: "vih-07",
    courseId: "vih",
    type: "multiple",
    question: "Concernant les phases de l’histoire naturelle de l’infection VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La phase aiguë (primo-infection) fait suite au 1er contact avec le virus, dure 2 à 6 semaines et est marquée par une contagiosité élevée." },
      { id: "B", text: "La primo-infection associe des symptômes pseudo-grippaux (fièvre, asthénie, rash, adénopathies), une charge virale élevée (1 à 10 milliards/j de virus), une chute brutale et rapide des CD4 et une sérologie négative." },
      { id: "C", text: "La phase de SIDA se manifeste par des infections opportunistes, dure environ 2 à 4 ans, avec une charge virale élevée et une chute des CD4 à des niveaux très bas (< 200/mm3)." },
      { id: "D", text: "Pendant la phase chronique, la charge virale est élevée, les CD4 chutent rapidement et la sérologie reste négative." },
      { id: "E", text: "La phase chronique est asymptomatique ; la sérologie est positive et la charge virale faible se stabilise en plateau." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Phase aiguë (primo-infection) : fait suite au 1er contact avec le virus, contagiosité élevée, durée 2 à 6 semaines, symptômes pseudo-grippaux (fièvre, asthénie, rash, adénopathies), charge virale élevée (1 à 10 milliards/j de virus), chute brutale et rapide des CD4, sérologie négative. Phase chronique : latence clinique, durée 2 à > 10 ans, asymptomatique, charge virale faible se stabilisant en plateau, chute lente et progressive des CD4, sérologie positive. Phase de SIDA : infections opportunistes, durée ≈ 2 à 4 ans, symptomatique, charge virale élevée, chute des CD4 à des niveaux très bas (< 200/mm3), sérologie positive. L’évolution du système immunitaire associe aussi la réponse des LT cytotoxiques CD8 et les anticorps anti-VIH.",
    trap: "Phase aiguë = contagiosité élevée, sérologie négative, CD4 en chute brutale ; phase chronique = asymptomatique, charge virale faible en plateau, sérologie positive, CD4 en chute lente ; SIDA = IO, ≈ 2–4 ans, CD4 < 200/mm3."
  },

  /* ===== vih-08 : Infections bactériennes — poids et agents des pneumonies communautaires (choix multiples) ===== */
  {
    id: "vih-08",
    courseId: "vih",
    type: "multiple",
    question: "Concernant les bronchopneumopathies bactériennes au cours du VIH et leurs agents pathogènes, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Les bronchopneumopathies bactériennes représentent 45 % des infections pulmonaires au stade SIDA et sont responsables de 35 à 50 % des IRA au stade SIDA." },
      { id: "B", text: "Elles peuvent être bénignes (bronchites, pharyngites, sinusites) ou sévères (pneumonies communautaires ou à germes opportunistes) ; leur fréquence et leur sévérité augmentent avec l’aggravation du déficit immunitaire." },
      { id: "C", text: "Streptococcus pneumoniae (40 %) est le germe le plus fréquent quel que soit le stade de la maladie VIH, volontiers de sensibilité diminuée à la pénicilline ; Haemophilus influenzae (16 %) est le second agent en cause." },
      { id: "D", text: "Legionella pneumophila (0,5 à 16 %) et Mycoplasma pneumoniae sont plus rarement rencontrés ; Pseudomonas aeruginosa et Staphylococcus aureus (toxicomanes) surviennent parfois en cas d’immunodépression importante, et les entérobactéries sont plus rares." },
      { id: "E", text: "Les pneumonies bactériennes au cours du VIH sont exclusivement dues à des germes opportunistes et ne surviennent qu’au stade SIDA." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "Les bronchopneumopathies bactériennes représentent 45 % des infections pulmonaires au stade SIDA. Elles peuvent être bénignes (bronchites, pharyngites, sinusites) ou sévères (pneumonies communautaires ou à germes opportunistes) ; leur fréquence et leur sévérité augmentent au fur et à mesure de l’aggravation du déficit immunitaire. Elles sont responsables de 35 à 50 % des IRA au stade SIDA. Agents des pneumonies et bronchopneumonies communautaires : Streptococcus pneumoniae (40 %), le plus fréquent quel que soit le stade de la maladie VIH (comme en population générale), volontiers de sensibilité diminuée à la pénicilline ; Haemophilus influenzae (16 %), second agent ; bactéries atypiques : Legionella pneumophila (0,5 à 16 %), Mycoplasma pneumoniae plus rarement ; Pseudomonas aeruginosa et Staphylococcus aureus (toxicomanes) parfois en cas d’immunodépression importante++ ; entérobactéries (Klebsiella pneumoniae, Escherichia coli et autres BGN) plus rares.",
    trap: "Bactériennes = 45 % des infections pulmonaires au stade SIDA et 35–50 % des IRA ; pneumocoque 40 % (1er, sensibilité diminuée à la pénicilline), H. influenzae 16 % (2e) ; Legionella 0,5–16 % ; P. aeruginosa/S. aureus chez le toxicomane très immunodéprimé."
  },

  /* ===== vih-09 : Pneumonies communautaires — facteurs de risque et tableau radio-clinique (choix multiples) ===== */
  {
    id: "vih-09",
    courseId: "vih",
    type: "multiple",
    question: "Concernant les facteurs de risque et le tableau radio-clinique des pneumonies bactériennes communautaires au cours du VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Les facteurs de risque comprennent un taux de CD4 > 400/mm3 et l’absence d’antécédent de pneumonie." },
      { id: "B", text: "Facteurs de risque : CD4 < 400/mm3, phénomènes obstructifs post-infectieux (DDB et séquelles parenchymateuses post-infectieuses), neutropénie secondaire à un traitement concomitant (chimiothérapie, antiviraux)." },
      { id: "C", text: "Autres facteurs de risque : toxicomanie IV ou inhalée, tabagisme actif, âge > 65 ans, antécédent de pneumonie bactérienne et/ou opportuniste." },
      { id: "D", text: "Chez les patients pas ou peu immunodéprimés, le tableau et le pronostic sont similaires à ceux de l’immunocompétent." },
      { id: "E", text: "Chez les patients très immunodéprimés, les pneumonies sont souvent multilobaires et compliquées d’IRA, de bactériémies (pneumocoque 90 %) et de pleurésies purulentes (30 %) ; l’imagerie peut montrer des opacités réticulo-nodulaires et des foyers de condensation multifocaux atypiques." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "Facteurs de risque de pneumonies bactériennes communautaires au cours du VIH : taux de CD4 < 400/mm3 ; phénomènes obstructifs post-infectieux (DDB et séquelles parenchymateuses post-infectieuses) ; neutropénie secondaire à un traitement concomitant (chimiothérapie, antiviraux) ; toxicomanie IV ou inhalée, tabagisme actif, âge > 65 ans ; antécédent de pneumonie bactérienne et/ou opportuniste. Le tableau radio-clinique varie selon le degré d’immunodépression : chez les patients pas ou peu immunodéprimés, tableau et pronostic similaires à ceux de l’immunocompétent ; chez les patients très immunodéprimés, tableau plus sévère avec pneumonies souvent multilobaires et compliquées d’IRA, de bactériémies (pneumocoque 90 %) et de pleurésies purulentes (30 %) ; l’imagerie montre des anomalies plus atypiques : opacités réticulo-nodulaires et foyers de condensation pneumonique multifocales.",
    trap: "CD4 < 400/mm3 (et non > 400) ; DDB/séquelles post-infectieuses, neutropénie, toxicomanie, tabac, âge > 65 ans, ATCD de pneumonie ; peu immunodéprimé = tableau de l’immunocompétent ; très immunodéprimé = multilobaire, IRA, bactériémie 90 %, pleurésie purulente 30 %, imagerie atypique réticulo-nodulaire/multifocale."
  },

  /* ===== vih-10 : Pneumonies communautaires — diagnostic microbiologique (choix multiples) ===== */
  {
    id: "vih-10",
    courseId: "vih",
    type: "multiple",
    question: "Concernant le diagnostic microbiologique des pneumonies bactériennes communautaires au cours du VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Les hémocultures ont une rentabilité de 45 à 95 % ; l’ECBE (spontanée ou induite) et l’aspiration endotrachéale (Legionella spp+) font partie des prélèvements." },
      { id: "B", text: "La bronchoscopie avec LBA n’est jamais indiquée chez le patient très immunodéprimé ; l’examen de référence reste l’expectoration." },
      { id: "C", text: "Chez le patient ventilé avec abord trachéal, des prélèvements endobronchiques sont possibles ; une ponction pleurale est réalisée en cas de pleurésie associée." },
      { id: "D", text: "Les antigénuries légionnelle et pneumococcique sont utiles ; la bronchoscopie avec LBA est l’examen de référence+++ chez les patients très immunodéprimés (CD4 < 200/mm3)." },
      { id: "E", text: "Les biopsies bronchiques ou trans-bronchiques associées au LBA permettent le diagnostic différentiel avec les pneumopathies non infectieuses+++." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "Diagnostic microbiologique (ED + C) des pneumonies communautaires : hémocultures (rentabilité 45 à 95 %) ; ECBE (spontanée ou induite), aspiration endotrachéale (Legionella spp+) ; prélèvements endobronchiques chez le patient ventilé avec abord trachéal ; ponction pleurale en cas de pleurésie associée ; antigénuries légionnelle et pneumococcique ; bronchoscopie + LBA = examen de référence+++ chez les patients très immunodéprimés (CD4 < 200/mm3). NB : les biopsies bronchiques ou trans-bronchiques + LBA permettent le diagnostic différentiel avec les pneumopathies non infectieuses+++.",
    trap: "Hémocultures 45–95 % ; ECBE, aspiration endotrachéale (Legionella), prélèvements endobronchiques si ventilé, ponction pleurale si épanchement, antigénuries Legionella/pneumocoque ; bronchoscopie + LBA = référence chez CD4 < 200/mm3 ; biopsies + LBA pour éliminer une pneumopathie non infectieuse."
  },

  /* ===== vih-11 : Pneumonies communautaires — traitement et prévention (choix multiples) ===== */
  {
    id: "vih-11",
    courseId: "vih",
    type: "multiple",
    question: "Concernant le traitement curatif et préventif des pneumonies bactériennes communautaires au cours du VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Le traitement curatif repose sur une antibiothérapie empirique ciblant impérativement le pneumocoque et Haemophilus influenzae." },
      { id: "B", text: "En première intention : céftriaxone (1 à 2 g/j) ou amoxicilline-acide clavulanique (3 g/j), ± macrolides en cas de formes sévères faisant redouter une légionellose." },
      { id: "C", text: "La durée moyenne du traitement est de 21 jours, et les macrolides sont systématiques dans toutes les formes." },
      { id: "D", text: "La durée moyenne du traitement est de 7 jours." },
      { id: "E", text: "La prévention associe la vaccination anti-pneumococcique et anti-grippale ainsi que l’arrêt du tabac." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Traitement curatif des pneumonies communautaires : antibiothérapie empirique ciblant impérativement le pneumocoque et Haemophilus influenzae ; en 1ère intention, ceftriaxone (1 à 2 g/j) ou amoxicilline-acide clavulanique (3 g/j) ± macrolides (si formes sévères redoutant une légionellose) ; durée moyenne du traitement : 7 jours. Prévention : vaccination anti-pneumococcique et anti-grippale ; arrêt du tabac.",
    trap: "Céftriaxone 1–2 g/j ou amoxicilline-acide clavulanique 3 g/j, macrolides seulement si forme sévère/légionellose suspectée ; durée moyenne 7 jours (pas 21) ; prévention = vaccins pneumococcique et antigrippal + arrêt du tabac."
  },

  /* ===== vih-12 : Pneumonie bactérienne « inhabituelle » — Nocardia spp (choix unique) ===== */
  {
    id: "vih-12",
    courseId: "vih",
    type: "single",
    question: "Parmi les propositions suivantes concernant l’infection à Nocardia spp au cours du VIH, laquelle est exacte ?",
    options: [
      { id: "A", text: "L’infection à Nocardia survient essentiellement pour un taux de CD4 > 500/mm3." },
      { id: "B", text: "Elle se limite à des infiltrats interstitiels diffus des bases, sans masse ni nécrose." },
      { id: "C", text: "Le diagnostic repose uniquement sur la sérologie et l’antigénurie." },
      { id: "D", text: "Elle survient pour un taux de CD4 autour de 100/mm3 et se présente comme une pneumonie ou une masse souvent nécrosée prédominant dans les lobes supérieurs ; le diagnostic repose sur la culture (expectorations, aspiration bronchique, LBA+++) et l’analyse histologique (biopsie bronchique)." },
      { id: "E", text: "Le traitement de référence est la monothérapie par amoxicilline pendant 3 jours." }
    ],
    answers: ["D"],
    explanation: "L’infection à Nocardia spp (actinomycète) survient pour un taux de CD4 autour de 100/mm3. Elle se présente comme une pneumonie ou une masse souvent nécrosée prédominant dans les lobes supérieurs. Le diagnostic repose sur la culture (expectorations, aspiration bronchique et LBA+++) et sur l’analyse histologique (biopsie bronchique). Le traitement associe cotrimoxazole, imipénème et C3G ± macrolides.",
    trap: "Nocardia (actinomycète) : CD4 ≈ 100/mm3, pneumonie ou masse nécrosée des lobes supérieurs, diagnostic par culture (LBA+++) + histologie (biopsie bronchique), traitement cotrimoxazole + imipénème + C3G ± macrolides."
  },

  /* ===== vih-13 : Tuberculose et VIH — poids et difficultés (choix multiples) ===== */
  {
    id: "vih-13",
    courseId: "vih",
    type: "multiple",
    question: "Concernant la tuberculose au cours de l’infection VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "C’est la maladie opportuniste la plus fréquente chez les PVVIH et l’une des causes principales de mortalité (≥ 25 % des décès liés à la tuberculose)." },
      { id: "B", text: "L’infection VIH est la 1ère cause de l’augmentation de l’incidence de la tuberculose dans le monde (risque multiplié par 20 à 37)." },
      { id: "C", text: "La co-infection VIH-TB est responsable d’une forte morbi-mortalité dans les pays en voie de développement (11 à 50 %)." },
      { id: "D", text: "Le diagnostic de tuberculose au cours du VIH est toujours facile et les présentations radiocliniques sont typiques ; les interactions médicamenteuses et l’IRIS sont exceptionnels." },
      { id: "E", text: "Le traitement expose à des interactions entre antituberculeux et ARV et à un syndrome inflammatoire de reconstitution immunitaire (IRIS), qui n’est pas rare." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "La tuberculose est la maladie opportuniste la plus fréquente chez les PVVIH et l’une des causes principales de mortalité chez les PVVIH (≥ 25 % des décès dus à la tuberculose). L’infection VIH est la 1ère cause de l’augmentation de l’incidence de la tuberculose dans le monde (risque × 20 à 37 fois). La co-infection VIH-TB est la cause d’une forte morbi-mortalité dans les pays en voie de développement (11–50 %). Le diagnostic est parfois difficile en raison de présentations radiocliniques atypiques. Le traitement expose à des interactions médicamenteuses entre antituberculeux et ARV et à un syndrome inflammatoire de reconstitution immunitaire (IRIS) qui n’est pas rare.",
    trap: "TB = 1ère maladie opportuniste et ≥ 25 % des décès des PVVIH ; VIH = 1ère cause d’augmentation de l’incidence mondiale de la TB (risque × 20–37) ; co-infection = 11–50 % de morbi-mortalité dans les pays en développement ; diagnostic parfois difficile (formes atypiques), interactions et IRIS non rares."
  },

  /* ===== vih-14 : Tuberculose — agents pathogènes et transmission (choix multiples) ===== */
  {
    id: "vih-14",
    courseId: "vih",
    type: "multiple",
    question: "Concernant les agents pathogènes et la transmission de la tuberculose au cours du VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Les mycobactéries en cause appartiennent au complexe tuberculosis : Mycobacterium tuberculosis (hominis), Mycobacterium africanum et Mycobacterium bovis." },
      { id: "B", text: "Le principal réservoir est l’homme." },
      { id: "C", text: "La transmission est principalement aérienne par les gouttelettes de Flügge." },
      { id: "D", text: "Une transmission digestive reste possible (lait de vache, viande...)." },
      { id: "E", text: "La transmission est exclusivement digestive (lait de vache, viande), la transmission aérienne par les gouttelettes de Flügge étant exceptionnelle." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "Agents pathogènes de la tuberculose : mycobactéries du complexe tuberculosis — Mycobacterium tuberculosis (hominis), Mycobacterium africanum et Mycobacterium bovis. Le principal réservoir est l’homme. La transmission est principalement aérienne par les gouttelettes de Flügge, mais une transmission digestive reste possible (lait de vache, viande...).",
    trap: "Complexe tuberculosis = M. tuberculosis (hominis), M. africanum, M. bovis ; réservoir humain ; transmission surtout aérienne (gouttelettes de Flügge), digestive possible (lait/viande)."
  },

  /* ===== vih-15 : Tuberculose — tableau selon le taux de CD4 (choix multiples) ===== */
  {
    id: "vih-15",
    courseId: "vih",
    type: "multiple",
    question: "Concernant le tableau clinique, radiologique, immunologique et histologique de la tuberculose selon le taux de CD4, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Chez un patient avec CD4 > 250/mm3, la présentation est toujours grave avec une IDRT négative et une absence de granulome." },
      { id: "B", text: "Chez un patient avec CD4 > 250/mm3, la présentation clinique est similaire à celle de l’immunocompétent ; l’imagerie montre une atteinte des lobes supérieurs et des excavations ; l’IDRT est positive et l’histologie montre un GEGC avec nécrose caséeuse." },
      { id: "C", text: "Pour 100 < CD4 < 250/mm3, les signes respiratoires sont peu marqués, les signes extra-respiratoires fréquents ; l’imagerie montre une atteinte volontiers des lobes inférieurs (bases) et une TB multifocale (miliaire, ganglionnaire, pleurale...) ; l’IDRT est fréquemment négative et le granulome moins marqué." },
      { id: "D", text: "Pour CD4 < 100/mm3, l’altération de l’état général est au premier plan, les signes respiratoires sont discrets ou absents, avec une fréquence des TEP et des formes pharmaco-résistantes." },
      { id: "E", text: "Pour CD4 < 100/mm3, l’imagerie peut être normale, l’IDRT est négative et l’histologie montre une absence de granulome." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "La tuberculose peut se voir à n’importe quel stade de la maladie ; le tableau radio-clinique dépend du degré d’immunodépression (taux de CD4). CD4 > 250 : présentation clinique similaire à celle de l’immunocompétent ; imagerie : atteinte des lobes supérieurs, excavations ; IDRT positive ; histologie : GEGC + nécrose caséeuse. 100 < CD4 < 250 : signes respiratoires peu marqués, signes extra-respiratoires fréquents ; imagerie : atteinte volontiers des lobes inférieurs (bases), TB multifocale (miliaire, ganglionnaire, pleurale...) ; IDRT fréquemment négative ; granulome moins marqué. CD4 < 100 : AEG au 1er plan, signes respiratoires discrets ou absents, fréquence des TEP et des formes pharmaco-résistantes ; imagerie pouvant être normale ; IDRT négative ; absence de granulome.",
    trap: "CD4 > 250 : comme l’immunocompétent, lobes supérieurs + excavations, IDRT positive, GEGC + nécrose caséeuse ; 100–250 : signes respiratoires discrets, extra-respiratoires fréquents, bases, multifocal, IDRT souvent négative, granulome moins marqué ; CD4 < 100 : AEG, signes respiratoires discrets/absents, TEP et pharmacorésistance, imagerie normale possible, IDRT négative, pas de granulome."
  },

  /* ===== vih-16 : Tuberculose — diagnostic microbiologique et histologique (choix multiples) ===== */
  {
    id: "vih-16",
    courseId: "vih",
    type: "multiple",
    question: "Concernant le diagnostic microbiologique et histologique de la tuberculose au cours du VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "L’examen direct (sensibilité de 80 %) recherche des BAAR dans les prélèvements (expectoration, LBA, liquide pleural, prélèvements d’organes extrathoraciques atteints), mais il est souvent négatif." },
      { id: "B", text: "La culture sur milieux liquides (Bactec) diminue la sensibilité et allonge le délai de 2 semaines à 6 semaines." },
      { id: "C", text: "La culture sur milieux liquides (Bactec)+++ améliore la sensibilité et réduit le délai de 6 semaines à 2 semaines." },
      { id: "D", text: "L’histologie d’une biopsie bronchique ou trans-bronchique montre un granulome tuberculoïde en l’absence de mise en évidence de BAAR." },
      { id: "E", text: "Gene Xpert (recommandé par l’OMS) a une bonne sensibilité et spécificité, permet de dépister la TB en quelques heures et d’évaluer la résistance à la rifampicine ; le Quantiféron-TB a peu d’intérêt en cas de co-infection car sa sensibilité diminue avec le taux de CD4." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "Examen direct (sensibilité 80 %) : mise en évidence de BAAR dans les prélèvements (expectoration, LBA, liquide pleural, prélèvements d’organes extrathoraciques atteints) ; il est souvent négatif. Culture : sur milieux liquides (Bactec)+++ → améliore la sensibilité et réduit le délai de 6 semaines à 2 semaines. Histologie : biopsie bronchique ou trans-bronchique → granulome tuberculoïde (en l’absence de mise en évidence de BAAR). Gene Xpert (recommandé par l’OMS) : bonne sensibilité et spécificité, permet de dépister la TB en quelques heures et d’évaluer la résistance à la rifampicine. Quantiféron-TB : peu d’intérêt en cas de co-infection, car sa sensibilité diminue avec le taux de CD4.",
    trap: "ED sensibilité 80 % mais souvent négatif ; Bactec = améliore la sensibilité et réduit 6 semaines → 2 semaines ; histologie = granulome tuberculoïde ; Gene Xpert = diagnostic rapide + résistance à la rifampicine ; Quantiféron-TB peu utile car sensibilité ↓ quand CD4 ↓."
  },

  /* ===== vih-17 : Tuberculose — traitement antituberculeux et TARV (choix multiples) ===== */
  {
    id: "vih-17",
    courseId: "vih",
    type: "multiple",
    question: "Concernant le traitement antituberculeux et antirétroviral chez le patient co-infecté TB/VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Tout patient co-infecté TB/VIH doit être immédiatement mis sous traitement antituberculeux et bénéficier systématiquement d’un traitement antirétroviral (TARV), indépendamment du taux de CD4." },
      { id: "B", text: "Les principes et les schémas thérapeutiques des nouveaux cas de TB pharmacosensible sont les mêmes que chez les non-VIH ; les molécules utilisées sont R, H, Z et E ; un suivi thérapeutique renforcé est nécessaire en raison du risque élevé d’effets secondaires." },
      { id: "C", text: "Le TARV associe 2 ARV : un inhibiteur nucléotidique de la transcriptase inverse et un inhibiteur de l’intégrase ; les inhibiteurs des protéases ne sont pas utilisés." },
      { id: "D", text: "Si le patient est déjà sous TARV, on poursuit le TARV sans interruption parallèlement au démarrage du traitement antituberculeux." },
      { id: "E", text: "Si le patient n’est pas encore sous TARV : le traitement antituberculeux est débuté en 1er ; si CD4 < 50/mm3, le TARV débute au plus tard la 2e semaine suivant le début du traitement antituberculeux quelle que soit la forme de TB ; si CD4 ≥ 50/mm3, le TARV est introduit après 2 semaines de traitement antituberculeux, sauf en cas de TB neuro-méningée (après 4 à 8 semaines)." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Traitement antituberculeux : tout patient co-infecté par la TB/VIH doit être immédiatement mis sous traitement antituberculeux et bénéficier systématiquement d’un traitement antirétroviral (TARV), indépendamment du taux de CD4. Mêmes principes du traitement antituberculeux (+ suivi thérapeutique renforcé car risque élevé d’effets secondaires) ; mêmes schémas thérapeutiques pour les nouveaux cas de TB pharmacosensible que chez les non-VIH ; molécules R, H, Z et E. Traitement antirétroviral (TARV) : association de 3 ARV — inhibiteurs nucléotidiques de la transcriptase inverse (IN), inhibiteurs des protéases (IP), inhibiteur de l’intégrase (II). Modalités : si le patient est déjà sous TARV, poursuivre le TARV sans interruption parallèlement au démarrage du traitement antituberculeux ; s’il n’est pas encore sous TARV, traitement antituberculeux en 1er puis TARV selon le niveau d’immunodépression et la localisation de la TB : si CD4 < 50/mm3, TARV au plus tard la 2e semaine suivant le début du traitement antituberculeux, quelle que soit la forme de TB ; si CD4 ≥ 50/mm3, introduire le TARV après 2 semaines de traitement antituberculeux, à l’exception de la TB neuro-méningée (après 4 à 8 semaines).",
    trap: "TB/VIH : antituberculeux immédiat + TARV systématique quel que soit le CD4 ; mêmes schémas R,H,Z,E que chez le non-VIH mais suivi renforcé ; TARV = 3 ARV (IN + IP + II) ; déjà sous TARV → ne pas interrompre ; CD4 < 50 → TARV ≤ 2e semaine ; CD4 ≥ 50 → après 2 semaines, sauf TB neuro-méningée (4–8 semaines)."
  },

  /* ===== vih-18 : Tuberculose — traitements associés, interactions et chimioprophylaxie (choix multiples) ===== */
  {
    id: "vih-18",
    courseId: "vih",
    type: "multiple",
    question: "Concernant les traitements associés, les interactions et la chimioprophylaxie de la tuberculose chez le patient VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La prophylaxie par cotrimoxazole protège efficacement contre plusieurs infections opportunistes bactériennes et parasitaires (Pneumocystis jirovecii, Toxoplasma gondii...) ; elle est indiquée systématiquement chez l’enfant de moins de 15 ans et en cas de CD4 < 200/mm3 chez une personne de plus de 15 ans." },
      { id: "B", text: "La vitaminothérapie B6 (pyridoxine) est indiquée systématiquement chez les PVVIH pour prévenir le risque de neuropathie périphérique au cours du traitement antituberculeux comportant de l’isoniazide (préventif ou curatif)." },
      { id: "C", text: "La rifampicine interagit avec la lopinavir (IP), le dolutégravir (II) et la névirapine (INN) avec diminution de l’efficacité de ces ARV ; l’association antituberculeux/ARV expose à une toxicité cumulée hépatique et neurologique et à un IRIS (paradoxal ou infectieux)." },
      { id: "D", text: "La chimioprophylaxie de la tuberculose est réservée aux patients ayant un IDRT ou un IGRA positif ; elle associe l’isoniazide pendant 12 mois et doit être débutée en même temps que le TARV." },
      { id: "E", text: "La chimioprophylaxie est indiquée chez tout PVVIH après avoir éliminé une TB maladie évolutive, indépendamment du résultat des tests immunologiques (IDRT, IGRA) ; elle associe isoniazide + vitamine B6 pendant 6 mois (quel que soit l’âge), à débuter de 1 à 3 mois après le démarrage du TARV." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Prophylaxie par cotrimoxazole (CTX) : protège efficacement contre plusieurs infections opportunistes bactériennes et parasitaires (Pneumocystis jirovecii, Toxoplasma gondii...) ; indiquée systématiquement chez l’enfant de < 15 ans, en cas de CD4 < 200/mm3 chez une personne de > 15 ans. Vitaminothérapie B6 (pyridoxine) : indiquée systématiquement chez les PVVIH pour prévenir le risque de neuropathie périphérique au cours du traitement antituberculeux comportant de l’isoniazide (qu’il soit préventif ou curatif). Effets secondaires et interactions : interaction entre rifampicine-lopinavir (IP), rifampicine-dolutégravir (II) et rifampicine-névirapine (INN) avec diminution de l’efficacité de ces ARV ; l’association antituberculeux/ARV expose à une toxicité cumulée hépatique et neurologique et à un IRIS (paradoxal ou infectieux). Traitement préventif de la tuberculose (chimioprophylaxie) : indiqué chez tout PVVIH après avoir éliminé une TB maladie évolutive, indépendamment du résultat des tests immunologiques (IDRT, IGRA) ; protocole : prise quotidienne d’isoniazide (H) associée à la vitamine B6 pendant 6 mois (quel que soit l’âge du patient), à partir de 1 mois à 3 mois après le démarrage du TARV (éviter l’interaction TARV/H, risque d’IRIS).",
    trap: "CTX : enfant < 15 ans (systématique) et CD4 < 200 chez > 15 ans ; B6 systématique sous isoniazide ; rifampicine ↓ lopinavir, dolutégravir, névirapine ; toxicité cumulée hépatique/neurologique + IRIS ; chimioprophylaxie = H + B6 6 mois chez tout PVVIH après exclusion d’une TB active, sans attendre IDRT/IGRA, début 1–3 mois après le TARV."
  },

  /* ===== vih-19 : Mycobactéries atypiques et M. avium — généralités et facteurs de risque (choix multiples) ===== */
  {
    id: "vih-19",
    courseId: "vih",
    type: "multiple",
    question: "Concernant les mycobactéries atypiques au cours du VIH et l’infection à Mycobacterium avium, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Les mycobactéries atypiques sont des mycobactéries de l’environnement (eaux naturelles ou réseaux de distribution, terre++) et présentes chez certains animaux (volailles, porc, animaux à sang froid) ; elles ne sont pas contagieuses." },
      { id: "B", text: "A priori non pathogènes, certaines espèces se comportent en opportunistes en cas de lésions préexistantes ou d’immunodépression (VIH avec CD4 < 50/mm3) et simulent la tuberculose dans sa forme pulmonaire." },
      { id: "C", text: "L’infection à Mycobacterium avium intracellulare (MAC) est la plus fréquente au cours du SIDA (> 90 % des cas) ; les autres mycobactérioses sont principalement dues à M. xenopi et M. kansasii, mais sont rares." },
      { id: "D", text: "M. avium est un bacille non photochromogène à croissance lente ; les facteurs de risque incluent CD4 < 50/mm3, anomalies pulmonaires préexistantes (pneumoconiose, séquelles de tuberculose, DDB), déficits immunitaires congénitaux et immunodépression systémique (corticothérapie longue, traitement antirejet, immunosuppresseurs, leucémies, maladies de système)." },
      { id: "E", text: "L’infection à M. avium est strictement contagieuse d’homme à homme et survient préférentiellement avec des CD4 > 500/mm3." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "Mycobactéries atypiques : mycobactéries de l’environnement (eaux naturelles ou réseaux de distribution et terre++) et chez certains animaux (volailles, porc, animaux à sang froid) ; elles ne sont pas contagieuses. A priori non pathogènes, certaines espèces se comportent en opportunistes et peuvent, en cas de lésions préexistantes ou d’immunodépression (VIH avec TCD4 < 50/mm3), être responsables d’infections qui simulent la tuberculose dans sa forme pulmonaire. L’infection à Mycobacterium avium intracellulare (MAC) est la plus fréquente au cours du SIDA (> 90 % des cas) ; les autres mycobactérioses sont dues principalement à M. xenopi et M. kansasii, mais sont rares. Agent pathogène : M. avium appartient à la famille des Mycobacteriaceae ; ce sont des bacilles non photochromogènes à croissance lente. Facteurs de risque : taux de CD4 < 50/mm3 ; anomalies pulmonaires préexistantes (pneumoconiose, séquelles de tuberculose, DDB) ; déficits immunitaires congénitaux ; immunodépression systémique (corticothérapie longue, traitement antirejet, immunosuppresseurs, leucémies, maladies de système).",
    trap: "Atypiques = environnement (eau, terre), animaux, non contagieuses ; opportunistes si lésions préexistantes ou CD4 < 50/mm3 ; MAC > 90 % des mycobactérioses du SIDA, autres = M. xenopi/M. kansasii ; M. avium = bacille non photochromogène à croissance lente ; FDR = CD4 < 50, pneumoconiose/séquelles TB/DDB, déficits congénitaux, immunosuppression systémique."
  },

  /* ===== vih-20 : Infection à M. avium — tableaux cliniques (choix multiples, 3 bonnes réponses) ===== */
  {
    id: "vih-20",
    courseId: "vih",
    type: "multiple",
    question: "Concernant les tableaux cliniques de l’infection à Mycobacterium avium au cours du VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La forme fibrocavitaire survient volontiers chez l’homme de 50 ans tabagique et alcoolique ; elle associe toux, expectorations, hémoptysie, dyspnée ; la radiologie montre des lésions cavitaires à paroi fine souvent localisées aux lobes supérieurs (apex) ; l’évolution est rapidement progressive (1–2 ans)." },
      { id: "B", text: "La pneumonie d’hypersensibilité (PHS) « Hot Tub Lung » survient chez des sujets âgés tabagiques et se caractérise par des cavitations apicales." },
      { id: "C", text: "La pneumonie d’hypersensibilité (PHS) « Hot Tub Lung » touche des sujets jeunes fréquentant les saunas et SPA ; clinique : dyspnée, toux, fièvre, puis hypoxémie et détresse respiratoire aiguë ; TDM : nodules diffus et/ou opacités en verre dépoli ; histologie : granulome." },
      { id: "D", text: "La forme bronchectasiante « Lady Windermere Syndrome » survient chez l’homme jeune tabagique et touche surtout les lobes supérieurs." },
      { id: "E", text: "La forme bronchectasiante « Lady Windermere Syndrome » survient chez une femme âgée non tabagique ; la radiologie montre des infiltrats nodulaires et interstitiels du lobe moyen et de la lingula associés à des DDB." }
    ],
    answers: ["A", "C", "E"],
    explanation: "Tableaux cliniques de l’infection à M. avium : 1) forme fibrocavitaire — homme de 50 ans, tabagique et alcoolique ; symptomatologie respiratoire non spécifique (toux, expectorations, hémoptysie, dyspnée) ; radiologie : lésions cavitaires à paroi fine localisées souvent aux lobes supérieurs (apex) ; évolution rapidement progressive (1–2 ans). 2) pneumonie d’hypersensibilité (PHS) « Hot Tub Lung » — sujets jeunes fréquentant les saunas et les SPA ; PHS aiguë : dyspnée, toux et fièvre sont les symptômes les plus fréquents, suivis par l’hypoxémie puis la détresse respiratoire aiguë ; TDM thoracique : nodules diffus et/ou opacités en verre dépoli ; histologie : granulome. 3) forme bronchectasiante « Lady Windermere Syndrome » — femme âgée, non tabagique ; radiologie : infiltrats nodulaires et interstitiels au niveau du lobe moyen et de la lingula associés à des DDB.",
    trap: "Fibrocavitaire : homme 50 ans tabac/alcool, cavités à paroi fine des apex, progression 1–2 ans ; Hot Tub Lung : sujet jeune, sauna/SPA, nodules diffus/verre dépoli, granulome, dyspnée-toux-fièvre puis hypoxémie/DR ; Lady Windermere : femme âgée non tabagique, lobe moyen + lingula, DDB."
  },

  /* ===== vih-21 : Infection à M. avium — diagnostic, traitement et prophylaxie (choix multiples) ===== */
  {
    id: "vih-21",
    courseId: "vih",
    type: "multiple",
    question: "Concernant le diagnostic microbiologique, le traitement et la prophylaxie de l’infection à Mycobacterium avium au cours du VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La coloration de Ziehl-Neelsen ou à l’auramine sur les prélèvements bronchiques permet à elle seule de distinguer avec certitude M. tuberculosis de M. avium." },
      { id: "B", text: "La mise en évidence de BAAR à l’ED sur les prélèvements bronchiques (expectorations, LBA) par la coloration de Ziehl-Neelsen ou à l’auramine permet rarement de distinguer M. tuberculosis des mycobactéries atypiques." },
      { id: "C", text: "La culture (Lowenstein-Jensen ou milieu gélosé) associée aux tests biochimiques identifie l’espèce : M. avium (niacine test négatif, thermorésistant à la catalase, résistant au PAS) ; l’antibiogramme est indiqué en 1ère ligne pour vérifier la sensibilité à la clarithromycine." },
      { id: "D", text: "Le traitement médical associe plusieurs antibiotiques : rifampicine 10 mg/kg/j (600 mg max), éthambutol 15 mg/kg/j, clarithromycine en 2 prises ; une association aux aminosides (amikacine ou streptomycine) est possible en début de traitement ; la durée est de 12 à 18 mois après négativation des cultures." },
      { id: "E", text: "La guérison est définie par un prélèvement négatif 3 ans après l’arrêt du traitement ; la chirurgie (exérèse des séquelles parenchymateuses) est réservée aux cas de résistance au traitement médical ; la prophylaxie par azithromycine 1200 mg/semaine en 1 prise est indiquée lorsque les CD4 sont < 75/mm3." }
    ],
    answers: ["B", "C", "D", "E"],
    explanation: "Diagnostic microbiologique de l’infection à M. avium : la mise en évidence de BAAR à l’ED sur les prélèvements bronchiques (expectorations, LBA) par la coloration de Ziehl-Neelsen ou à l’auramine permet rarement de distinguer les M. tuberculosis des mycobactéries atypiques. La culture (Lowenstein-Jensen ou milieu gélosé) associée aux tests biochimiques permet d’identifier avec certitude l’espèce en cause : M. avium (niacine test négatif, thermorésistant à la catalase, résistant au PAS). L’antibiogramme est indiqué en 1ère ligne pour vérifier la sensibilité à la clarithromycine pour les MAC. Traitement : médical+++ — association de plusieurs antibiotiques : rifampicine 10 mg/kg/j (600 mg max), éthambutol 15 mg/kg/j, clarithromycine en 2 prises ; une association aux aminosides (amikacine ou streptomycine) est possible en début de traitement ; durée : 12–18 mois après négativation des cultures ; guérison = prélèvement négatif 3 ans après arrêt du traitement ; chirurgie : exérèse des séquelles parenchymateuses en cas de résistance au traitement médical ; prophylaxie : azithromycine 1200 mg/semaine en 1 seule prise lorsque le taux de CD4 est < 75/mm3.",
    trap: "ED ne distingue pas M. tuberculosis des atypiques ; culture + tests biochimiques (M. avium : niacine -, catalase thermorésistante, résistant au PAS) ; antibiogramme pour clarithromycine ; traitement R 10 mg/kg/j (max 600) + E 15 mg/kg/j + clarithromycine, aminosides possibles au début, 12–18 mois après négativation des cultures ; guérison = prélèvement négatif 3 ans après l’arrêt ; azithromycine 1200 mg/semaine si CD4 < 75."
  },

  /* ===== vih-22 : Mycoses respiratoires — introduction (choix unique) ===== */
  {
    id: "vih-22",
    courseId: "vih",
    type: "single",
    question: "Parmi les propositions suivantes concernant les mycoses respiratoires au cours du VIH, laquelle est exacte ?",
    options: [
      { id: "A", text: "Les infections fongiques sont rares au cours du VIH et leur incidence a augmenté depuis l’instauration des trithérapies antirétrovirales." },
      { id: "B", text: "Elles représentent 37 % des IO dans les pays industrialisés et sont dominées par l’aspergillose." },
      { id: "C", text: "Elles surviennent essentiellement chez des patients immunocompétents ayant des CD4 élevés et observant parfaitement leur traitement." },
      { id: "D", text: "Les infections fongiques ne sont pas un marqueur de la sévérité du déficit immunitaire." },
      { id: "E", text: "Les infections fongiques sont les infections opportunistes les plus fréquentes au cours du VIH, même si leur incidence a diminué depuis l’instauration des trithérapies antirétrovirales ; elles représentent 37 % des IO dans les pays industrialisés, dominées par la pneumocystose, et s’observent généralement chez des patients naïfs de traitement, en échec thérapeutique ou non observants." }
    ],
    answers: ["E"],
    explanation: "Les infections fongiques sont les infections opportunistes les plus fréquentes au cours de l’infection par le VIH, même si leur incidence a diminué depuis l’instauration des trithérapies antirétrovirales. Elles représentent 37 % des IO dans les pays industrialisés, dominées par la pneumocystose. Elles sont un bon marqueur de la sévérité du déficit immunitaire et s’observent généralement chez des patients naïfs de traitement, en échec thérapeutique ou non observants.",
    trap: "Mycoses = IO les plus fréquentes (incidence ↓ depuis les trithérapies) ; 37 % des IO dans les pays industrialisés, dominées par la pneumocystose ; marqueur de sévérité ; patients naïfs, en échec ou non observants."
  },

  /* ===== vih-23 : Pneumocystose — définition, épidémiologie, étiopathogénie, FDR (choix multiples) ===== */
  {
    id: "vih-23",
    courseId: "vih",
    type: "multiple",
    question: "Concernant la pneumocystose au cours du VIH (définition, épidémiologie, étiopathogénie, facteurs de risque), quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La pneumocystose est une mycose profonde opportuniste due à un champignon cosmopolite, Pneumocystis jirovecii, impossible à cultiver au laboratoire, classé dans les Ascomycètes, parasite du poumon humain, dont le réservoir ne semble pas tellurique." },
      { id: "B", text: "La transmission de Pneumocystis jirovecii est interhumaine par voie aérienne ; le risque est maximal lorsque les CD4 sont > 500/mm3." },
      { id: "C", text: "C’est l’IO révélatrice du VIH la plus fréquente, inaugurale du VIH dans 25 % des cas et l’une des principales causes de morbidité et mortalité liée au VIH ; elle est de mauvais pronostic." },
      { id: "D", text: "Elle survient chez les patients VIH avec CD4 < 200/mm3, ne recevant pas la prophylaxie par cotrimoxazole ou ignorant leur séropositivité pour le VIH." },
      { id: "E", text: "Pneumocystis jirovecii se transmet par voie aérienne interhumaine." }
    ],
    answers: ["A", "C", "D", "E"],
    explanation: "La pneumocystose est une mycose profonde opportuniste due à un champignon cosmopolite : Pneumocystis jirovecii. C’est l’IO révélatrice du VIH la plus fréquente, inaugurale du VIH dans 25 % des cas et l’une des principales causes de morbidité et mortalité liée au VIH ; elle est de mauvais pronostic. Agent pathogène : P. jirovecii est un champignon cosmopolite, ubiquitaire, impossible à cultiver au laboratoire ; il est classé dans les Ascomycètes, parasite le poumon de l’homme et son réservoir ne semble pas être tellurique. Mode de transmission : transmission interhumaine par voie aérienne. Facteurs de risque : VIH avec taux de CD4 < 200/mm3, ne recevant pas la prophylaxie par cotrimoxazole ou ignorant leur séropositivité pour le VIH.",
    trap: "Pneumocystose = mycose profonde à P. jirovecii (non cultivable, Ascomycète, réservoir non tellurique), transmission aérienne interhumaine ; IO révélatrice la plus fréquente (inaugurale dans 25 %), mauvais pronostic ; FDR = CD4 < 200/mm3, absence de prophylaxie par cotrimoxazole, séropositivité ignorée."
  },

  /* ===== vih-24 : Pneumocystose — tableau clinique et radiologique (choix multiples) ===== */
  {
    id: "vih-24",
    courseId: "vih",
    type: "multiple",
    question: "Concernant le tableau clinique et radiologique de la pneumocystose au cours du VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "La phase de début est discrète et peu spécifique : triade classique d’apparition subaiguë associant toux sèche, dyspnée d’aggravation progressive et fièvre modérée ; la Rx/TDM thoracique peut être normale ou montrer un discret infiltrat interstitiel bilatéral." },
      { id: "B", text: "La phase d’état réalise un tableau d’insuffisance respiratoire aiguë fébrile hypoxémiante+++ ; la Rx thorax montre des opacités alvéolo-interstitielles diffuses à prédominance hilaire, voire un aspect quasi opaque ou « poumons blancs »." },
      { id: "C", text: "La TDM thoracique montre un aspect en « verre dépoli » à prédominance périphérique basale, sans jamais de nodules, de kystes, de pneumothorax ou de pneumomédiastin." },
      { id: "D", text: "La TDM thoracique montre un aspect en « verre dépoli » péri-hilaire, pouvant être associé à des éléments nodulaires, kystiques, un pneumothorax ou un pneumomédiastin." },
      { id: "E", text: "L’examen physique peut être normal ou montrer de discrets râles crépitants en début, puis des râles crépitants bilatéraux à la phase d’état." }
    ],
    answers: ["A", "B", "D", "E"],
    explanation: "Phase de début de la pneumocystose : symptomatologie discrète et peu spécifique faite de la triade classique d’apparition subaiguë — toux sèche, dyspnée d’aggravation progressive et fièvre modérée ; examen physique normal ou discrets râles crépitants ; radiologie (Rx thorax/TDM thoracique) normale ou discret infiltrat interstitiel bilatéral. Phase d’état : tableau d’insuffisance respiratoire aiguë (IRA) fébrile hypoxémiante+++ ; examen physique : râles crépitants bilatéraux ; Rx thorax : opacités alvéolo-interstitielles diffuses à prédominance hilaire, voire aspect quasi opaque ou « poumons blancs ». TDM thoracique : aspect en « verre dépoli » péri-hilaire, pouvant être associé à des éléments nodulaires, kystiques, un pneumothorax ou un pneumomédiastin.",
    trap: "Début : triade subaiguë toux sèche + dyspnée progressive + fièvre modérée, examen/Rx souvent pauvres ; état : IRA fébrile hypoxémiante, râles crépitants bilatéraux, opacités alvéolo-interstitielles diffuses hilaires (« poumons blancs ») ; TDM : verre dépoli péri-hilaire + nodules/kystes/pneumothorax/pneumomédiastin possibles."
  },

  /* ===== vih-25 : Pneumocystose — diagnostic (choix multiples) ===== */
  {
    id: "vih-25",
    courseId: "vih",
    type: "multiple",
    question: "Concernant le diagnostic de la pneumocystose au cours du VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "L’examen direct est l’examen clé : détection de Pneumocystis sur l’examen direct du LBA ou de l’expectoration induite (coloration de Musto ou bleu de toluidine/coloration au Giemsa)." },
      { id: "B", text: "L’immunofluorescence directe (IFD) utilise des anticorps monoclonaux spécifiques anti-Pneumocystis marqués à la fluorescéine, permettant un repérage aisé du champignon." },
      { id: "C", text: "La PCR quantitative sur expectorations ou LBA est prometteuse mais ne permet pas toujours de différencier colonisation et infection ; un taux élevé de LDH (> 500 mg/dL) et la sérologie β(1,3)-D-glucanes sont complémentaires mais non spécifiques." },
      { id: "D", text: "La gazométrie artérielle montre une hyperoxémie (PaO2 > 100 mmHg), qui constitue le principal signe biologique de la maladie." },
      { id: "E", text: "La gazométrie artérielle met en évidence une hypoxémie (PaO2 < 70 mmHg), principal signe biologique de la maladie." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Diagnostic microbiologique et biologique de la pneumocystose : examen direct — examen clé du diagnostic, détection de Pneumocystis sur l’examen direct du LBA ou de l’expectoration induite (coloration de Musto ou bleu de toluidine/coloration au Giemsa) ; immunofluorescence directe (IFD) — anticorps monoclonaux spécifiques anti-Pneumocystis marqués à la fluorescéine permettant un repérage aisé du champignon ; PCR quantitative sur expectorations ou LBA prometteuse mais ne permet pas toujours de différencier colonisation et infection ; autres : taux élevé de LDH sanguin (> 500 mg/dL) et test sérologique β(1,3)-D-glucanes sériques complémentaires à l’examen direct et à la PCR mais non spécifiques (positifs dans de nombreuses autres infections fongiques) ; gazométrie artérielle : l’hypoxémie (PaO2 < 70 mmHg) représente le principal signe biologique de la maladie.",
    trap: "Examen clé = examen direct (LBA ou expectoration induite ; Musto, bleu de toluidine, Giemsa) ; IFD avec anticorps monoclonaux fluorescéinés ; PCR prometteuse mais colonisation vs infection ; LDH > 500 mg/dL et β(1,3)-D-glucanes non spécifiques ; gazométrie = hypoxémie PaO2 < 70 mmHg (et non hyperoxémie)."
  },

  /* ===== vih-26 : Pneumocystose — traitement curatif et prophylaxie (choix multiples) ===== */
  {
    id: "vih-26",
    courseId: "vih",
    type: "multiple",
    question: "Concernant le traitement curatif et la prophylaxie de la pneumocystose au cours du VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "C’est une urgence thérapeutique engageant le pronostic vital+++ ; le traitement curatif de 1ère intention est le triméthoprime-sulfaméthoxazole (TMP-SMX, BACTRIM Forte) : 15 à 20 mg/kg/j de TMP et 75 à 100 mg/kg/j de SMZ en IV toutes les 6–8 h, puis relais per os dès l’amélioration clinique, pendant 21 jours." },
      { id: "B", text: "En cas d’intolérance majeure ou de forme peu sévère, les alternatives sont la pentamidine, l’atovaquone, l’association triméthoprime-dapsone ou l’association clindamycine-primaquine." },
      { id: "C", text: "La corticothérapie est indiquée si PaO2 < 70 mmHg : prednisolone ou équivalent per os ou IV 40 mg × 2/j pendant 5 jours, puis 40 mg/j pendant 5 jours, puis 20 mg/j jusqu’à la fin du traitement (améliore la survie) ; un support ventilatoire est nécessaire en cas d’hypoxémie+++." },
      { id: "D", text: "Le TARV est introduit précocement, 15 jours après le traitement curatif de la pneumocystose ; la prophylaxie utilise le cotrimoxazole (80/400 mg : 1 cp/j ou 160/800 mg : 3 cp/semaine) : prophylaxie primaire dès que CD4 < 200/mm3 ; prophylaxie secondaire impérative après tout épisode de pneumocystose, après 3 semaines de traitement d’attaque bien conduit, et pouvant être arrêtée quand CD4 > 200/mm3." },
      { id: "E", text: "La prophylaxie secondaire peut être arrêtée dès que les CD4 dépassent 50/mm3 et le TARV doit être différé d’au moins 6 mois après la fin du traitement curatif." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "Traitement curatif de la pneumocystose : urgence thérapeutique engageant le pronostic vital+++ ; en 1ère intention, triméthoprime-sulfaméthoxazole (TMP-SMX) (BACTRIM Forte) : 15 à 20 mg/kg/j (TMP) et 75 à 100 mg/kg/j (SMZ) en IV toutes les 6–8 h, puis relais per os dès l’amélioration clinique, pendant 21 jours. Autres : pentamidine, atovaquone, association triméthoprime-dapsone ou clindamycine-primaquine si intolérance majeure aux traitements précédents ou forme peu sévère. Corticothérapie : indiquée si PaO2 < 70 mmHg — prednisolone ou équivalent per os ou IV : 40 mg × 2/j pendant 5 jours, puis 40 mg/j pendant 5 jours, puis 20 mg/j jusqu’à la fin du traitement (améliore la survie). Support ventilatoire en cas d’hypoxémie+++. TARV : introduction précoce, 15 jours après le traitement curatif. Prophylaxie : cotrimoxazole (80/400 mg : 1 cp/jour ou 160/800 mg : 3 cp/semaine) ; primaire dès que CD4 < 200/mm3 ; secondaire impérative au décours de tout épisode de pneumocystose après 3 semaines de traitement d’attaque bien conduit ; peut être arrêtée quand CD4 > 200/mm3.",
    trap: "TMP-SMX IV 15–20/75–100 mg/kg/j toutes les 6–8 h puis per os, 21 jours ; alternatives si intolérance ou forme peu sévère ; corticoïdes si PaO2 < 70 mmHg (40 mg × 2/j 5 j → 40 mg/j 5 j → 20 mg/j) ; TARV à 15 jours ; prophylaxie par cotrimoxazole (1 cp/j de 80/400 ou 3 cp/semaine de 160/800), primaire si CD4 < 200, secondaire après 3 semaines d’attaque, arrêt si CD4 > 200/mm3."
  },

  /* ===== vih-27 : Aspergillose pulmonaire au cours du VIH (choix unique) ===== */
  {
    id: "vih-27",
    courseId: "vih",
    type: "single",
    question: "Parmi les propositions suivantes concernant l’aspergillose pulmonaire au cours du VIH, laquelle est exacte ?",
    options: [
      { id: "A", text: "Elle est due à Pneumocystis jirovecii et survient préférentiellement pour des CD4 > 500/mm3." },
      { id: "B", text: "La mortalité de l’aspergillose pulmonaire invasive est faible (< 5 %)." },
      { id: "C", text: "Le diagnostic de choix est la sérologie ; la TDM thoracique ne montre jamais de signe du halo ni de croissant gazeux." },
      { id: "D", text: "L’aspergillose pulmonaire invasive survient surtout pour CD4 < 50/mm3 et/ou autre neutropénie, corticothérapie, antibiothérapies itératives, chimiothérapie aplasiante, transplantation d’organes ou greffe de moelle ; sa mortalité est de 50 à 90 %." },
      { id: "E", text: "Le traitement de 1ère intention est l’amoxicilline et la chirurgie est toujours contre-indiquée." }
    ],
    answers: ["D"],
    explanation: "Aspergillose pulmonaire au cours du VIH : pathogènes Aspergillus fumigatus, flavus et niger ; contamination par voie aérienne ou directe cutanée (plaie, brûlures), plus rarement digestive. Facteurs de risque : PVVIH avec CD4 < 50/mm3 et/ou autre neutropénie, corticothérapie, antibiothérapies itératives, chimiothérapie aplasiante, transplantation d’organes et greffe de moelle. Elle réalise habituellement un tableau d’aspergillose pulmonaire invasive (API), forme clinique la plus grave (mortalité entre 50 et 90 %). Clinique souvent bruyante++ : fièvre, douleur thoracique, dyspnée, toux plus ou moins productive ; l’hémoptysie est spécifique, faisant craindre une hémoptysie cataclysmique rapidement mortelle. TDM thoracique : outil diagnostique de 1ère intention++, montrant 2 signes caractéristiques : signe du halo et du croissant gazeux. Diagnostic : culture du LBA (sensible et spécifique) + examens anatomopathologiques (biopsie trans-bronchique ou biopsie pulmonaire chirurgicale). Traitement : voriconazole (Vfend) en 1ère intention, sinon amphotéricine B ; chirurgie si risque élevé d’hémoptysie massive. Autres mycoses : histoplasmose, coccidioïdomycose, paracoccidioïdomycose, blastomycose, pénicilliose.",
    trap: "Aspergillus (fumigatus, flavus, niger) ; FDR = CD4 < 50/mm3, neutropénie, corticothérapie, ATB itératifs, chimiothérapie aplasiante, greffe/transplantation ; API = forme la plus grave, mortalité 50–90 % ; hémoptysie spécifique (risque cataclysmique) ; TDM = halo + croissant gazeux ; diagnostic = culture du LBA + anatomopathologie ; traitement = voriconazole en 1er, sinon amphotéricine B, chirurgie si risque d’hémoptysie massive."
  },

  /* ===== vih-28 : Toxoplasmose pulmonaire au cours du VIH (choix multiples) ===== */
  {
    id: "vih-28",
    courseId: "vih",
    type: "multiple",
    question: "Concernant la toxoplasmose pulmonaire au cours du VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "L’agent pathogène est Toxoplasma gondii, protozoaire parasite ; les hôtes sont variés (chats, mammifères, oiseaux) et la contamination se fait le plus souvent par des viandes infestées ; le facteur de risque est un taux de CD4 < 100/mm3." },
      { id: "B", text: "Le tableau clinique associe une installation rapide, une toux sèche ± productive, une dyspnée d’intensité variable et une fièvre ; il peut mimer une pneumopathie aiguë fébrile hypoxémiante (IRA) comme la pneumocystose ; la radiologie montre des opacités interstitielles avec renforcement nodulaire des bases." },
      { id: "C", text: "Devant une toxoplasmose pulmonaire, il faut rechercher systématiquement d’autres localisations : cérébrales+++, oculaire, digestive, hématologique ou cardiaque ; le diagnostic repose sur la mise en évidence de Toxoplasma gondii dans le LBA et le LCR (colorations usuelles), la culture, l’immunofluorescence et la PCR (LBA) ; la sérologie montre des IgG++ et les LDH sont souvent élevés." },
      { id: "D", text: "Le traitement curatif associe la pyriméthamine et la sulfadiazine sans acide folique, pendant 6 jours seulement, et la prophylaxie n’est pas indiquée." },
      { id: "E", text: "Le traitement curatif est précoce : pyriméthamine 200 mg/j per os + sulfadiazine 6 à 8 g/j en 4 prises + acide folique 10 à 25 mg/j ; durée 6 semaines puis réduction de la posologie et maintien jusqu’à CD4 > 200/mm3 pendant 3 à 6 mois ; prophylaxie par TMP-SMX chez tous les VIH+ avec CD4 < 100/mm3 et IgG anti-toxoplasme ; éviction des viandes crues et des chats." }
    ],
    answers: ["A", "B", "C", "E"],
    explanation: "Toxoplasmose pulmonaire au cours du VIH : agent pathogène Toxoplasma gondii, protozoaire parasite ; hôtes variés : chats, mammifères, oiseaux ; contamination le plus souvent par viandes infestées ; facteur de risque : VIH avec CD4 < 100/mm3. Clinique : installation rapide, toux sèche ± productive, dyspnée d’intensité variable, fièvre ; parfois tableau de pneumopathie aiguë fébrile hypoxémiante mimant la pneumocystose (IRA). Radiologie : opacités interstitielles avec renforcement nodulaire des bases. Devant une toxoplasmose pulmonaire, recherche systématique d’autres localisations : cérébrales+++, oculaire, digestive, hématologique ou cardiaque. Diagnostic : mise en évidence de T. gondii dans le LBA et le LCR (colorations usuelles), culture, immunofluorescence, et plus récemment PCR (LBA) ; sérologie toxoplasmose : IgG++ ; LDH souvent élevé. Traitement curatif : précoce, association de pyriméthamine (200 mg/j VO) et de sulfadiazine (6 à 8 g/j en 4 prises) + acide folique (10 à 25 mg/j) pour prévenir l’hématotoxicité de la pyriméthamine ; durée : 6 semaines puis réduction de la posologie et maintien du traitement jusqu’à l’obtention d’un taux de lymphocytes TCD4 > 200/mm3 pendant une période de 3 à 6 mois. Prophylactique : tous les VIH+ ayant un TCD4 < 100/mm3 et des IgG anti-toxoplasme → TMP-SMX. Éviction : viande crue et chat.",
    trap: "T. gondii (protozoaire ; chats, mammifères, oiseaux ; viandes infestées) ; FDR CD4 < 100/mm3 ; tableau pseudo-pneumocystose possible, opacités interstitielles avec renforcement nodulaire des bases ; chercher une localisation cérébrale+++ ; diagnostic sur LBA/LCR (colorations, culture, IF, PCR), IgG++, LDH élevé ; traitement pyriméthamine 200 mg/j + sulfadiazine 6–8 g/j en 4 prises + acide folique 10–25 mg/j, 6 semaines puis poursuite jusqu’à CD4 > 200/mm3 pendant 3–6 mois ; prophylaxie TMP-SMX si CD4 < 100 et IgG+ ; éviter viande crue et chat."
  },

  /* ===== vih-29 : Infection à CMV et autres viroses respiratoires (choix multiples, 3 bonnes réponses) ===== */
  {
    id: "vih-29",
    courseId: "vih",
    type: "multiple",
    question: "Concernant l’infection à CMV et les autres viroses respiratoires au cours du VIH, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "L’infection à CMV survient préférentiellement pour des CD4 > 500/mm3 et son rôle pathogène pulmonaire au cours du SIDA est certain et univoque." },
      { id: "B", text: "L’infection à CMV survient pour un taux de CD4 < 50/mm3 ; son rôle pathogène pulmonaire au cours du SIDA est controversé en raison d’une grande prévalence de coexistence avec une autre pathologie pulmonaire, notamment la pneumocystose, avec infection CMV asymptomatique." },
      { id: "C", text: "Le diagnostic de CMV repose sur la sérologie seule ; la Rx thorax est toujours normale." },
      { id: "D", text: "Le tableau clinique associe une installation progressive ou rapide d’une toux sèche, une dyspnée d’effort et une fébricule ; la Rx thorax montre un infiltrat interstitiel ou alvéolaire localisé ou diffus ; le diagnostic repose sur le LBA ou les biopsies pulmonaires à l’ED + culture." },
      { id: "E", text: "Le traitement par ganciclovir ou foscarnet est indiqué en cas de tableau compatible de pneumopathie à CMV associée à des signes de réplication (culture rapide, antigénémie CMV positive) et en l’absence d’autre pathogène impliqué ; les autres viroses respiratoires incluent l’adénovirus, les myxovirus, l’HSV-1, l’EBV et le VIH lui-même." }
    ],
    answers: ["B", "D", "E"],
    explanation: "Infection à CMV : pathogène cytomégalovirus (CMV) ; facteur de risque VIH avec CD4 < 50/mm3. Le rôle pathogène pulmonaire du CMV au cours du SIDA est controversé : grande prévalence de coexistence d’une autre pathologie pulmonaire, pneumocystose en particulier, avec infection CMV asymptomatique. Tableau clinique : installation progressive ou rapide d’une toux sèche, dyspnée d’effort et fébricule. Rx thorax : infiltrat interstitiel ou alvéolaire localisé ou diffus. Diagnostic : LBA ou biopsies pulmonaires, à l’ED + culture. Traitement : indiqué en cas de tableau compatible de pneumopathie à CMV associée à des signes de réplication (culture rapide, antigénémie CMV positive) et en l’absence d’autre pathogène impliqué ; molécules : ganciclovir et foscarnet. Autres viroses respiratoires : adénovirus, myxovirus, herpès simplex virus (HSV)-1, virus d’Epstein-Barr (EBV) et VIH lui-même.",
    trap: "CMV : CD4 < 50/mm3 ; rôle pathogène pulmonaire controversé (coexistence fréquente avec pneumocystose, CMV asymptomatique) ; toux sèche + dyspnée d’effort + fébricule, Rx infiltrat interstitiel/alvéolaire localisé ou diffus ; diagnostic LBA/biopsies (ED + culture) ; traitement ganciclovir ou foscarnet si signes de réplication et absence d’autre pathogène ; autres virus = adénovirus, myxovirus, HSV-1, EBV, VIH."
  },

  /* ===== vih-30 : Démarche décisionnelle devant une toux chronique chez le PVVIH et conclusion (choix multiples) ===== */
  {
    id: "vih-30",
    courseId: "vih",
    type: "multiple",
    question: "Concernant la démarche décisionnelle devant une toux chronique chez un PVVIH et la conclusion générale, quelles propositions sont exactes ?",
    options: [
      { id: "A", text: "Devant une suspicion de tuberculose (toux chronique avec fièvre, sang dans les crachats, amaigrissement, fatigue, sueurs nocturnes, dyspnée), on réalise 3 examens de crachats ; en attendant les résultats, un traitement empirique par amoxicilline 1 g × 3/j (actif sur le pneumocoque) est débuté." },
      { id: "B", text: "Si les examens de crachats sont positifs, un traitement antituberculeux est instauré ; s’ils sont négatifs, l’amoxicilline est poursuivie et l’amélioration est réévaluée à J3 : en cas d’amélioration, poursuite jusqu’à 7 à 10 jours au total." },
      { id: "C", text: "En l’absence d’amélioration à J3 sous amoxicilline, on suspecte une pneumocystose (surtout si fièvre et dyspnée) et on débute le cotrimoxazole 960 mg, 2 comprimés × 3/j ; à J3, en cas d’amélioration, poursuite jusqu’à 21 jours au total ; sinon, référence du patient." },
      { id: "D", text: "Les infections respiratoires au cours du VIH restent fréquentes et graves, dominées par la tuberculose, la pneumocystose et les infections bactériennes ; l’approche diagnostique tient compte de l’épidémiologie, des circonstances de survenue et du statut immunitaire (taux de CD4) ; la trithérapie antirétrovirale a fait décroître de nombreuses infections opportunistes." },
      { id: "E", text: "Devant une toux chronique chez un PVVIH, l’amoxicilline est débutée à la posologie de 3 g × 3/j et le cotrimoxazole à 960 mg en 1 prise unique pendant 3 jours ; l’absence d’amélioration ne justifie jamais de référence." }
    ],
    answers: ["A", "B", "C", "D"],
    explanation: "Démarche décisionnelle devant une toux chronique chez un PVVIH : signes associés (fièvre, sang dans les crachats, amaigrissement, fatigue, sueurs nocturnes, dyspnée) → suspicion de tuberculose → 3 examens de crachats (recherche de tuberculose). En attendant les résultats : traitement empirique par un antibiotique actif sur le pneumocoque, amoxicilline 1 g × 3/jour. Résultat positif → traitement antituberculeux. Résultat négatif → poursuite de l’amoxicilline ; à J3, amélioration : OUI → poursuite de l’amoxicilline jusqu’à 7 à 10 jours au total ; NON → suspicion de pneumocystose (surtout si fièvre et dyspnée) : cotrimoxazole 960 mg, 2 cp × 3/jour ; à J3, amélioration : OUI → continuer le traitement jusqu’à 21 jours au total ; NON → référer. Conclusion : les infections respiratoires au cours du VIH restent fréquentes et graves, dominées par la tuberculose, la pneumocystose et les infections bactériennes ; l’approche diagnostique doit tenir compte de l’épidémiologie et des circonstances de survenue, notamment du statut immunitaire du patient (taux TCD4) ; l’avènement de la trithérapie antirétrovirale a fait décroître de nombreuses infections opportunistes.",
    trap: "Toux chronique + signes B → 3 crachats ; en attendant : amoxicilline 1 g × 3/j ; résultat + → antituberculeux ; résultat − → amoxicilline, réévaluation à J3 (si amélioration : 7–10 jours au total) ; si échec → suspicion de pneumocystose (fièvre + dyspnée) : cotrimoxazole 960 mg 2 cp × 3/j, réévaluation à J3 (si amélioration : 21 jours au total), sinon référer. Conclusion : TB + pneumocystose + infections bactériennes dominent, approche selon CD4, trithérapie ↓ les IO."
  }
];
