import circuitLemurs from '@/assets/circuit-lemurs.jpg';
import circuitTsingy from '@/assets/circuit-tsingy.jpg';
import circuitIsalo from '@/assets/circuit-isalo.jpg';

export interface Circuit {
  id: number;
  name: string;
  nameFr: string;
  description: string;
  descriptionFr: string;
  durationDays: number;
  price: number;
  maxPersons: number;
  province: string;
  difficulty: 'easy' | 'medium' | 'hard';
  imageUrl: string;
}

export const circuits: Circuit[] = [
  {
    id: 1,
    name: 'Andasibe Lemur Trail',
    nameFr: 'Sentier des Lémuriens d\'Andasibe',
    description: 'Explore the enchanting rainforest of Andasibe-Mantadia and encounter the iconic Indri lemurs in their natural habitat.',
    descriptionFr: 'Explorez la forêt tropicale enchantée d\'Andasibe-Mantadia et rencontrez les emblématiques lémuriens Indri dans leur habitat naturel.',
    durationDays: 3,
    price: 350000,
    maxPersons: 8,
    province: 'Toamasina',
    difficulty: 'easy',
    imageUrl: circuitLemurs,
  },
  {
    id: 2,
    name: 'Tsingy Grand Adventure',
    nameFr: 'Grande Aventure des Tsingy',
    description: 'Navigate the razor-sharp limestone pinnacles of Tsingy de Bemaraha, a UNESCO World Heritage site of breathtaking geological formations.',
    descriptionFr: 'Naviguez à travers les aiguilles calcaires tranchantes des Tsingy de Bemaraha, site du patrimoine mondial de l\'UNESCO aux formations géologiques spectaculaires.',
    durationDays: 5,
    price: 680000,
    maxPersons: 6,
    province: 'Melaky',
    difficulty: 'hard',
    imageUrl: circuitTsingy,
  },
  {
    id: 3,
    name: 'Isalo Canyon Trek',
    nameFr: 'Trek des Canyons d\'Isalo',
    description: 'Hike through the dramatic sandstone canyons of Isalo National Park with natural swimming pools and endemic flora.',
    descriptionFr: 'Randonnée à travers les canyons de grès spectaculaires du Parc National de l\'Isalo avec piscines naturelles et flore endémique.',
    durationDays: 4,
    price: 520000,
    maxPersons: 10,
    province: 'Ihorombe',
    difficulty: 'medium',
    imageUrl: circuitIsalo,
  },
];
