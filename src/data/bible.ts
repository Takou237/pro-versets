export interface BibleBook {
  id: string;
  name: string;
  testament: 'AT' | 'NT';
  chapters: number;
}

export const BIBLE_BOOKS: BibleBook[] = [
  // Ancien Testament (39)
  { id: 'gen', name: 'Genèse', testament: 'AT', chapters: 50 },
  { id: 'exo', name: 'Exode', testament: 'AT', chapters: 40 },
  { id: 'lev', name: 'Lévitique', testament: 'AT', chapters: 27 },
  { id: 'nom', name: 'Nombres', testament: 'AT', chapters: 36 },
  { id: 'deu', name: 'Deutéronome', testament: 'AT', chapters: 34 },
  { id: 'jos', name: 'Josué', testament: 'AT', chapters: 24 },
  { id: 'jug', name: 'Juges', testament: 'AT', chapters: 21 },
  { id: 'rut', name: 'Ruth', testament: 'AT', chapters: 4 },
  { id: '1sa', name: '1 Samuel', testament: 'AT', chapters: 31 },
  { id: '2sa', name: '2 Samuel', testament: 'AT', chapters: 24 },
  { id: '1ro', name: '1 Rois', testament: 'AT', chapters: 22 },
  { id: '2ro', name: '2 Rois', testament: 'AT', chapters: 25 },
  { id: '1ch', name: '1 Chroniques', testament: 'AT', chapters: 29 },
  { id: '2ch', name: '2 Chroniques', testament: 'AT', chapters: 36 },
  { id: 'esd', name: 'Esdras', testament: 'AT', chapters: 10 },
  { id: 'neh', name: 'Néhémie', testament: 'AT', chapters: 13 },
  { id: 'est', name: 'Esther', testament: 'AT', chapters: 10 },
  { id: 'job', name: 'Job', testament: 'AT', chapters: 42 },
  { id: 'psa', name: 'Psaumes', testament: 'AT', chapters: 150 },
  { id: 'pro', name: 'Proverbes', testament: 'AT', chapters: 31 },
  { id: 'ecc', name: 'Ecclésiaste', testament: 'AT', chapters: 12 },
  { id: 'can', name: 'Cantique des Cantiques', testament: 'AT', chapters: 8 },
  { id: 'esa', name: 'Ésaïe', testament: 'AT', chapters: 66 },
  { id: 'jer', name: 'Jérémie', testament: 'AT', chapters: 52 },
  { id: 'lam', name: 'Lamentations', testament: 'AT', chapters: 5 },
  { id: 'eze', name: 'Ézéchiel', testament: 'AT', chapters: 48 },
  { id: 'dan', name: 'Daniel', testament: 'AT', chapters: 12 },
  { id: 'ose', name: 'Osée', testament: 'AT', chapters: 14 },
  { id: 'joe', name: 'Joël', testament: 'AT', chapters: 3 },
  { id: 'amo', name: 'Amos', testament: 'AT', chapters: 9 },
  { id: 'abd', name: 'Abdias', testament: 'AT', chapters: 1 },
  { id: 'jon', name: 'Jonas', testament: 'AT', chapters: 4 },
  { id: 'mic', name: 'Michée', testament: 'AT', chapters: 7 },
  { id: 'nah', name: 'Nahum', testament: 'AT', chapters: 3 },
  { id: 'hab', name: 'Habacuc', testament: 'AT', chapters: 3 },
  { id: 'sop', name: 'Sophonie', testament: 'AT', chapters: 3 },
  { id: 'agg', name: 'Aggée', testament: 'AT', chapters: 2 },
  { id: 'zac', name: 'Zacharie', testament: 'AT', chapters: 14 },
  { id: 'mal', name: 'Malachie', testament: 'AT', chapters: 4 },
  // Nouveau Testament (27)
  { id: 'mat', name: 'Matthieu', testament: 'NT', chapters: 28 },
  { id: 'mar', name: 'Marc', testament: 'NT', chapters: 16 },
  { id: 'luc', name: 'Luc', testament: 'NT', chapters: 24 },
  { id: 'jea', name: 'Jean', testament: 'NT', chapters: 21 },
  { id: 'act', name: 'Actes', testament: 'NT', chapters: 28 },
  { id: 'rom', name: 'Romains', testament: 'NT', chapters: 16 },
  { id: '1co', name: '1 Corinthiens', testament: 'NT', chapters: 16 },
  { id: '2co', name: '2 Corinthiens', testament: 'NT', chapters: 13 },
  { id: 'gal', name: 'Galates', testament: 'NT', chapters: 6 },
  { id: 'eph', name: 'Éphésiens', testament: 'NT', chapters: 6 },
  { id: 'phi', name: 'Philippiens', testament: 'NT', chapters: 4 },
  { id: 'col', name: 'Colossiens', testament: 'NT', chapters: 4 },
  { id: '1th', name: '1 Thessaloniciens', testament: 'NT', chapters: 5 },
  { id: '2th', name: '2 Thessaloniciens', testament: 'NT', chapters: 3 },
  { id: '1ti', name: '1 Timothée', testament: 'NT', chapters: 6 },
  { id: '2ti', name: '2 Timothée', testament: 'NT', chapters: 4 },
  { id: 'tit', name: 'Tite', testament: 'NT', chapters: 3 },
  { id: 'phm', name: 'Philémon', testament: 'NT', chapters: 1 },
  { id: 'heb', name: 'Hébreux', testament: 'NT', chapters: 13 },
  { id: 'jac', name: 'Jacques', testament: 'NT', chapters: 5 },
  { id: '1pi', name: '1 Pierre', testament: 'NT', chapters: 5 },
  { id: '2pi', name: '2 Pierre', testament: 'NT', chapters: 3 },
  { id: '1je', name: '1 Jean', testament: 'NT', chapters: 5 },
  { id: '2je', name: '2 Jean', testament: 'NT', chapters: 1 },
  { id: '3je', name: '3 Jean', testament: 'NT', chapters: 1 },
  { id: 'jud', name: 'Jude', testament: 'NT', chapters: 1 },
  { id: 'apo', name: 'Apocalypse', testament: 'NT', chapters: 22 },
];

