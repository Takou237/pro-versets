export interface VerseItem {
  id: string;
  reference: string;
  book: string;
  text: string;
  version: string;
  collection: string;
  difficulty: 'Facile' | 'Moyen' | 'Maîtrise' | 'Pro';
}

export interface CollectionAlbum {
  id: string;
  title: string;
  totalCount: number;
  icon: string;
}

export const OPENING_VERSE: VerseItem = {
  id: 'PV26-0001',
  reference: 'Josué 1:8',
  book: 'Josué',
  text: 'Que ce livre de la loi ne s’éloigne point de ta bouche ; médite-le jour et nuit, pour agir fidèlement selon tout ce qui y est écrit ; car c’est alors que tu auras du succès dans tes entreprises, c’est alors que tu réussiras.',
  version: 'Louis Segond 1910',
  collection: 'Sagesse',
  difficulty: 'Facile',
};

export const VERSES_CORPUS: VerseItem[] = [
  {
    id: 'PV26-0002',
    reference: 'Genèse 1:1',
    book: 'Genèse',
    text: 'Au commencement, Dieu créa les cieux et la terre.',
    version: 'Louis Segond 1910',
    collection: 'Foi et confiance',
    difficulty: 'Facile',
  },
  OPENING_VERSE,
  {
    id: 'PV26-0003',
    reference: 'Jean 3:16',
    book: 'Jean',
    text: 'Car Dieu a tant aimé le monde qu’il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu’il ait la vie éternelle.',
    version: 'Louis Segond 1910',
    collection: 'Salut et grâce',
    difficulty: 'Facile',
  },
  {
    id: 'PV26-0004',
    reference: 'Psaumes 23:1',
    book: 'Psaumes',
    text: 'L’Éternel est mon berger : je ne manquerai de rien.',
    version: 'Louis Segond 1910',
    collection: 'Paix et consolation',
    difficulty: 'Facile',
  },
  {
    id: 'PV26-0005',
    reference: 'Philippiens 4:13',
    book: 'Philippiens',
    text: 'Je puis tout par celui qui me fortifie.',
    version: 'Louis Segond 1910',
    collection: 'Courage et combat spirituel',
    difficulty: 'Facile',
  },
  {
    id: 'PV26-0006',
    reference: 'Proverbes 3:5-6',
    book: 'Proverbes',
    text: 'Confie-toi en l’Éternel de tout ton cœur, et ne t’appuie pas sur ta sagesse ; reconnais-le dans toutes tes voies, et il aplanira tes sentiers.',
    version: 'Louis Segond 1910',
    collection: 'Sagesse',
    difficulty: 'Moyen',
  },
  {
    id: 'PV26-0007',
    reference: 'Romains 8:28',
    book: 'Romains',
    text: 'Nous savons, du reste, que toutes choses concourent au bien de ceux qui aiment Dieu, de ceux qui sont appelés selon son dessein.',
    version: 'Louis Segond 1910',
    collection: 'Promesses',
    difficulty: 'Moyen',
  },
  {
    id: 'PV26-0008',
    reference: 'Ésaïe 41:10',
    book: 'Ésaïe',
    text: 'Ne crains rien, car je suis avec toi ; ne promène pas des regards inquiets, car je suis ton Dieu ; je te fortifie, je viens à ton secours, je te soutiens de ma droite triomphante.',
    version: 'Louis Segond 1910',
    collection: 'Courage et combat spirituel',
    difficulty: 'Maîtrise',
  },
  {
    id: 'PV26-0009',
    reference: 'Jérémie 29:11',
    book: 'Jérémie',
    text: 'Car je connais les projets que j’ai formés sur vous, dit l’Éternel, projets de paix et non de malheur, afin de vous donner un avenir et de l’espérance.',
    version: 'Louis Segond 1910',
    collection: 'Espérance et persévérance',
    difficulty: 'Moyen',
  },
  {
    id: 'PV26-0010',
    reference: 'Matthieu 11:28',
    book: 'Matthieu',
    text: 'Venez à moi, vous tous qui êtes fatigués et chargés, et je vous donnerai du repos.',
    version: 'Louis Segond 1910',
    collection: 'Paix et consolation',
    difficulty: 'Facile',
  },
  {
    id: 'PV26-0011',
    reference: 'Psaumes 119:105',
    book: 'Psaumes',
    text: 'Ta parole est une lampe à mes pieds, et une lumière sur mon sentier.',
    version: 'Louis Segond 1910',
    collection: 'Sagesse et discernement',
    difficulty: 'Facile',
  },
  {
    id: 'PV26-0012',
    reference: '1 Corinthiens 13:4',
    book: '1 Corinthiens',
    text: 'La charité est patiente, elle est pleine de bonté ; la charité n’est point envieuse ; la charité ne se vante point, elle ne s’enfle point d’orgueil.',
    version: 'Louis Segond 1910',
    collection: 'Amour et relations',
    difficulty: 'Moyen',
  },
  {
    id: 'PV26-0013',
    reference: 'Galates 5:22',
    book: 'Galates',
    text: 'Mais le fruit de l’Esprit, c’est l’amour, la joie, la paix, la patience, la bonté, la bénignité, la fidélité, la douceur, la tempérance.',
    version: 'Louis Segond 1910',
    collection: 'Vie chrétienne',
    difficulty: 'Moyen',
  },
  {
    id: 'PV26-0014',
    reference: '2 Timothée 1:7',
    book: '2 Timothée',
    text: 'Car ce n’est pas un esprit de timidité que Dieu nous a donné, mais un esprit de force, d’amour et de sagesse.',
    version: 'Louis Segond 1910',
    collection: 'Courage et combat spirituel',
    difficulty: 'Facile',
  },
  {
    id: 'PV26-0015',
    reference: 'Éphésiens 2:8',
    book: 'Éphésiens',
    text: 'Car c’est par la grâce que vous êtes sauvés, par le moyen de la foi. Et cela ne vient pas de vous, c’est le don de Dieu.',
    version: 'Louis Segond 1910',
    collection: 'Salut et grâce',
    difficulty: 'Facile',
  },
  {
    id: 'PV26-0016',
    reference: 'Psaumes 46:2',
    book: 'Psaumes',
    text: 'Dieu est pour nous un refuge et un appui, un secours qui ne manque jamais dans la détresse.',
    version: 'Louis Segond 1910',
    collection: 'Protection et combat spirituel',
    difficulty: 'Facile',
  },
  {
    id: 'PV26-0017',
    reference: '1 Jean 1:9',
    book: '1 Jean',
    text: 'Si nous confessons nos péchés, il est fidèle et juste pour nous les pardonner, et pour nous purifier de toute iniquité.',
    version: 'Louis Segond 1910',
    collection: 'Repentance et sainteté',
    difficulty: 'Moyen',
  },
  {
    id: 'PV26-0018',
    reference: 'Matthieu 6:33',
    book: 'Matthieu',
    text: 'Cherchez premièrement le royaume et la justice de Dieu ; et toutes ces choses vous seront données par-dessus.',
    version: 'Louis Segond 1910',
    collection: 'Prière et communion',
    difficulty: 'Facile',
  },
];

