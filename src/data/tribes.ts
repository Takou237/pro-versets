export interface Tribe {
  level: number;
  name: string;
  subtitle: string;
  starsRequired: number;
  rewardTitle: string;
  description: string;
}

export const TRIBES: Tribe[] = [
  {
    level: 1,
    name: 'Ruben',
    subtitle: 'Commencement',
    starsRequired: 12,
    rewardTitle: 'Sceau du Premier-Né',
    description: 'Poser les fondations de la mémorisation quotidienne.',
  },
  {
    level: 2,
    name: 'Siméon',
    subtitle: 'Écoute attentive',
    starsRequired: 24,
    rewardTitle: 'Sceau de l’Écoute',
    description: 'Développer la fidélité et l’attention à la Parole.',
  },
  {
    level: 3,
    name: 'Lévi',
    subtitle: 'Consécration',
    starsRequired: 36,
    rewardTitle: 'Sceau du Service',
    description: 'Ancrer les passages de louange et de sanctification.',
  },
  {
    level: 4,
    name: 'Benjamin',
    subtitle: 'Force et droiture',
    starsRequired: 48,
    rewardTitle: 'Sceau de la Droite',
    description: 'Maîtriser les références clés sans hésitation.',
  },
  {
    level: 5,
    name: 'Gad',
    subtitle: 'Vaillance',
    starsRequired: 60,
    rewardTitle: 'Sceau de la Victoire',
    description: 'Tenir bon dans les défis chronométrés.',
  },
  {
    level: 6,
    name: 'Aser',
    subtitle: 'Abondance',
    starsRequired: 72,
    rewardTitle: 'Sceau de la Bénédiction',
    description: 'Méditer les promesses avec joie et régularité.',
  },
  {
    level: 7,
    name: 'Nephtali',
    subtitle: 'Élan et liberté',
    starsRequired: 84,
    rewardTitle: 'Sceau du Messager',
    description: 'Citer avec aisance et partager autour de soi.',
  },
  {
    level: 8,
    name: 'Issacar',
    subtitle: 'Discernement',
    starsRequired: 96,
    rewardTitle: 'Sceau de la Sagesse',
    description: 'Comprendre les temps et relier les passages.',
  },
  {
    level: 9,
    name: 'Zabulon',
    subtitle: 'Rayonnement',
    starsRequired: 108,
    rewardTitle: 'Sceau du Port',
    description: 'Porter la Parole dans chaque domaine de la vie.',
  },
  {
    level: 10,
    name: 'Dan',
    subtitle: 'Justice',
    starsRequired: 120,
    rewardTitle: 'Sceau de l’Équité',
    description: 'Juger avec justesse à la lumière des Écritures.',
  },
  {
    level: 11,
    name: 'Joseph',
    subtitle: 'Fécondité',
    starsRequired: 132,
    rewardTitle: 'Sceau de la Persévérance',
    description: 'Demeurer fidèle dans l’épreuve comme dans l’élévation.',
  },
  {
    level: 12,
    name: 'Juda',
    subtitle: 'Louange royale',
    starsRequired: 144,
    rewardTitle: 'Couronne des Douze Tribus',
    description: 'Atteindre la pleine maîtrise du parcours biblique.',
  },
];
