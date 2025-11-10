import type { Feedback, QRCode } from '@/types';
import { storage } from '@/utils/storage';

const zones = [
  { name: 'Cafétéria', description: 'Espace de restauration et détente' },
  { name: 'Open Space', description: 'Espace de travail collaboratif' },
  { name: 'Salle réunion A', description: 'Salle de réunion principale' },
  { name: 'Accueil', description: 'Hall d\'entrée et réception' },
  { name: 'Parking', description: 'Parking extérieur et intérieur' },
  { name: 'Cuisine', description: 'Cuisine équipée pour le personnel' },
  { name: 'Terrasse', description: 'Espace extérieur avec vue' },
  { name: 'Hall', description: 'Hall principal du bâtiment' },
];

const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16'];

export const initializeMockData = (): void => {
  // Initialize QR Codes if empty
  const existingQRCodes = storage.getQRCodes();
  if (existingQRCodes.length === 0) {
    const qrCodes: QRCode[] = zones.map((zone, index) => ({
      id: `qr-${index + 1}`,
      zoneName: zone.name,
      description: zone.description,
      color: colors[index % colors.length],
      url: `${window.location.origin}/feedback?zone=${encodeURIComponent(zone.name)}`,
      scans: Math.floor(Math.random() * 50) + 10,
      createdAt: Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000,
      isActive: true,
    }));
    storage.saveQRCodes(qrCodes);
  }

  // Initialize Feedbacks if empty
  const existingFeedbacks = storage.getFeedbacks();
  if (existingFeedbacks.length === 0) {
    const feedbacks: Feedback[] = [];
    const types: Feedback['type'][] = ['idea', 'problem', 'question', 'general'];
    const categories: Feedback['category'][] = ['workplace', 'communication', 'management', 'it', 'hr', 'other'];
    const priorities: Feedback['priority'][] = ['low', 'medium', 'high'];
    const statuses: Feedback['status'][] = ['new', 'in_progress', 'resolved', 'archived'];

    const messages = [
      'Les chaises de bureau sont inconfortables après plusieurs heures d\'utilisation.',
      'Suggestion : installer des plantes vertes dans l\'open space pour améliorer l\'ambiance.',
      'Problème de connexion Wi-Fi récurrent dans la salle de réunion A.',
      'Serait-il possible d\'avoir plus de flexibilité sur les horaires de travail ?',
      'Les imprimantes sont souvent en panne, nécessité d\'un meilleur suivi maintenance.',
      'Idée : organiser des sessions de team building mensuelles.',
      'Le système de climatisation fait trop de bruit dans l\'open space.',
      'Question : comment accéder aux formations en ligne disponibles ?',
      'Suggestion d\'amélioration du processus de recrutement interne.',
      'Problème de propreté dans les sanitaires, besoin de plus de passages.',
      'Idée : créer un espace de coworking silencieux pour le télétravail.',
      'La communication interne pourrait être améliorée via une newsletter hebdomadaire.',
      'Problème de stationnement, manque de places disponibles.',
      'Suggestion : mettre en place un système de feedback régulier.',
      'Question sur les avantages disponibles pour les employés.',
      'Le matériel informatique est obsolète, besoin de renouvellement.',
      'Idée : organiser des petits-déjeuners d\'équipe chaque vendredi.',
      'Problème de bruit dans l\'open space, besoin de zones plus calmes.',
      'Suggestion : améliorer l\'éclairage naturel dans les bureaux.',
      'Question : comment signaler un problème technique rapidement ?',
      'Idée : créer un coin détente avec des jeux de société.',
      'Problème de température, trop chaud en été dans certains bureaux.',
      'Suggestion : mettre en place un système de covoiturage.',
      'Question sur les possibilités de télétravail.',
      'Idée : organiser des sessions de formation sur les outils numériques.',
    ];

    for (let i = 0; i < 25; i++) {
      const timestamp = Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000;
      const zone = zones[Math.floor(Math.random() * zones.length)];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      
      const history: Feedback['history'] = [];
      if (status !== 'new') {
        history.push({
          timestamp: timestamp + 1000 * 60 * 60,
          action: 'Statut modifié',
          user: 'admin@feedback.com',
          details: `Passage à "${status}"`,
        });
      }
      if (status === 'resolved' || status === 'archived') {
        history.push({
          timestamp: timestamp + 1000 * 60 * 60 * 2,
          action: 'Traitement terminé',
          user: 'admin@feedback.com',
          details: 'Contribution traitée avec succès',
        });
      }

      feedbacks.push({
        id: `fb-${i + 1}`,
        timestamp,
        type: types[Math.floor(Math.random() * types.length)],
        category: categories[Math.floor(Math.random() * categories.length)],
        zone: zone.name,
        priority: priorities[Math.floor(Math.random() * priorities.length)],
        message: messages[i],
        status,
        internalNotes: status !== 'new' ? 'Notes internes de traitement' : undefined,
        assignedTo: status !== 'new' ? 'admin@feedback.com' : undefined,
        history,
      });
    }

    storage.saveFeedbacks(feedbacks);
  }
};