export const COLLECTIONS_ALBUMS: CollectionAlbum[] = [
  { id: 'salut-grace', title: 'Salut et grâce', totalCount: 65, icon: 'heart-outline' },
  { id: 'sagesse', title: 'Sagesse', totalCount: 51, icon: 'bulb-outline' },
  { id: 'courage-combat', title: 'Courage et combat spirituel', totalCount: 35, icon: 'shield-outline' },
  { id: 'paix-consolation', title: 'Paix et consolation', totalCount: 32, icon: 'leaf-outline' },
  { id: 'foi-confiance', title: 'Foi et confiance', totalCount: 58, icon: 'compass-outline' },
  { id: 'promesses', title: 'Promesses', totalCount: 52, icon: 'star-outline' },
  { id: 'repentance-saintete', title: 'Repentance et sainteté', totalCount: 29, icon: 'sparkles-outline' },
  { id: 'priere-communion', title: 'Prière et communion', totalCount: 56, icon: 'chatbubbles-outline' },
  { id: 'esperance-perseverance', title: 'Espérance et persévérance', totalCount: 54, icon: 'sunny-outline' },
  { id: 'vie-chretienne', title: 'Vie chrétienne', totalCount: 43, icon: 'footsteps-outline' },
  { id: 'amour-relations', title: 'Amour et relations', totalCount: 54, icon: 'people-outline' },
  { id: 'famille', title: 'Famille', totalCount: 25, icon: 'home-outline' },
  { id: 'louange-adoration', title: 'Louange et adoration', totalCount: 9, icon: 'musical-notes-outline' },
  { id: 'salut-evangile', title: 'Salut et évangile', totalCount: 23, icon: 'book-outline' },
  { id: 'saintete-obeissance', title: 'Sainteté et obéissance', totalCount: 25, icon: 'checkmark-circle-outline' },
  { id: 'vie-service', title: 'Vie chrétienne et service', totalCount: 21, icon: 'hand-left-outline' },
  { id: 'promesses-avenir', title: 'Promesses et avenir', totalCount: 15, icon: 'telescope-outline' },
  { id: 'justice-responsabilite', title: 'Justice et responsabilité', totalCount: 16, icon: 'scale-outline' },
  { id: 'famille-transmission', title: 'Famille et transmission', totalCount: 9, icon: 'git-branch-outline' },
  { id: 'sagesse-discernement', title: 'Sagesse et discernement', totalCount: 15, icon: 'eye-outline' },
  { id: 'protection-combat', title: 'Protection et combat spirituel', totalCount: 13, icon: 'lock-closed-outline' },
];

export const HABIT_QUESTIONS: string[] = [
  'As-tu déjà voulu citer un passage sans le retrouver ?',
  'Combien de fois par semaine relis-tu un verset que tu souhaites retenir ?',
  'As-tu l’habitude de mémoriser la référence exacte avec le texte ?',
  'T’arrive-t-il d’oublier un passage quelques jours après l’avoir appris ?',
  'Préfères-tu réviser par petites séances quotidiennes ou par longs créneaux ?',
  'Souhaites-tu suivre un objectif structuré avec des échéances précises ?',
];