export const TOTAL_BIBLE_CHAPTERS = BIBLE_BOOKS.reduce((sum, b) => sum + b.chapters, 0); // 1189

const SAMPLE_CHAPTERS: Record<string, string[]> = {
  'gen-1': [
    '1. Au commencement, Dieu créa les cieux et la terre.',
    '2. La terre était informe et vide : il y avait des ténèbres à la surface de l’abîme, et l’esprit de Dieu se mouvait au-dessus des eaux.',
    '3. Dieu dit : Que la lumière soit ! Et la lumière fut.',
    '4. Dieu vit que la lumière était bonne ; et Dieu sépara la lumière d’avec les ténèbres.',
    '5. Dieu appela la lumière jour, et il appela les ténèbres nuit. Ainsi, il y eut un soir, et il y eut un matin : ce fut le premier jour.',
  ],
  'jos-1': [
    '1. Après la mort de Moïse, serviteur de l’Éternel, l’Éternel dit à Josué, fils de Nun, serviteur de Moïse :',
    '7. Fortifie-toi seulement et aie bon courage, en agissant fidèlement selon toute la loi que Moïse, mon serviteur, t’a prescrite ; ne t’en détourne ni à droite ni à gauche, afin de réussir dans tout ce que tu entreprendras.',
    '8. Que ce livre de la loi ne s’éloigne point de ta bouche ; médite-le jour et nuit, pour agir fidèlement selon tout ce qui y est écrit ; car c’est alors que tu auras du succès dans tes entreprises, c’est alors que tu réussiras.',
    '9. Ne t’ai-je pas donné cet ordre : Fortifie-toi et prends courage ? Ne t’effraie point et ne t’épouvante point, car l’Éternel, ton Dieu, est avec toi dans tout ce que tu entreprendras.',
  ],
  'psa-23': [
    '1. Cantique de David. L’Éternel est mon berger : je ne manquerai de rien.',
    '2. Il me fait reposer dans de verts pâturages, Il me dirige près des eaux paisibles.',
    '3. Il restaure mon âme, Il me conduit dans les sentiers de la justice, À cause de son nom.',
    '4. Quand je marche dans la vallée de l’ombre de la mort, Je ne crains aucun mal, car tu es avec moi : Ta houlette et ton bâton me rassurent.',
    '5. Tu dresses devant moi une table, En face de mes adversaires ; Tu oins d’huile ma tête, Et ma coupe déborde.',
    '6. Oui, le bonheur et la grâce m’accompagneront Tous les jours de ma vie, Et j’habiterai dans la maison de l’Éternel Jusqu’à la fin de mes jours.',
  ],
  'jea-3': [
    '16. Car Dieu a tant aimé le monde qu’il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu’il ait la vie éternelle.',
    '17. Dieu, en effet, n’a pas envoyé son Fils dans le monde pour qu’il juge le monde, mais pour que le monde soit sauvé par lui.',
  ],
  'rom-8': [
    '1. Il n’y a donc maintenant aucune condamnation pour ceux qui sont en Jésus-Christ.',
    '28. Nous savons, du reste, que toutes choses concourent au bien de ceux qui aiment Dieu, de ceux qui sont appelés selon son dessein.',
    '31. Que dirons-nous donc à l’égard de ces choses ? Si Dieu est pour nous, qui sera contre nous ?',
    '37. Mais dans toutes ces choses nous sommes plus que vainqueurs par celui qui nous a aimés.',
  ],
};

export function getChapterContent(bookId: string, chapter: number): string[] {
  const key = `${bookId}-${chapter}`;
  if (SAMPLE_CHAPTERS[key]) {
    return SAMPLE_CHAPTERS[key];
  }
  const book = BIBLE_BOOKS.find((b) => b.id === bookId);
  const name = book ? book.name : 'Écriture';
  return [
    `Lecture de ${name}, chapitre ${chapter} (Louis Segond 1910).`,
    'Méditez ce passage avec attention, notez les promesses et les enseignements essentiels, puis marquez ce chapitre comme lu pour suivre votre progression globale.',
    'Astuce : utilisez l’espace Avancer pour transformer vos versets favoris en passages ancrés dans votre mémoire.',
  ];
}
